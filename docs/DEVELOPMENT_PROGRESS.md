# Development Progress — ISSB Master Academy

**Branch:** `issb/dual-track-redesign`  
**Last updated:** 2026-12-31

## Verified work added in this development cycle
- Added a source-reviewed inventory of the centralized ISSB server functions and their data domains at `docs/LEARNER-DATA-ACCESS-INVENTORY.md`.
- Classified learner-owned reads/writes separately from global feature controls, admin/owner cross-account operations, Better Auth's separate database pool and the Current Affairs cron API.
- Recorded key gaps: the transaction helper is not yet used by learner call sites; admin/owner database role separation is not implemented; username availability has an application-level race unless backed by a database uniqueness constraint; coach quota reservation and external provider call need separate failure semantics.
- Updated `docs/NEXT_DEVELOPMENT_TASKS.md` with completed static inventory and explicit remaining provider-backed, transaction-migration, role and RLS gates.
- Previous code commit `32636c2` remains CI-verified by run `52828505323`: tests, TypeScript typecheck, production build and PGlite asset check passed.
- Vercel Preview for the latest code remains blocked by account build/deployment rate limits. No new Preview and no Production deployment were made in this cycle.

## Security status — do not overstate
- `withUserTransaction()` exists and has unit tests, but no learner server function currently uses it.
- The inventory is complete for the centralized `src/lib/issb/api.ts` file; repository-wide server-function discovery is not yet automated.
- Production RLS remains disabled on all 20 public tables. No RLS policy, grant, role, schema, migration or learner data was changed.
- Provider-backed concurrent-user/connection-reuse isolation tests are pending.
- Production migration 0004 remains pending and Current Affairs stays disabled by default.
- Authenticated browser and Android QA remain unverified due Preview access constraints.

## Track progress (scope estimates)
- ISSB: approximately **31%** of the full requested Academy scope.
- CSS: approximately **5%** (architecture and official-source-backed roadmap only); learner-facing CSS implementation remains locked until ISSB release gates pass.
- The new inventory improves auditability and makes the security work sequence explicit; it does not justify a percentage-point increase by itself. These estimates are planning estimates, not test-pass rates or release-readiness scores.

## Next priorities
1. Automate repository-wide discovery of all server functions and SQL access paths.
2. Migrate a small, low-risk learner data flow to `withUserTransaction` and add provider-backed tests with synthetic users and pool size 1.
3. Separate auth, learner, admin and owner DB identities before designing table-specific RLS.
4. Complete authenticated desktop/Android QA and content/source audit.
5. Resolve the exact Production database connection mapping and perform a non-Production recovery rehearsal before any Production migration.
