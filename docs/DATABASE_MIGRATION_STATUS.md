# Database Migration Status

**Last checked:** 2026-12-30  
**Branch:** `issb/dual-track-redesign`

## Ordered migration inventory
| Migration | Purpose | Repository status | Live database status |
|---|---|---|---|
| 0001_auth.sql | Better Auth identity/session tables | Present; protected | Not independently queried in this audit |
| 0002_issb.sql | Profiles, attempts, physical logs, PIQ and usage | Present; protected | Not independently queried in this audit |
| 0003_academy_accounts_courses.sql | Account/course/admin/feature-control schema | Present; protected | Not independently queried in this audit |
| 0004_current_affairs.sql | Current Affairs articles and sync ledger | Present; additive, default-disabled | **Not confirmed applied to Production; prior setup audit explicitly says not applied** |

Never edit or reorder 0001–0003. New schema work must be additive and sequenced after 0004.

## Migration execution safeguards
- `npm run build` does not apply migrations.
- Explicit runner: `npm run db:migrate`.
- With `DATABASE_URL` configured, runner requires per-command `MIGRATIONS_APPROVED=true`.
- Runner records applied filenames in `_migrations` and applies each migration transactionally.
- This acknowledgement is not proof of target identity, backup readiness or approval.

## Latest verification
CI run #607 / `52766608027` passed `npm test`, typecheck, build and PGlite runtime-asset checks. The migration integration test applies 0001–0004 to an isolated in-memory PGlite instance and verifies legacy learner rows remain and Current Affairs stays locked. This is not a provider-backed rehearsal and does not establish production migration history.

## Read-only Vercel environment metadata review
- Project environment inventory was queried with decryption disabled. A sensitive `DATABASE_URL` variable is scoped to **Production**; its Vercel comment describes it as a dedicated ISSB preview connection. This scope/comment mismatch is a critical target-identification blocker. The connection value was not read, so the database host, provider project and branch remain unknown.
- `BETTER_AUTH_URL` is scoped to Production and points to the canonical production origin. `BETTER_AUTH_SECRET`, `ISSB_OWNER_USER_IDS` and `CRON_SECRET` entries are present as sensitive Production variables; values were not decrypted or exposed.
- `CURRENT_AFFAIRS_SYNC_ENABLED` and `XAI_API_KEY` were not present in the visible project environment inventory; Current Affairs sync therefore remains off by default and AI Coach is not configured through this project inventory.
- `VITE_AUTH_ENABLED` was not present in the visible inventory; source defaults Better Auth on unless explicitly set to false.

## Required before production 0004
1. Identify exact Vercel project and PostgreSQL provider/branch using read-only configuration inspection; do not reveal credentials.
2. Query `_migrations` read-only and capture applied names.
3. Take provider backup/snapshot and verify restore procedure.
4. Rehearse full ordered chain and 0004 on a disposable provider-backed database.
5. Exercise archive queries, URL upserts, disabled feature gating, retries and concurrent sync leases.
6. Obtain explicit owner approval for target and change window.
7. Apply only the next pending migration; verify schema/history and owner flag.
8. Keep `CURRENT_AFFAIRS_SYNC_ENABLED` false until owner activation and smoke checks pass.

**No production or learner database was modified during this audit.**
