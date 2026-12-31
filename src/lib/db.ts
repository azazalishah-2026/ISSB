import { pendingMigrations } from "../../scripts/migration-plan.mjs";
import { resolveRoleDatabaseUrl } from "./db-role-url";
import { runEmbeddedDatabaseTransaction, runEmbeddedUserTransaction, runDatabaseTransaction, runUserTransaction, type EmbeddedTransactionHost, type TransactionPool, type TransactionSql } from "./db-transaction";

/** Which database backend is active. */
export type DbSource = "postgres" | "pglite";

// An empty/whitespace DATABASE_URL (an easy misconfig in deploy UIs) must mean
// "unset" — otherwise production would silently run on the PGLite fallback.
const rawDatabaseUrl =
  typeof process !== "undefined" ? process.env.DATABASE_URL : undefined;
const databaseUrl =
  rawDatabaseUrl && rawDatabaseUrl.trim() ? rawDatabaseUrl : undefined;

/**
 * Active backend: real **PostgreSQL** when `DATABASE_URL` is set (deployed / configured
 * sandbox), otherwise a local embedded **PGLite** (Postgres compiled to WASM) so
 * the app has a working database even with nothing configured — the live preview
 * included. Use any compatible PostgreSQL provider by setting `DATABASE_URL`.
 */
export const dbSource: DbSource = databaseUrl ? "postgres" : "pglite";

// Optional, server-only least-privilege runtime URLs. They are constrained to
// the same PostgreSQL endpoint/database as DATABASE_URL and remain inactive
// until a provider administrator provisions the corresponding database roles.
const adminDatabaseUrl = resolveRoleDatabaseUrl(
  typeof process !== "undefined" ? process.env.ISSB_ADMIN_DATABASE_URL : undefined,
  databaseUrl,
  "ISSB_ADMIN_DATABASE_URL",
);
const cronDatabaseUrl = resolveRoleDatabaseUrl(
  typeof process !== "undefined" ? process.env.ISSB_CRON_DATABASE_URL : undefined,
  databaseUrl,
  "ISSB_CRON_DATABASE_URL",
);

/**
 * Minimal shared SQL surface, satisfied by PostgreSQL and PGLite. Both the
 * tagged-template and `.query()` forms resolve to an array of row objects:
 *
 *   const sql = await getSql();
 *   const rows = await sql`select * from todos where id = ${id}`; // parameterized
 *   const rows2 = await sql.query("select * from todos where id = $1", [id]);
 */
export interface Sql {
  <T = Record<string, unknown>>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ): Promise<T[]>;
  query<T = Record<string, unknown>>(
    text: string,
    params?: unknown[],
  ): Promise<T[]>;
}

/**
 * Init state lives on globalThis as promises: dev HMR creates new instances of
 * this module, and two instances racing module-level state would open a second
 * pool or run two concurrent PGLite migration passes (whose duplicate
 * `_migrations` insert rejects — and would get memoized, poisoning every later
 * `getSql()`). A failed init clears its slot so the next call retries.
 */
const globalRef = globalThis as typeof globalThis & {
  __pgSqlPromise__?: Promise<Sql>;
  __pgPool__?: import("pg").Pool;
  __pgliteInstance__?: Promise<import("@electric-sql/pglite").PGlite>;
  __pgliteMigrateChain__?: Promise<void>;
  __adminSqlPromise__?: Promise<Sql>;
  __adminPool__?: import("pg").Pool;
  __cronSqlPromise__?: Promise<Sql>;
  __cronPool__?: import("pg").Pool;
};

/**
 * Result-type parity: Postgres sends every value as text plus a type OID — the
 * JS value is the DRIVER's parsing choice, and pg and PGLite disagree (pg:
 * int8 -> string, date -> local-midnight Date; PGLite: int8 -> BigInt, which
 * JSON.stringify rejects, date -> UTC Date). Normalize both so preview and
 * production return identical, JSON-safe shapes:
 *   int8/bigint (incl. count(*)) -> number (past 2^53 loses precision — cast
 *                                   `::text` if you ever need huge integers)
 *   date                         -> 'YYYY-MM-DD' string
 *   interval                     -> Postgres interval text
 * numeric already comes back as a string on both (arbitrary precision).
 */
