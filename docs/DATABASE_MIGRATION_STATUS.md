# Database Migration Status

**Last checked:** .0.6-12-30  
**Branch:** `issb/dual-track-redesign`

## Ordered migration inventory
| Migration | Purpose | Repository status | Candidate Production ledger |
|---|---|---|---|
| 0001_auth.sql | Better Auth identity/session tables | Present; protected | Applied — 2026-12-25 03:13:30.281 UTC |
| 0002_issb.sql | Profiles, attempts, physical logs, PIQ and usage | Present; protected | Applied — 2026-12-25 03:13:30.281 UTC |
| 0003_academy_accounts_courses.sql | Account/course/admin/feature-control schema | Present; protected | Applied — 2026-12-25 03:13:30.281 UTC |
| 0004_current_affairs.sql | Current Affairs articles and sync ledger | Present; additive, default-disabled | **Pending — no ledger entry found** |

The candidate database's `public._migrations` table was queried read-only. Its schema contains `name` and `applied_at`; the only rows are migrations 0001, 0002 and 0003. No learner tables or learner records were selected. The exact Vercel-to-Prisma connection mapping remains unproven because the Vercel secret value was not decrypted; the result is therefore recorded as the likely Production database, not a cryptographically confirmed mapping.

Never edit or reorder 0001–0003. New schema work must be additive and sequenced after 0004.

## Migration execution safeguards
- `npm run build` does not apply migrations.
- Explicit runner: `npm run db:migrate`.
- With `DATABASE_URL` configured, runner requires per-command `MIGRATIONS_APPROVED=true`.
- Runner records applied filenames in `_migrations` and applies each migration transactionally.
- This acknowledgement is not proof of target identity, backup readiness or approval.

## Latest code verification
- GitHub Actions run `52781394137` completed successfully for commit `9980c2cb06d833b3df057bf58a4c379660a0d4ed`: tests, typecheck, production build and PGlite asset check all passed.
- The added integration coverage verifies concurrent daily sync lease claiming, stale lease takeover, fencing of the previous worker, and successful completion by the replacement worker.
- GitHub Actions run `52780801969` passed the Study Plan helper/test commit; run `52780845412` passed the corresponding UI integration change.
- Earlier run `52778365833` passed all verification steps for feature commit `491ee86`.
- PGlite integration applies 0001–0004 in order and checks legacy profile, attempt and PIQ preservation plus the disabled Current Affairs default. It is not a provider-backed rehearsal.

## Read-only provider and recovery review
- Vercel Production `DATABASE_URL` is labelled as a direct connection to the ISSB Master Prisma Postgres production database; its secret value remains undecrypted.
- Prisma read-only inventory found the ISSB Master project, a ready database named ISSB Master and one `main` branch marked production. A production-named connection string exists, but exact mapping to Vercel's secret remains unverified.
- No automated backups were listed. Prisma reports a 12-hour PITR window. No restore was initiated or tested.
- A temporary schema-only task database was created from the candidate database and immediately removed after confirming it did not copy the application's custom `_migrations` ledger. No DDL or migration was executed on that temporary database.
- Provider-backed migration rehearsal remains outstanding. The available database query action is read/data-only and cannot execute schema DDL; do not substitute manual SQL or run a migration on Production.
- Production variables `BETTER_AUTH_SECRET`, `ISSB_OWNER_USER_IDS` and `CRON_SECRET` exist; values were not retrieved. No visible `CURRENT_AFFAIRS_SYNC_ENABLED`, `XAI_API_KEY` or `VITE_AUTH_ENABLED` entry was returned.

## Required before production 0004
1. Confirm exact Vercel `DATABASE_URL` to Prisma connection mapping without exposing credentials.
2. Obtain approved read-only evidence of the candidate Production `_migrations` history and target identity.
3. Document and verify the PITR recovery procedure; note there are no listed automated backups.
4. Rehearse migrations 0001–0004 on a disposable provider-backed database using an approved DDL-capable migration runner.
5. Exercise archive queries, URL upserts, disabled feature gating, retries and concurrent sync leases.
6. Obtain explicit owner approval for target and change window.
7. Apply only the next pending migration after all gates; verify schema/history and owner flag.
8. Keep Current Affairs sync disabled until owner activation and smoke checks pass.

**No Production schema, migration ledger, learner rows, environment settings or feature flags were changed.**
