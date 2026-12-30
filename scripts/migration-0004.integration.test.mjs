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


test("Current Affairs sync lease admits one claimant and fences off an expired worker", async (t) => {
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

  const claimSql = `
    insert into current_affairs_sync_runs (sync_date, status, started_at, error_message)
    values ('2026-12-30'::date, 'running', now(), '')
    on conflict (sync_date) do update
      set status = 'running', started_at = now(), finished_at = null,
          items_found = 0, items_saved = 0, ai_status = 'not_configured', error_message = ''
      where current_affairs_sync_runs.status in ('failed', 'partial')
         or (current_affairs_sync_runs.status = 'running'
             and current_affairs_sync_runs.started_at < now() - interval '10 minutes')
    returning sync_date::text as sync_date, started_at::text as started_at
  `;

  const concurrentClaims = await Promise.all([
    db.query(claimSql),
    db.query(claimSql),
  ]);
  assert.equal(
    concurrentClaims.filter((result) => result.rows.length === 1).length,
    1,
    "only one concurrent request should acquire the daily lease",
  );
  const originalClaim = concurrentClaims.find((result) => result.rows.length === 1)?.rows[0];
  assert.ok(originalClaim, "the winning concurrent claim should be present");

  await db.query(
    "update current_affairs_sync_runs set started_at = now() - interval '11 minutes' where sync_date = '2026-12-30'::date",
  );
  const takeover = await db.query(claimSql);
  assert.equal(takeover.rows.length, 1, "a stale lease should be recoverable");
  const replacementClaim = takeover.rows[0];
  assert.ok(replacementClaim, "the replacement claim should be present");

  const staleFinish = await db.query(
    `update current_affairs_sync_runs
        set status = 'completed', finished_at = now()
      where sync_date = $1::date and started_at = $2::timestamptz and status = 'running'
      returning sync_date`,
    [originalClaim.sync_date, originalClaim.started_at],
  );
  assert.equal(staleFinish.rows.length, 0, "an expired worker must not finish a replacement lease");

  const currentFinish = await db.query(
    `update current_affairs_sync_runs
        set status = 'completed', finished_at = now()
      where sync_date = $1::date and started_at = $2::timestamptz and status = 'running'
      returning sync_date`,
    [replacementClaim.sync_date, replacementClaim.started_at],
  );
  assert.equal(currentFinish.rows.length, 1);
  const ledger = await db.query(
    "select status from current_affairs_sync_runs where sync_date = '2026-12-30'::date",
  );
  assert.equal(ledger.rows[0]?.status, "completed");
});