const OID_INT8 = 20;
const OID_DATE = 1082;
const OID_INTERVAL = 1186;
const identity = (v: string) => v;

type Run = <T>(text: string, params: unknown[]) => Promise<T[]>;

/** Wrap a query runner in the tagged-template + `.query()` `Sql` surface. */
function toSql(run: Run): Sql {
  const sql = (async <T = Record<string, unknown>>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ): Promise<T[]> => {
    // Rebuild with $1, $2, … placeholders so values stay parameterized.
    let text = strings[0];
    for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
    return run<T>(text, values);
  }) as unknown as Sql;
  sql.query = <T = Record<string, unknown>>(text: string, params: unknown[] = []) =>
    run<T>(text, params);
  return sql;
}

function createPostgresSql(): Promise<Sql> {
  globalRef.__pgSqlPromise__ ??= (async () => {
    // Regular Postgres driver: node-postgres (`pg`) — works directly with PostgreSQL
    // pooled endpoint. One pool per process; warm serverless instances reuse it.
    const { Pool, types } = await import("pg");
    types.setTypeParser(OID_INT8, Number);
    types.setTypeParser(OID_DATE, identity);
    types.setTypeParser(OID_INTERVAL, identity);
    const pool = new Pool({ connectionString: databaseUrl });
    globalRef.__pgPool__ = pool;
    return toSql(async <T>(text: string, params: unknown[]) => {
      const res = await pool.query(text, params);
      return res.rows as T[];
    });
  })().catch((err) => {
    globalRef.__pgSqlPromise__ = undefined;
    throw err;
  });
  return globalRef.__pgSqlPromise__;
}


/** Create a separate server-only pool for a narrowly scoped runtime role. */
async function createScopedPostgresSql(role: "admin" | "cron", url: string): Promise<Sql> {
  const existing = role === "admin" ? globalRef.__adminSqlPromise__ : globalRef.__cronSqlPromise__;
  if (existing) return existing;

  const promise = (async () => {
    const { Pool, types } = await import("pg");
    types.setTypeParser(OID_INT8, Number);
    types.setTypeParser(OID_DATE, identity);
    types.setTypeParser(OID_INTERVAL, identity);
    const pool = new Pool({ connectionString: url });
    if (role === "admin") globalRef.__adminPool__ = pool;
    else globalRef.__cronPool__ = pool;
    return toSql(async <T>(text: string, params: unknown[]) => {
      const result = await pool.query(text, params);
      return result.rows as T[];
    });
  })().catch((error) => {
    if (role === "admin") {
      globalRef.__adminSqlPromise__ = undefined;
      globalRef.__adminPool__ = undefined;
    } else {
      globalRef.__cronSqlPromise__ = undefined;
      globalRef.__cronPool__ = undefined;
    }
    throw error;
  });

  if (role === "admin") globalRef.__adminSqlPromise__ = promise;
  else globalRef.__cronSqlPromise__ = promise;
  return promise;
}

/** Admin/owner data access. Falls back to the existing app pool until a dedicated role URL is configured. */
export function getAdminSql(): Promise<Sql> {
  if (typeof window !== "undefined") throw new Error("getAdminSql() is server-only.");
  if (dbSource !== "postgres" || !adminDatabaseUrl || adminDatabaseUrl === databaseUrl?.trim()) return getSql();
  return createScopedPostgresSql("admin", adminDatabaseUrl);
}

/** Cron-only Current Affairs writes. Falls back to the existing app pool until a dedicated role URL is configured. */
export function getCronSql(): Promise<Sql> {
  if (typeof window !== "undefined") throw new Error("getCronSql() is server-only.");
  if (dbSource !== "postgres" || !cronDatabaseUrl || cronDatabaseUrl === databaseUrl?.trim()) return getSql();
  return createScopedPostgresSql("cron", cronDatabaseUrl);
}

