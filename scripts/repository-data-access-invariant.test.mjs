import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import test from "node:test";

const sourceRoot = new URL("../src/", import.meta.url);
const sourceFiles = [];

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) {
      await collect(absolute);
    } else if (/\.(?:ts|tsx)$/.test(entry.name) && !/\.test\.(?:ts|tsx)$/.test(entry.name)) {
      sourceFiles.push(absolute);
    }
  }
}

await collect(sourceRoot.pathname);

const sources = await Promise.all(sourceFiles.map(async (absolute) => ({
  path: relative(new URL("../", import.meta.url).pathname, absolute).split(sep).join("/"),
  content: await readFile(absolute, "utf8"),
})));

function executableSource(content) {
  return content
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
}

function pathsMatching(pattern) {
  return sources
    .filter(({ content }) => pattern.test(executableSource(content)))
    .map(({ path }) => path)
    .sort();
}

test("all TanStack server functions remain in the explicit server-function allowlist", () => {
  assert.deepEqual(pathsMatching(/(?:export\s+)?(?:const|let|var)\s+\w+\s*=\s*createServerFn\s*\(/), ["src/lib/app-data/readiness.ts", "src/lib/issb/api.ts"]);
  const readiness = sources.find(({ path }) => path === "src/lib/app-data/readiness.ts");
  assert.ok(readiness);
  assert.match(executableSource(readiness.content), /ready:\s*isConnectorTokenReady\(\)/);
  assert.doesNotMatch(executableSource(readiness.content), /getSql\s*\(|DATABASE_URL|process\.env/);
});

test("all direct application SQL pool access is confined to reviewed server modules", () => {
  assert.deepEqual(
    pathsMatching(/\bgetSql\s*\(|\bgetAdminSql\s*\(|\bgetCronSql\s*\(|\bwithUserTransaction\s*\(|\bwithAdminTransaction\s*\(|\bwithDatabaseTransaction\s*\(/),
    ["src/lib/current-affairs.server.ts", "src/lib/db.ts", "src/lib/issb/api.ts"],
  );
});

test("all embedded PostgreSQL access remains confined to the DB adapter and Better Auth", () => {
  assert.deepEqual(pathsMatching(/\bgetPglite\s*\(/), ["src/lib/auth/server.ts", "src/lib/db.ts"]);
});

test("all direct node-postgres Pool construction is confined to the DB adapter and Better Auth", () => {
  assert.deepEqual(
    pathsMatching(/new\s+Pool\s*\(/),
    ["src/lib/auth/server.ts", "src/lib/db.ts"],
  );
});

test("Current Affairs sync can only be invoked by its cron-gated route", () => {
  assert.deepEqual(
    pathsMatching(/\bsyncCurrentAffairs\s*\(/),
    ["src/lib/current-affairs.server.ts", "src/routes/api/current-affairs.ts"],
  );
});


test("database driver and query-builder imports remain in reviewed server adapters", () => {
  const databaseImports = /(?:from\s+|import\s*\()\s*["'](?:pg|kysely|@electric-sql\/pglite|@prisma\/client|drizzle-orm|postgres|better-sqlite3|sqlite3|node:sqlite)(?:\/[^"']*)?["']/;
  assert.deepEqual(
    pathsMatching(databaseImports),
    [
      "src/lib/auth/pglite-dialect.ts",
      "src/lib/auth/server.ts",
      "src/lib/db.ts",
    ],
  );
});

test("unreviewed database client constructors cannot be introduced elsewhere", () => {
  assert.deepEqual(
    pathsMatching(/\bnew\s+(?:Pool|Client|PGlite|PrismaClient|Kysely)\s*\(|\b(?:drizzle|postgres)\s*\(/),
    ["src/lib/auth/server.ts", "src/lib/db.ts"],
  );
});

test("raw PostgreSQL client query calls remain inside reviewed transaction and DB adapters", () => {
  assert.deepEqual(
    pathsMatching(/\b(?:this\.)?(?:client|pool|pg|tx|transaction)\.query\s*\(/),
    [
      "src/lib/auth/pglite-dialect.ts",
      "src/lib/db-transaction.ts",
      "src/lib/db.ts",
    ],
  );
});

test("Better Auth PGlite query-builder adapter is the only direct Kysely/PGlite dialect bridge", () => {
  const dialect = sources.find(({ path }) => path === "src/lib/auth/pglite-dialect.ts");
  assert.ok(dialect);
  assert.match(dialect.content, /import type \{ PGlite \} from ["']@electric-sql\/pglite["']/);
  assert.match(dialect.content, /from ["']kysely["']/);
  assert.match(dialect.content, /this\.client\.query\(compiledQuery\.sql/);
});

test("Better Auth can use a separate server-only database URL without changing learner SQL", () => {
  const auth = sources.find(({ path }) => path === "src/lib/auth/server.ts");
  const db = sources.find(({ path }) => path === "src/lib/db.ts");
  assert.ok(auth);
  assert.ok(db);
  assert.match(auth.content, /resolveAuthDatabaseUrl\(env\("BETTER_AUTH_DATABASE_URL"\), databaseUrl\)/);
  assert.match(auth.content, /new Pool\(\{ connectionString: authDatabaseUrl \}\)/);
  assert.match(db.content, /new Pool\(\{ connectionString: databaseUrl \}\)/);
});

test("the public Current Affairs route delegates archive reads and guards sync separately", () => {
  const route = sources.find(({ path }) => path === "src/routes/api/current-affairs.ts");
  const archive = sources.find(({ path }) => path === "src/lib/current-affairs.server.ts");
  assert.ok(route, "Current Affairs route must exist");
  assert.ok(archive, "Current Affairs server data module must exist");
  assert.match(route.content, /listCurrentAffairs\(/);
  assert.match(route.content, /matchesCronSecret\(/);
  assert.match(route.content, /currentAffairsSyncEnvEnabled\(/);
  assert.match(archive.content, /export async function listCurrentAffairs/);
  assert.match(archive.content, /export async function syncCurrentAffairs/);
});

test("reviewed SQL modules expose an exact query-to-table inventory for privilege review", () => {
  const reviewed = [
    "src/lib/issb/api.ts",
    "src/lib/current-affairs.server.ts",
  ];
  const tablePattern = /\b(?:from|join|into|update|references)\s+["']?([a-z_][a-z0-9_]*)/gi;
  const actual = new Set();
  for (const path of reviewed) {
    const source = sources.find((item) => item.path === path);
    assert.ok(source, `reviewed SQL module missing: ${path}`);
    for (const match of executableSource(source.content).matchAll(tablePattern)) {
      const table = match[1];
      if (!["of", "set", "this", "updating", "jsonb_to_recordset", "owned_lease"].includes(table)) {
        actual.add(table);
      }
    }
  }
  assert.deepEqual([...actual].sort(), [
    "admin_audit_log",
    "ai_usage",
    "app_feedback",
    "attempts",
    "course_enrollments",
    "course_progress",
    "courses",
    "current_affairs_articles",
    "current_affairs_sync_runs",
    "feature_controls",
    "physical_logs",
    "piq",
    "profiles",
    "study_plan_checkins",
    "user",
    "user_study_plans",
  ]);
});

test("admin and cron SQL use separate server-only role pool entry points", () => {
  const api = sources.find(({ path }) => path === "src/lib/issb/api.ts");
  const db = sources.find(({ path }) => path === "src/lib/db.ts");
  const currentAffairs = sources.find(({ path }) => path === "src/lib/current-affairs.server.ts");
  assert.ok(api);
  assert.ok(db);
  assert.ok(currentAffairs);
  assert.equal((executableSource(api.content).match(/\bwithAdminTransaction\s*\(/g) ?? []).length, 6);
  assert.match(executableSource(api.content), /getAdminSql\s*\(/);
  assert.match(executableSource(db.content), /ISSB_ADMIN_DATABASE_URL/);
  assert.match(executableSource(db.content), /ISSB_CRON_DATABASE_URL/);
  assert.match(executableSource(currentAffairs.content), /const sql = await getCronSql\(\)/);
  assert.match(executableSource(currentAffairs.content), /await assertCurrentAffairsEnabled\(sql\)/);
});


