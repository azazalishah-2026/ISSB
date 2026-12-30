# Database Migration Status

**Last checked:** 2026-12-30  
**Branch:** `issb/dual-track-redesign`

## Ordered migration inventory
| Migration | Purpose | Repository status | Live database status |
|---|---|---|---|
| 0001_auth.sql | Better Auth identity/session tables | Present; protected | Not independently queried in this audit |
| 0002_issb.sql | Profiles, attempts, physical logs, PIQ and usage | Present; protected | Not independently queried in this audit |
| 0003_academy_accounts_courses.sql | Account/course/admin/feature-control schema | Present; protected | Not independently queried in this audit |
| 0004_current_affairs.sql | Current Affairs articles and sync ledger | Present; additive, default-disabled | **Not confirmed applied to Production** |

Never edit or reorder 0001–0003. New schema work must be additive and sequenced after 0004.

## Migration execution safeguards
- `npm run build` does not apply migrations.
- Explicit runner: `npm run db:migrate`.
- With `DATABASE_URL` configured, runner requires per-command `MIGRATIONS_APPROVED=true`.
- Runner records applied filenames in `_migrations` and applies each migration transactionally.
- This acknowledgement is not proof of target identity, backup readiness or approval.

## Latest verification
- CI run ID `52778365833` for branch commit `491ee8616a7357be9aa3f76c8b1f7557af8432ba` passed dependency install, tests, typecheck, build and PGlite asset check.
- The migration integration test applies 0001–0004 to an isolated in-memory PGlite instance and verifies legacy learner rows remain and Current Affairs stays locked.
- This is not a provider-backed rehearsal and does not establish production migration history.

## Read-only Vercel and Prisma metadata review
- Vercel project `issb-master-academy` has a sensitive `DATABASE_URL` scoped to Production. Its latest comment now describes a direct connection to the ISSB Master Prisma Postgres production database. The earlier preview-only comment mismatch is no longer present. The value remains undecrypted; no host, database name or exact connection-string ID was exposed.
- Read-only Prisma inventory found a project named **ISSB Master** (`proj_gcmntx41p6i5ro3krg7v4xpa`) with a ready database named **ISSB Master** (`db_jshs6to5mw0h22lvwx6puk0k`) in Singapore. It has a single `main` branch marked production. A connection-string label `vercel-issb-production-final` exists, but metadata does not prove that it is the exact value currently stored in Vercel `DATABASE_URL`. Treat this as a strong candidate, not a confirmed mapping.
- The database has no listed automated backups. Its Prisma plan reports point-in-time recovery available with a 12-hour window. No restore was initiated or tested.
- `_migrations` was not queried. No production schema or learner rows were read.
- Sensitive Vercel variables were listed with decryption disabled. `BETTER_AUTH_SECRET`, `ISSB_OWNER_USER_IDS`, and `CRON_SECRET` exist as Production variables; values were not retrieved.
- `CURRENT_AFFAIRS_SYNC_ENABLED`, `XAI_API_KEY`, and `VITE_AUTH_ENABLED` were not present in the visible project environment inventory. Current Affairs remains default-disabled; offline search is not generative AI.

## Required before production 0004
1. Confirm the exact mapping between Vercel `DATABASE_URL` and the Prisma production database without exposing or copying credentials.
2. Obtain owner-approved, read-only evidence of `_migrations` history; confirm whether 0001–0003 are already applied.
3. Verify the available PITR recovery window and document a restore plan. No automated backup was listed.
4. Rehearse full ordered chain and 0004 on a disposable provider-backed database, not the live database.
5. Exercise archive queries, URL upserts, disabled feature gating, retries and concurrent sync leases.
6. Obtain explicit owner approval for target and change window.
7. Apply only the next pending migration; verify schema/history and owner flag.
8. Keep Current Affairs sync disabled until owner activation and smoke checks pass.

**No production or learner database was modified or queried in this review.**