async function createPgliteSql(): Promise<Sql> {
  // Embedded Postgres, imported on demand so it never loads on the PostgreSQL path.
  // One in-memory instance per process, shared across HMR module instances, so
  // data survives source edits (it resets on dev-server restart).
  globalRef.__pgliteInstance__ ??= (async () => {
    const { PGlite } = await import("@electric-sql/pglite");
    const pg = new PGlite({
      parsers: {
        [OID_INT8]: Number,
        [OID_DATE]: identity,
        [OID_INTERVAL]: identity,
      },
    });
    await pg.waitReady;
    await pg.exec(
      "create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())",
    );
    return pg;
  })().catch((err) => {
    globalRef.__pgliteInstance__ = undefined;
    throw err;
  });
  const pg = await globalRef.__pgliteInstance__;

  // Apply migrations/ (the single schema source) so preview matches production.
  // SQL is inlined by the bundler via import.meta.glob (no runtime fs); applied
  // files are tracked in _migrations. The glob does not descend, so the opt-in
  // auth schema under migrations/auth/ stays out. Runs once per module instance
  // — so an HMR reload after adding a migration file applies it live — with
  // passes serialized on a global chain so concurrent callers never
  // double-apply.
  const migrate = async (): Promise<void> => {
    const migrations = import.meta.glob("/migrations/*.sql", {
      query: "?raw",
      import: "default",
      eager: true,
    }) as Record<string, string>;
    const doneRows = await pg.query<{ name: string }>(
      "select name from _migrations",
    );
    const done = doneRows.rows.map((r) => r.name);
    for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) {
      // Apply + record atomically (parity with scripts/migrate.mjs) so a failed
      // statement can't leave a file half-applied but untracked.
      await pg.transaction(async (tx) => {
        await tx.exec(migrations[path]);
        await tx.query("insert into _migrations (name) values ($1)", [name]);
      });
    }
  };
  const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve())
    .catch(() => undefined) // an earlier failed pass must not wedge the chain
    .then(migrate);
  globalRef.__pgliteMigrateChain__ = pass;
  await pass;

  return toSql(async <T>(text: string, params: unknown[]) => {
    const result = await pg.query<T>(text, params);
    return result.rows;
  });
}

let sqlPromise: Promise<Sql> | null = null;

async function createSql(): Promise<Sql> {
  if (typeof window !== "undefined") {
    throw new Error(
      "@/lib/db is server-only — call getSql() from a createServerFn handler " +
        "or a server route loader, never from client code.",
    );
  }
  return dbSource === "postgres" ? createPostgresSql() : createPgliteSql();
}

/**
 * Get the shared, **server-only** SQL client. PostgreSQL when `DATABASE_URL` is set,
 * otherwise the local PGLite fallback. Memoized — safe to call per request.
 *
 * Schema comes from `migrations/*.sql`, auto-applied before the first query on
 * both backends — define tables there, never inline in server functions.
 */
export function getSql(): Promise<Sql> {
  sqlPromise ??= createSql().catch((err) => {
    sqlPromise = null; // don't memoize failures — let the next call retry
    throw err;
  });
  return sqlPromise;
}

/**
 * Execute learner-owned database work using a verified server-side identity.
 *
 * Pass only context.userId from authMiddleware. PostgreSQL uses one checked-out
 * PoolClient; PGLite uses its transaction callback. Both bind every callback
 * query to the transaction that carries transaction-local app.user_id.
 */
export async function withUserTransaction<Result>(
  verifiedUserId: string,
  work: (sql: Sql) => Promise<Result>,
): Promise<Result> {
  if (typeof window !== "undefined") {
    throw new Error("withUserTransaction() is server-only.");
  }
  if (dbSource === "postgres") {
    await createPostgresSql();
    const pool = globalRef.__pgPool__;
    if (!pool) throw new Error("PostgreSQL pool failed to initialize.");
    return runUserTransaction(
      pool as unknown as TransactionPool,
      verifiedUserId,
      work as (sql: TransactionSql) => Promise<Result>,
    );
  }

  const embedded = await getPglite();
  return runEmbeddedUserTransaction(
    embedded as unknown as EmbeddedTransactionHost,
    verifiedUserId,
    work as (sql: TransactionSql) => Promise<Result>,
  );
}


