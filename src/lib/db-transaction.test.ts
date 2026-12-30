import assert from "node:assert/strict";
import test from "node:test";
import {
  runDatabaseTransaction,
  runEmbeddedDatabaseTransaction,
  runEmbeddedUserTransaction,
  runUserTransaction,
  type EmbeddedTransactionHost,
  type TransactionClient,
  type TransactionPool,
} from "./db-transaction.ts";

function createPool(options: { failOn?: string } = {}) {
  const calls: Array<{ sql: string; params?: unknown[] }> = [];
  let releases = 0;
  const client: TransactionClient = {
    async query<Row>(sql: string, params: unknown[] = []) {
      calls.push({ sql, params });
      if (options.failOn === sql) throw new Error("synthetic database failure");
      return { rows: [{ value: "ok" }] as Row[] };
    },
    release() {
      releases += 1;
    },
  };
  const pool: TransactionPool = {
    async connect() {
      calls.push({ sql: "CONNECT" });
      return client;
    },
  };
  return { pool, calls, get releases() { return releases; } };
}

test("runs a non-identity transaction on one checked-out client and commits", async () => {
  const mock = createPool();
  const result = await runDatabaseTransaction(mock.pool, async (sql) => {
    return sql.query<{ value: string }>("select $1::text as value", ["atomic"]);
  });
  assert.deepEqual(result, [{ value: "ok" }]);
  assert.deepEqual(mock.calls.map((call) => call.sql), [
    "CONNECT",
    "BEGIN",
    "select $1::text as value",
    "COMMIT",
  ]);
  assert.equal(mock.releases, 1);
});

test("rolls back a non-identity transaction when audit work fails", async () => {
  const mock = createPool();
  await assert.rejects(
    runDatabaseTransaction(mock.pool, async (sql) => {
      await sql.query("update protected_rows set value = $1", ["changed"]);
      throw new Error("audit insert failed");
    }),
    /audit insert failed/,
  );
  assert.deepEqual(mock.calls.map((call) => call.sql), [
    "CONNECT",
    "BEGIN",
    "update protected_rows set value = $1",
    "ROLLBACK",
  ]);
  assert.equal(mock.releases, 1);
});

test("uses one checked-out client for identity, tagged queries, parameterized queries and commit", async () => {
  const mock = createPool();
  const result = await runUserTransaction(mock.pool, "learner-123", async (sql) => {
    const tagged = await sql`select * from attempts where user_id = ${"learner-123"}`;
    const queried = await sql.query("select $1::text as value", ["safe"]);
    return { tagged, queried };
  });

  assert.deepEqual(result.tagged, [{ value: "ok" }]);
  assert.deepEqual(result.queried, [{ value: "ok" }]);
  assert.deepEqual(mock.calls.map((call) => call.sql), [
    "CONNECT",
    "BEGIN",
    "SELECT set_config('app.user_id', $1, true)",
    "select * from attempts where user_id = $1",
    "select $1::text as value",
    "COMMIT",
  ]);
  assert.deepEqual(mock.calls[2].params, ["learner-123"]);
  assert.deepEqual(mock.calls[3].params, ["learner-123"]);
  assert.equal(mock.releases, 1);
});

test("rolls back and releases the client when callback work fails", async () => {
  const mock = createPool();
  await assert.rejects(
    runUserTransaction(mock.pool, "learner-123", async () => {
      throw new Error("callback failed");
    }),
    /callback failed/,
  );
  assert.equal(mock.calls.at(-1)?.sql, "ROLLBACK");
  assert.equal(mock.releases, 1);
});

test("rolls back when setting the transaction identity fails", async () => {
  const mock = createPool({ failOn: "SELECT set_config('app.user_id', $1, true)" });
  await assert.rejects(
    runUserTransaction(mock.pool, "learner-123", async () => "unreachable"),
    /synthetic database failure/,
  );
  assert.equal(mock.calls.at(-1)?.sql, "ROLLBACK");
  assert.equal(mock.releases, 1);
});

test("does not check out a connection for missing or blank identities", async () => {
  const mock = createPool();
  for (const identity of ["", "   "]) {
    await assert.rejects(
      runUserTransaction(mock.pool, identity, async () => "unreachable"),
      /verified user identity is required/i,
    );
  }
  assert.deepEqual(mock.calls, []);
  assert.equal(mock.releases, 0);
});

test("releases the client when BEGIN fails without attempting rollback", async () => {
  const mock = createPool({ failOn: "BEGIN" });
  await assert.rejects(
    runUserTransaction(mock.pool, "learner-123", async () => "unreachable"),
    /synthetic database failure/,
  );
  assert.equal(mock.calls.at(-1)?.sql, "BEGIN");
  assert.equal(mock.releases, 1);
});


test("PGlite rolls back all writes in a non-identity transaction", async () => {
  const { PGlite } = await import("@electric-sql/pglite");
  const database = new PGlite();
  try {
    await database.exec("create table audit_atomicity (id integer primary key, value text not null)");
    await assert.rejects(
      runEmbeddedDatabaseTransaction(database as unknown as EmbeddedTransactionHost, async (sql) => {
        await sql.query("insert into audit_atomicity (id, value) values ($1, $2)", [1, "change"]);
        await sql.query("insert into audit_atomicity (id, value) values ($1, $2)", [1, "duplicate audit"]);
      }),
      /duplicate key value violates unique constraint/i,
    );
    const rows = await database.query("select id, value from audit_atomicity");
    assert.deepEqual(rows.rows, []);
  } finally {
    await database.close();
  }
});

test("PGlite binds app.user_id inside the embedded transaction and clears it after commit", async () => {
  const { PGlite } = await import("@electric-sql/pglite");
  const database = new PGlite();
  try {
    const observed = await runEmbeddedUserTransaction(
      database as unknown as EmbeddedTransactionHost,
      "embedded-learner",
      async (sql) => {
        const rows = await sql.query<{ user_id: string }>(
          "select current_setting('app.user_id', true) as user_id",
        );
        return rows[0]?.user_id;
      },
    );
    assert.equal(observed, "embedded-learner");

    const outside = await database.query<{ user_id: string | null }>(
      "select current_setting('app.user_id', true) as user_id",
    );
    assert.ok(
      outside.rows[0]?.user_id == null || outside.rows[0]?.user_id === "",
      "transaction-local identity must not leak into the next request",
    );
  } finally {
    await database.close();
  }
});

test("concurrent PGlite learner transactions observe only their own identity", async () => {
  const { PGlite } = await import("@electric-sql/pglite");
  const database = new PGlite();
  try {
    const readIdentity = (userId: string) =>
      runEmbeddedUserTransaction(
        database as unknown as EmbeddedTransactionHost,
        userId,
        async (sql) => {
          const first = await sql.query<{ user_id: string }>(
            "select current_setting('app.user_id', true) as user_id",
          );
          await new Promise((resolve) => setTimeout(resolve, 5));
          const second = await sql.query<{ user_id: string }>(
            "select current_setting('app.user_id', true) as user_id",
          );
          return [first[0]?.user_id, second[0]?.user_id];
        },
      );

    const [learnerA, learnerB] = await Promise.all([
      readIdentity("learner-a"),
      readIdentity("learner-b"),
    ]);
    assert.deepEqual(learnerA, ["learner-a", "learner-a"]);
    assert.deepEqual(learnerB, ["learner-b", "learner-b"]);
  } finally {
    await database.close();
  }
});
