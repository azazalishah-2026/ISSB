# Database Migration Status

**Last checked:** 2026-12-31  
**Branch:** `issb/dual-track-redesign`

## Ordered migration inventory
| Migration | Purpose | Repository status | Candidate Production ledger |
|---|---|---|---|
| 0001_auth.sql | Better Auth identity/session tables | Present; protected | Applied — 2026-12-25 03:13:30.281 UTC |
| 0002_issb.sql | Profiles, attempts, physical logs, PIQ and usage | Present; protected | Applied — 2026-12-25 03:13:30.281 UTC |
| 0003_academy_accounts_courses.sql | Account/course/admin/feature-control schema | Present; protected | Applied — 2026-12-25 03:13:30.281 UTC |
| 0004_current_affairs.sql | Current Affairs articles and sync ledger | Present; additive, default-disabled | **Pending — no ledger entry found** |

The candidate database's `public._migrations` table was queried read-only. Its schema contains `name` and `applied_at`; the only rows are migrations 0001, 0002 and 0003. No learner tables or learner records were selected. Vercel Production `DATABASE_URL` metadata comment names the ISSB Master Prisma Postgres database. Prisma has production-labelled connection-string metadata, but exact credential-to-connection mapping remains unproven because no secret value was retrieved or validated.

Never edit or reorder 0001–0003. New schema work must be additive and sequenced after 0004.

## Migration execution safeguards
- `npm run build` does not apply migrations.
- Explicit runner: `npm run db:migrate`.
- With `DATABASE_URL` configured, runner requires per-command `MIGRATIONS_APPROVED=true`.
- Runner records applied filenames in `_migrations` and applies each migration transactionally.
- This acknowledgement is not proof of target identity, backup readiness or approval.

## Latest code verification
- GitHub Actions run `52793034785` passed tests, typecheck, production build and PGlite asset check for lease-fenced article and AI-summary writes.
- GitHub Actions run `52793106740` passed tests, typecheck, production build and PGlite asset check for stale-worker article/summary write-fencing tests.
- GitHub Actions run `52821809608` passed sync retry-state tests, typecheck, production build and PGlite asset check.
- Documentation runs `52821580026`, `52821628903`, `52821636913`, `52821654036` passed.
- Run `52781394137` passed concurrent daily sync lease claiming and stale-worker completion fencing.
- Run `52780845412` passed the Study Plan UI rollback integration change; Preview reached READY.
- Earlier run `52778365833` passed all verification steps for feature commit `491ee86`.
- PGlite integration applies 0001–0004 in order and checks legacy profile, attempt and PIQ preservation plus the disabled Current Affairs default.

## Provider-backed rehearsal
- Prisma project `ISSB Master`, database `ISSB Master`, production branch `main` and database region were inventoried read-only.
- A disposable Prisma Postgres task database was created from the candidate Production database's schema. It copied 78 schema statements and no application rows. The provider did not copy the application's custom `_migrations` table, RLS policies or grants.
- Applied the exact additive schema/data statements from `0004_current_affairs.sql` to the task database, then applied them a second time to test idempotence.
- Verification passed: `current_affairs_articles` has 17 columns; `current_affairs_sync_runs` has 8 columns; feed-order and category-order indexes, primary key and canonical URL unique index exist; `feature_controls.current-affairs.enabled=false` with the expected awaiting-owner message.
- The task database was permanently deleted after verification. A fresh database inventory confirmed no remaining task database.
- This is a provider-backed 0004 rehearsal against a schema clone of the candidate 0003 Production database, not a blank-database ordered 0001–0004 run, not a learner-data preservation test, and not an RLS/grant or restore test. The PGlite ordered-chain test covers the blank-database chain and sample legacy-data preservation separately.

## Read-only Production role and RLS inventory
- Effective role returned by the candidate Production connection: `prisma_application`; it is not a superuser and does not have `BYPASSRLS`.
- The role is a member of PostgreSQL predefined roles `pg_read_all_data` and `pg_write_all_data`.
- Effective SELECT, INSERT, UPDATE and DELETE table privileges resolved true for all 20 public tables queried.
- All 20 public tables reported `relrowsecurity=false` and `relforcerowsecurity=false`.
- All 20 tables are owned by `prisma_migration`; their `relacl` values were null in the inventory. No learner rows were selected.
- This confirms current database isolation is application-enforced, not RLS-enforced. Do not enable RLS as a standalone switch: the app uses a shared `pg` Pool, so a request-scoped transaction and user identity context must be designed and tested first.

## Recovery and production blockers
- Recovery procedure documented in [DATABASE_RECOVERY_RUNBOOK.md](./DATABASE_RECOVERY_RUNBOOK.md). It describes restoring to a new database, validating without learner-content exposure, approval gates, cutover and rollback. The procedure is documented but has not been exercised; no restore was initiated.
- No automated backups were listed. Prisma reports a 12-hour PITR window; no restore was initiated or tested. Re-read the live window before any recovery.
- Exact Vercel `DATABASE_URL` to Prisma connection mapping remains unverified. Connection names/comments are metadata, not proof of which credential is configured.
- Review the differences caused by task DB cloning omitting RLS policies and grants before relying on it for production permission safety.
- Do not run production DDL until target identity is proven, a PITR restore procedure is documented and reviewed, explicit owner approval is recorded, and the deployment/change window is controlled.
- Keep Current Affairs sync disabled until owner activation and post-migration smoke checks pass.

**No Production schema, migration ledger, learner rows, environment settings or feature flags were changed.**


### Blank-schema provider rehearsal — 2026-12-31
- Created a disposable task database from the candidate Production database's schema-only clone; the task database contained no application rows. Dropped the task database's public schema and recreated it empty before applying migrations.
- Created the custom public._migrations ledger, then applied the exact repository SQL files 0001_auth.sql through 0004_current_affairs.sql in order. After each successful SQL application, inserted that filename into the ledger.
- Seeded one synthetic Better Auth user and one legacy-format profile between 0002 and 0003. Verified the profile remained present and 0003 backfilled synthetic@example.invalid from the auth user.
- Verified all 4 ledger entries, 21 migration-created application tables (plus _migrations), 8 seeded courses, the case-insensitive username index, both Current Affairs feed indexes and feature_controls.current-affairs.enabled=false.
- Reapplied 0004. It completed without error, left exactly 4 ledger rows and one article table, and preserved the disabled feature flag.
- Deleted the temporary task database and re-listed databases; only the three pre-existing workspace databases remained.
- Scope caveat: this was a provider-backed SQL-level ordered-chain rehearsal with manual ledger insertion after each migration, not execution of npm run db:migrate against the provider. The runner's exact end-to-end provider invocation remains untested. No Production schema, ledger or learner data was changed.