test("an expired sync worker cannot persist feed items or AI summaries after lease takeover", async (t) => {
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

  const date = "2026-12-30";
  const claim = () => db.query(
    `insert into current_affairs_sync_runs (sync_date, status, started_at, error_message)
     values ($1::date, 'running', now(), '')
     on conflict (sync_date) do update
       set status = 'running', started_at = now(), finished_at = null,
           items_found = 0, items_saved = 0, ai_status = 'not_configured', error_message = ''
       where current_affairs_sync_runs.status in ('failed', 'partial')
          or (current_affairs_sync_runs.status = 'running'
              and current_affairs_sync_runs.started_at < now() - interval '10 minutes')
     returning sync_date::text as sync_date, started_at::text as started_at`,
    [date],
  );

  const original = await claim();
  assert.equal(original.rows.length, 1);
  const originalStartedAt = original.rows[0].started_at;
  await db.query(
    "update current_affairs_sync_runs set started_at = now() - interval '11 minutes' where sync_date = $1::date",
    [date],
  );
  const replacement = await claim();
  assert.equal(replacement.rows.length, 1);
  const replacementStartedAt = replacement.rows[0].started_at;

  const article = {
    source_key: "test",
    source_name: "Test source",
    title: "Lease-fenced article",
    canonical_url: "https://example.test/lease-fenced",
    source_guid: "lease-fenced-1",
    published_at: null,
    excerpt: "Test excerpt",
    category: "Pakistan",
    tags: ["test"],
  };
  const insertForLease = `
    with owned_lease as materialized (
      select sync_date from current_affairs_sync_runs
       where sync_date = $2::date and started_at = $3::timestamptz and status = 'running'
       for update
    )
    insert into current_affairs_articles
      (source_key, source_name, title, canonical_url, source_guid, published_at, excerpt, category, tags, last_seen_at, updated_at)
    select incoming.source_key, incoming.source_name, incoming.title, incoming.canonical_url,
           incoming.source_guid, incoming.published_at, incoming.excerpt, incoming.category, incoming.tags, now(), now()
      from jsonb_to_recordset($1::jsonb) as incoming(
        source_key text, source_name text, title text, canonical_url text, source_guid text,
        published_at timestamptz, excerpt text, category text, tags text[]
      )
      cross join owned_lease
    on conflict (canonical_url) do update set title = excluded.title
    returning id
  `;
  const staleInsert = await db.query(insertForLease, [JSON.stringify([article]), date, originalStartedAt]);
  assert.equal(staleInsert.rows.length, 0, "the replaced worker must not insert or upsert feed items");

  const currentInsert = await db.query(insertForLease, [JSON.stringify([article]), date, replacementStartedAt]);
  assert.equal(currentInsert.rows.length, 1, "the current lease owner can persist feed items");
  const articleId = currentInsert.rows[0].id;

  const updateSummaryForLease = `
    with owned_lease as materialized (
      select sync_date from current_affairs_sync_runs
       where sync_date = $2::date and started_at = $3::timestamptz and status = 'running'
       for update
    )
    update current_affairs_articles as article
       set ai_summary = update_row.ai_summary,
           key_points = update_row.key_points,
           updated_at = now()
      from jsonb_to_recordset($1::jsonb) as update_row(
        id bigint, ai_summary text, key_points jsonb
      )
      cross join owned_lease
     where article.id = update_row.id
    returning article.id
  `;
  const summary = [{ id: articleId, ai_summary: "Grounded test summary", key_points: ["Test point"] }];
  const staleSummary = await db.query(updateSummaryForLease, [JSON.stringify(summary), date, originalStartedAt]);
  assert.equal(staleSummary.rows.length, 0, "the replaced worker must not write AI summaries");

  const currentSummary = await db.query(updateSummaryForLease, [JSON.stringify(summary), date, replacementStartedAt]);
  assert.equal(currentSummary.rows.length, 1, "the current lease owner can write AI summaries");
  const saved = await db.query("select ai_summary from current_affairs_articles where id = $1", [articleId]);
  assert.equal(saved.rows[0].ai_summary, "Grounded test summary");
});


test("daily sync lease permits failed and partial retries but not active or completed reruns", async (t) => {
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

  const date = "2026-12-31";
  const claim = () => db.query(
    `insert into current_affairs_sync_runs (sync_date, status, started_at, error_message)
     values ($1::date, 'running', now(), '')
     on conflict (sync_date) do update
       set status = 'running', started_at = now(), finished_at = null,
           items_found = 0, items_saved = 0, ai_status = 'not_configured', error_message = ''
       where current_affairs_sync_runs.status in ('failed', 'partial')
          or (current_affairs_sync_runs.status = 'running'
              and current_affairs_sync_runs.started_at < now() - interval '10 minutes')
     returning sync_date::text as sync_date, started_at::text as started_at`,
    [date],
  );

  const first = await claim();
  assert.equal(first.rows.length, 1, "first daily sync should acquire the lease");
  const activeDuplicate = await claim();
  assert.equal(activeDuplicate.rows.length, 0, "an active running lease must block duplicate work");

  await db.query(
    "update current_affairs_sync_runs set status = 'failed', finished_at = now() where sync_date = $1::date",
    [date],
  );
  const failedRetry = await claim();
  assert.equal(failedRetry.rows.length, 1, "a failed daily sync must be retryable");

  await db.query(
    "update current_affairs_sync_runs set status = 'partial', finished_at = now() where sync_date = $1::date",
    [date],
  );
  const partialRetry = await claim();
  assert.equal(partialRetry.rows.length, 1, "a partial daily sync must be retryable");

  await db.query(
    "update current_affairs_sync_runs set status = 'completed', finished_at = now() where sync_date = $1::date",
    [date],
  );
  const completedDuplicate = await claim();
  assert.equal(completedDuplicate.rows.length, 0, "a completed daily sync must not be rerun automatically");
});
