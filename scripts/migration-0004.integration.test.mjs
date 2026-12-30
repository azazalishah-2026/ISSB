import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { PGlite } from "@electric-sql/pglite";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const migration = await readFile(join(root, "migrations/0004_current_affairs.sql"), "utf8");


test("migration 0004 keeps current affairs disabled on a fresh database until owner activation", async (t) => {
  const db = new PGlite();
  t.after(async () => db.close());

  await db.exec(`
    create table feature_controls (
      feature_key text primary key,
      enabled boolean not null default true,
      lock_message text not null default '',
      updated_by text not null default '',
      updated_at timestamptz not null default now()
    );
  `);

  await db.exec(migration);
  const flag = await db.query(
    "select enabled, lock_message from feature_controls where feature_key = 'current-affairs'",
  );
  assert.equal(flag.rows.length, 1);
  assert.equal(flag.rows[0]?.enabled, false);
  assert.equal(flag.rows[0]?.lock_message, "Awaiting owner activation after database review");
});

test("migration 0004 creates its schema, preserves an owner lock and is re-runnable", async (t) => {
  const db = new PGlite();
  t.after(async () => db.close());

  // Model the prerequisite table from migration 0003 and an owner-disabled row.
  await db.exec(`
    create table feature_controls (
      feature_key text primary key,
      enabled boolean not null default true,
      lock_message text not null default '',
      updated_by text not null default '',
      updated_at timestamptz not null default now()
    );
    insert into feature_controls (feature_key, enabled, lock_message)
    values ('current-affairs', false, 'Temporarily locked by owner');
  `);

  await db.exec(migration);

  const tables = await db.query(
    "select table_name from information_schema.tables where table_schema = 'public' and table_name in ('current_affairs_articles', 'current_affairs_sync_runs') order by table_name",
  );
  assert.deepEqual(tables.rows.map((row) => row.table_name), [
    "current_affairs_articles",
    "current_affairs_sync_runs",
  ]);

  const locked = await db.query(
    "select enabled, lock_message from feature_controls where feature_key = 'current-affairs'",
  );
  assert.equal(locked.rows[0]?.enabled, false);
  assert.equal(locked.rows[0]?.lock_message, "Temporarily locked by owner");

  const inserted = await db.query(
    "select enabled from feature_controls where feature_key = 'current-affairs'",
  );
  assert.equal(inserted.rows.length, 1);

  // The canonical URL uniqueness constraint is required by the importer upsert.
  await db.query(
    "insert into current_affairs_articles (source_key, source_name, title, canonical_url) values ('test', 'Test source', 'One', 'https://example.test/story')",
  );
  await assert.rejects(
    db.query(
      "insert into current_affairs_articles (source_key, source_name, title, canonical_url) values ('test', 'Test source', 'Duplicate', 'https://example.test/story')",
    ),
  );

  // A fresh feature key receives the intended enabled default.
  await db.query(
    "insert into feature_controls (feature_key) values ('current-affairs-test')",
  );
  const defaultFlag = await db.query(
    "select enabled from feature_controls where feature_key = 'current-affairs-test'",
  );
  assert.equal(defaultFlag.rows[0]?.enabled, true);

  // Re-applying this additive migration must not duplicate or reset the owner row.
  await db.exec(migration);
  const afterRetry = await db.query(
    "select enabled, lock_message from feature_controls where feature_key = 'current-affairs'",
  );
  assert.equal(afterRetry.rows.length, 1);
  assert.equal(afterRetry.rows[0]?.enabled, false);
  assert.equal(afterRetry.rows[0]?.lock_message, "Temporarily locked by owner");

  const syncColumns = await db.query(
    "select column_name from information_schema.columns where table_name = 'current_affairs_sync_runs'",
  );
  assert.ok(syncColumns.rows.some((row) => row.column_name === "sync_date"));
  assert.ok(syncColumns.rows.some((row) => row.column_name === "started_at"));
});


test("full ordered migration chain preserves legacy learner records and leaves Current Affairs locked", async (t) => {
  const db = new PGlite();
  t.after(async () => db.close());

  const migrationNames = [
    "0001_auth.sql",
    "0002_issb.sql",
    "0003_academy_accounts_courses.sql",
    "0004_current_affairs.sql",
  ];
  const sqlByName = new Map();
  for (const name of migrationNames) {
    sqlByName.set(name, await readFile(join(root, "migrations", name), "utf8"));
  }

  // Apply only to a fresh, isolated in-memory PostgreSQL engine. This does not
  // connect to or mutate any configured provider database.
  await db.exec(sqlByName.get("0001_auth.sql"));
  await db.exec(sqlByName.get("0002_issb.sql"));

  await db.exec(`
    insert into "user" (id, name, email, "emailVerified")
    values ('legacy-user-1', 'Legacy Learner', 'legacy@example.test', false);
    insert into profiles (user_id, phone, username, full_name, city, service, role, recovery_hash)
    values ('legacy-user-1', '03000000001', 'legacy_learner', 'Legacy Learner', 'Peshawar', 'Army', 'cadet', 'legacy-hash');
    insert into attempts (user_id, kind, score, total, detail)
    values ('legacy-user-1', 'verbal', 7, 10, 'pre-migration attempt');
    insert into piq (user_id, payload)
    values ('legacy-user-1', '{\"motivation\":\"serve with integrity\"}');
  `);

  await db.exec(sqlByName.get("0003_academy_accounts_courses.sql"));

  // Simulate an owner-reviewed pre-existing lock: 0004 must not overwrite it.
  await db.exec(`
    insert into feature_controls (feature_key, enabled, lock_message, updated_by)
    values ('current-affairs', false, 'Owner review still pending', 'owner-user');
  `);
  await db.exec(sqlByName.get("0004_current_affairs.sql"));

  const profile = await db.query(
    "select user_id, email, status from profiles where user_id = 'legacy-user-1'",
  );
  assert.deepEqual(profile.rows, [
    { user_id: "legacy-user-1", email: "legacy@example.test", status: "active" },
  ]);

  const attempt = await db.query(
    "select kind, score, total, detail from attempts where user_id = 'legacy-user-1'",
  );
  assert.deepEqual(attempt.rows, [
    { kind: "verbal", score: 7, total: 10, detail: "pre-migration attempt" },
  ]);

  const piq = await db.query(
    "select payload from piq where user_id = 'legacy-user-1'",
  );
  assert.equal(piq.rows[0]?.payload, '{"motivation":"serve with integrity"}');

  const currentAffairsFlag = await db.query(
    "select enabled, lock_message, updated_by from feature_controls where feature_key = 'current-affairs'",
  );
  assert.deepEqual(currentAffairsFlag.rows, [
    { enabled: false, lock_message: "Owner review still pending", updated_by: "owner-user" },
  ]);

  const createdTables = await db.query(
    "select table_name from information_schema.tables where table_schema = 'public' and table_name in ('current_affairs_articles', 'current_affairs_sync_runs') order by table_name",
  );
  assert.deepEqual(createdTables.rows.map((row) => row.table_name), [
    "current_affairs_articles",
    "current_affairs_sync_runs",
  ]);
});
