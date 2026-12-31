import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import test from "node:test";
import { promisify } from "node:util";
import { Pool } from "pg";
import {
  runUserTransaction,
  type TransactionPool,
} from "./db-transaction.ts";

const databaseUrl = process.env.ISSB_TEST_DATABASE_URL;
const enabled = process.env.ISSB_RUN_PROVIDER_DB_TESTS === "true" && Boolean(databaseUrl);
const execFileAsync = promisify(execFile);

test("provider PostgreSQL enforces transaction-local learner isolation, reuse, concurrency and rollback", {
  skip: !enabled ? "Set ISSB_RUN_PROVIDER_DB_TESTS=true and ISSB_TEST_DATABASE_URL to an isolated, disposable PostgreSQL database." : false,
}, async () => {
  const schema = `issb_tx_test_${randomBytes(8).toString("hex")}`;
  const runnerSchema = `issb_migrate_test_${randomBytes(8).toString("hex")}`;
  const adminPool = new Pool({ connectionString: databaseUrl, max: 1 });
  let singleConnectionPool: Pool | undefined;
  let concurrentPool: Pool | undefined;

  try {
    const role = await adminPool.query<{ rolsuper: boolean; rolbypassrls: boolean }>(`
      select r.rolsuper, r.rolbypassrls
      from pg_roles r
      where r.rolname = current_user
    `);
    assert.equal(role.rows[0]?.rolsuper, false, "test role must not be a superuser");
    assert.equal(role.rows[0]?.rolbypassrls, false, "test role must not bypass row-level security");

    await adminPool.query(`create schema "${schema}"`);
    await adminPool.query(`create schema "${runnerSchema}"`);
    await adminPool.query(`
      create table "${schema}".learner_records (
        id integer generated always as identity primary key,
        user_id text not null,
        note text not null
      )
    `);
    await adminPool.query(`
      insert into "${schema}".learner_records (user_id, note)
      values ('learner-a', 'A private row'), ('learner-b', 'B private row')
    `);
    await adminPool.query(`
      alter table "${schema}".learner_records enable row level security;
      alter table "${schema}".learner_records force row level security;
      create policy learner_record_isolation
        on "${schema}".learner_records
        using (user_id = current_setting('app.user_id', true))
        with check (user_id = current_setting('app.user_id', true))
    `);

    singleConnectionPool = new Pool({
      connectionString: databaseUrl,
      max: 1,
      options: `-c search_path=${schema}`,
    });
    const one = singleConnectionPool as unknown as TransactionPool;

    const readOwnedRows = (pool: TransactionPool, userId: string) =>
      runUserTransaction(pool, userId, async (sql) => {
        const identity = await sql.query<{ user_id: string; backend_pid: number }>(
          "select current_setting('app.user_id', true) as user_id, pg_backend_pid() as backend_pid",
        );
        const rows = await sql<{ user_id: string; note: string }>`
          select user_id, note from learner_records order by user_id
        `;
        return { identity: identity[0]?.user_id, backendPid: identity[0]?.backend_pid, rows };
      });

    const first = await readOwnedRows(one, "learner-a");
    assert.equal(first.identity, "learner-a");
    assert.deepEqual(first.rows.map((row) => row.user_id), ["learner-a"]);

    const second = await readOwnedRows(one, "learner-b");
    assert.equal(second.identity, "learner-b");
    assert.deepEqual(second.rows.map((row) => row.user_id), ["learner-b"]);

    const outsideTransaction = await singleConnectionPool.query<{ user_id: string | null; backend_pid: number }>(
      "select current_setting('app.user_id', true) as user_id, pg_backend_pid() as backend_pid",
    );
    assert.equal(outsideTransaction.rows[0]?.backend_pid, second.backendPid, "pool size 1 must reuse the same backend connection");
    assert.ok(
      outsideTransaction.rows[0]?.user_id == null || outsideTransaction.rows[0]?.user_id === "",
      "transaction-local identity must be cleared before the pooled connection is reused",
    );

    await assert.rejects(
      runUserTransaction(one, "learner-a", async (sql) => {
        await sql.query("insert into learner_records (user_id, note) values ($1, $2)", ["learner-a", "rolled back"]);
        throw new Error("synthetic rollback check");
      }),
      /synthetic rollback check/,
    );
    const afterRollback = await readOwnedRows(one, "learner-a");
    assert.deepEqual(afterRollback.rows.map((row) => row.note), ["A private row"]);

    concurrentPool = new Pool({
      connectionString: databaseUrl,
      max: 2,
      options: `-c search_path=${schema}`,
    });
    const concurrent = concurrentPool as unknown as TransactionPool;
    const overlapRead = (userId: string) =>
      runUserTransaction(concurrent, userId, async (sql) => {
        const before = await sql<{ user_id: string }>`
          select current_setting('app.user_id', true) as user_id
        `;
        await sql.query("select pg_sleep(0.05)");
        const after = await sql<{ user_id: string }>`
          select current_setting('app.user_id', true) as user_id
        `;
        const rows = await sql<{ user_id: string }>`select user_id from learner_records`;
        return { before: before[0]?.user_id, after: after[0]?.user_id, visible: rows.map((row) => row.user_id) };
      });

    const [a, b] = await Promise.all([overlapRead("learner-a"), overlapRead("learner-b")]);
    assert.deepEqual(a, { before: "learner-a", after: "learner-a", visible: ["learner-a"] });

    assert.deepEqual(b, { before: "learner-b", after: "learner-b", visible: ["learner-b"] });

    // Exercise the real migration runner in a second isolated schema. The URL
    // search_path confines every unqualified migration object to this schema.
    const runnerUrl = new URL(databaseUrl!);
    runnerUrl.searchParams.set("options", `-c search_path=${runnerSchema}`);
    const runnerEnv = {
      ...process.env,
      DATABASE_URL: runnerUrl.toString(),
      MIGRATIONS_APPROVED: "true",
    };
    const firstRun = await execFileAsync(process.execPath, ["scripts/migrate.mjs"], {
      cwd: process.cwd(),
      env: runnerEnv,
    });
    assert.match(firstRun.stdout, /applied 0001_auth\.sql/);
    assert.match(firstRun.stdout, /applied 0002_issb\.sql/);
    assert.match(firstRun.stdout, /applied 0003_academy_accounts_courses\.sql/);
    assert.match(firstRun.stdout, /applied 0004_current_affairs\.sql/);
    assert.match(firstRun.stdout, /done — 4 migration\(s\) applied/);

    const runnerVerification = await adminPool.query<{
      migration_count: string;
      table_count: string;
      current_affairs_enabled: boolean;
    }>(
      `select
        (select count(*) from "${runnerSchema}"._migrations) as migration_count,
        (select count(*) from information_schema.tables where table_schema = $1 and table_type = 'BASE TABLE') as table_count,
        (select enabled from "${runnerSchema}".feature_controls where feature_key = 'current-affairs') as current_affairs_enabled`,
      [runnerSchema],
    );
    assert.equal(runnerVerification.rows[0]?.migration_count, "4");
    assert.equal(runnerVerification.rows[0]?.table_count, "22");
    assert.equal(runnerVerification.rows[0]?.current_affairs_enabled, false);

    const secondRun = await execFileAsync(process.execPath, ["scripts/migrate.mjs"], {
      cwd: process.cwd(),
      env: runnerEnv,
    });
    assert.match(secondRun.stdout, /up to date/);

  } finally {
    await concurrentPool?.end();
    await singleConnectionPool?.end();
    await adminPool.query(`drop schema if exists "${schema}" cascade`).catch(() => undefined);
    await adminPool.query(`drop schema if exists "${runnerSchema}" cascade`).catch(() => undefined);
    await adminPool.end();
  }
});