/** Execute authorised admin/owner work on its dedicated pool when configured. */
export async function withAdminTransaction<Result>(
  work: (sql: Sql) => Promise<Result>,
): Promise<Result> {
  if (typeof window !== "undefined") throw new Error("withAdminTransaction() is server-only.");
  if (dbSource !== "postgres" || !adminDatabaseUrl || adminDatabaseUrl === databaseUrl?.trim()) {
    return withDatabaseTransaction(work);
  }
  await createScopedPostgresSql("admin", adminDatabaseUrl);
  const pool = globalRef.__adminPool__;
  if (!pool) throw new Error("Admin PostgreSQL pool failed to initialize.");
  return runDatabaseTransaction(
    pool as unknown as TransactionPool,
    work as (sql: TransactionSql) => Promise<Result>,
  );
}

/**
 * Execute an atomic multi-query operation without assigning learner identity.
 * Authorization must be completed by the caller before entering this helper.
 * This provides atomicity, not cross-account authorization or an RLS boundary.
 */
export async function withDatabaseTransaction<Result>(
  work: (sql: Sql) => Promise<Result>,
): Promise<Result> {
  if (typeof window !== "undefined") {
    throw new Error("withDatabaseTransaction() is server-only.");
  }
  if (dbSource === "postgres") {
    await createPostgresSql();
    const pool = globalRef.__pgPool__;
    if (!pool) throw new Error("PostgreSQL pool failed to initialize.");
    return runDatabaseTransaction(
      pool as unknown as TransactionPool,
      work as (sql: TransactionSql) => Promise<Result>,
    );
  }

  const embedded = await getPglite();
  return runEmbeddedDatabaseTransaction(
    embedded as unknown as EmbeddedTransactionHost,
    work as (sql: TransactionSql) => Promise<Result>,
  );
}

/**
 * The shared PGLite instance (preview only), with `migrations/*.sql` applied.
 * Lets Better Auth persist to the SAME embedded DB as app data in preview (via a
 * Kysely dialect). Throws when `DATABASE_URL` is set (that path uses PostgreSQL).
 */
export async function getPglite(): Promise<import("@electric-sql/pglite").PGlite> {
  if (dbSource !== "pglite") {
    throw new Error("getPglite() is only available on the PGLite fallback (no DATABASE_URL)");
  }
  await getSql();
  const pg = await globalRef.__pgliteInstance__;
  if (!pg) throw new Error("PGLite instance failed to initialize");
  return pg;
}

/**
 * Finish DB bootstrap before the server handles traffic.
 *
 * - **PGLite** (preview / no `DATABASE_URL`): open the in-memory DB and apply
 *   `migrations/*.sql`. Idempotent — concurrent callers share one promise.
 * - **PostgreSQL**: no-op (pool is created lazily on first query).
 *
 * Vite `configureServer` awaits this at dev startup; production imports of this
 * module kick it off immediately (see bottom of file).
 */
export function ensureDbReady(): Promise<void> {
  if (dbSource !== "pglite") return Promise.resolve();
  return getSql().then(() => undefined);
}

// Server-only eager start: kick PGLite bootstrap as soon as this module loads in
// Node. Client bundles never hit this path (`getSql` throws in the browser).
const globalBoot = globalThis as typeof globalThis & {
  __pgBootstrapPromise__?: Promise<void>;
};
if (typeof window === "undefined" && dbSource === "pglite") {
  globalBoot.__pgBootstrapPromise__ ??= ensureDbReady().catch((err) => {
    globalBoot.__pgBootstrapPromise__ = undefined;
    console.error("[db] PGLite bootstrap failed:", err);
    throw err;
  });
}
