# Current Affairs Migration 0004 — Static Integration Audit

**Audit date:** 27 December 2026  
**Branch:** `issb/dual-track-redesign`  
**Reviewed baseline:** `8a98784fbe1e629c8ce36ebd4fdfbe4561be39ae`; follow-up changes are listed below.  
**Scope:** Static repository review only. No database connection, migration execution, sync request, deployment, or browser test was performed.

## Executive result

**Status: NOT CLEARED FOR PRODUCTION ACTIVATION.** Migration 0004 is additive in shape and its declared prerequisites are present in migration 0003, but the end-to-end release gate is incomplete. Keep `CURRENT_AFFAIRS_SYNC_ENABLED` unset/false and AI summaries disabled until the target database, migration history, backup/restore path, and non-production test are verified.

## Verified findings

1. **Database target.** `src/lib/db.ts` selects PostgreSQL only when server-side `DATABASE_URL` is non-empty; otherwise it selects an in-memory PGLite fallback. The Current Affairs server module imports this server-only database client. The target must therefore be verified from the actual deployment environment; repository code alone cannot identify the production database instance or branch.
2. **Feature-control prerequisite.** Migration 0003 creates `feature_controls` with `feature_key` as its primary key, `enabled boolean not null default true`, and `lock_message text not null default ''`. Migration 0004's insert is compatible with those columns and uses `ON CONFLICT (feature_key) DO NOTHING`.
3. **Feature-control semantics — corrected on branch.** The Current Affairs server module now checks `feature_controls.enabled` for `current-affairs` before both archive reads and sync work. A missing row or disabled row fails closed with `CurrentAffairsDisabledError`; the API returns HTTP 503 with a stable `feature_disabled` code. The migration now inserts the row disabled by default with an owner-activation message; the existing owner section-control workflow can enable it only after review.
4. **Public archive API.** `GET /api/current-affairs` returns archive records and sync metadata without authentication and applies a short public cache header. This is consistent with the public archive product design, but it means imported headlines/excerpts and the latest sync status are intentionally public. Do not store private notes or learner data in these tables.
5. **Sync endpoint.** `POST /api/current-affairs` checks the server-only `CURRENT_AFFAIRS_SYNC_ENABLED` switch first, then requires a non-empty `CRON_SECRET` and compares the exact Bearer header using a length check and `timingSafeEqual`. This is a useful defense-in-depth sequence. The endpoint returns generic failure details to callers rather than database/provider error contents.
6. **Migration prerequisites and shape.** Migration 0004 creates the two tables and indexes, and its `feature_controls` dependency is satisfied by migration 0003 when migrations are applied in order. Article URL uniqueness supports the upsert conflict target. The sync ledger has one row per UTC `sync_date`.
7. **Migration execution path — clarified on branch.** The configured `npm run build` command invokes Vite only; it does not run migrations. The explicit `npm run db:migrate` command invokes `scripts/migrate.mjs`. The stale script header claiming that migrations run during build has been corrected. The database migrator now refuses a configured `DATABASE_URL` unless the operator also supplies the exact per-command acknowledgement `MIGRATIONS_APPROVED=true`. This is a guard against accidental execution, not proof of target identity or backup readiness.
8. **Feed input bounds — corrected on branch.** The importer now enforces the 1 MB response cap while streaming, independent of whether `Content-Length` is missing or inaccurate. Regression coverage exercises chunked input without a declared length.
9. **AI fallback.** AI summarisation is gated by both a server-only provider key and `CURRENT_AFFAIRS_AI_ENABLED === 'true'`; the feed excerpts remain the fallback. No provider key or AI activation was inspected or changed in this audit.
10. **Retry/lease behavior.** The sync implementation supports retry of failed/partial runs and fences ledger completion/failure updates using the claimed `started_at` timestamp. This protects ledger state from stale attempts, but it does not prove that an expired worker cannot still finish article upserts after a newer worker has claimed the ledger. Database-backed concurrency tests remain a release requirement.


11. **Publisher-link validation — tightened on branch.** Feed article links must use the exact reviewed publisher hostname (with optional `www` normalization); credential-bearing URLs, non-standard ports and unreviewed subdomains are rejected. Regression cases cover these inputs.

## Release gates still required

- Confirm the exact production Vercel project, server-side `DATABASE_URL` target, PostgreSQL provider, and database branch without disclosing credentials.
- Verify the live `_migrations` history and confirm whether migrations 0001–0004 have actually been applied; do not infer state from Git commits.
- Take a provider backup/snapshot and verify a practical restore path.
- The new isolated PGLite integration test exercises migration 0004 SQL, table creation, canonical-URL uniqueness, preservation of an owner-disabled feature flag, disabled fresh-install defaults, preservation of an owner-disabled feature flag and safe re-application. This is an embedded PostgreSQL-engine migration smoke test, not a substitute for a disposable provider-backed non-production rehearsal.
- Apply migration 0004 only to a disposable/non-production database first; test archive queries, URL upserts, partial/failed retries, and concurrent lease claims.
- Add database-backed tests proving disabled/missing feature rows block archive reads and sync before any feed/network work.
- Confirm the new fresh-install disabled default is covered by the latest passing CI run before any database rehearsal.
- Confirm final-head CI passes the PGLite migration test, migration-approval guard, streaming-limit and feature-control changes.
- Verify Vercel cron schedule behavior and production environment-variable scope. Keep the sync switch off until the above gates pass.
- Complete mobile and desktop browser checks after a safe non-production environment is available.

## Follow-up implementation on `issb/dual-track-redesign`

- Added a bounded streaming feed reader and regression coverage for the missing/misreported `Content-Length` case.
- Wired the `current-affairs` owner feature-control row into both archive reads and sync entry; missing/disabled flags now fail closed.
- Updated the API to return an explicit 503 `feature_disabled` response instead of silently treating the flag as inert.
- Added original question-bank expansion in English Grammar, Quantitative Aptitude, Verbal Intelligence and Non-Verbal Intelligence. The final branch-head CI run passed tests, typecheck and production build: [run 52007341082](https://github.com/azazalishah-2026/ISSB/actions/runs/52007341082).
- Added pure fail-closed feature-control tests for missing, disabled and enabled rows.
- Added an isolated PGLite migration test for migration 0004 and an explicit `MIGRATIONS_APPROVED=true` guard for the manual PostgreSQL migration runner. Provider-backed sync concurrency/retry tests remain pending.

## Explicitly not performed

- No migration was applied to PGLite or PostgreSQL by this audit.
- No production or non-production database was queried.
- No environment variables, secrets, cron settings, or AI settings were read or changed.
- No sync endpoint was invoked.
- No deployment, production data mutation, or browser test was performed.
