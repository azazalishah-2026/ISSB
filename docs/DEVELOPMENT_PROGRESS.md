# Development Progress — ISSB Master Academy

**Branch:** `issb/dual-track-redesign`  
**Last updated:** 2026-12-31

## Verified work in this cycle
- Migrated 20 centralized learner-facing server functions to `withLearnerSql(context.userId, ...)`: profile reads/updates, attempts, activity records, PIQ, study plans/check-ins, course enrolment/progress, feedback, feature-state reads and AI Coach quota reservation.
- Added an automated CI source audit that enumerates all exported server functions in the centralized ISSB API, requires explicit learner/global-read/admin/owner classification and verified-session middleware, and verifies admin/owner guards precede SQL. CI run `52844077917` passed all tests, TypeScript typecheck, production build and PGlite asset verification.
- Extended the repository-wide TypeScript/TSX source inventory to cover `withDatabaseTransaction` and enforce that Current Affairs sync can only be invoked from its cron-gated route. Latest full CI run `52856492848` passed tests, typecheck, production build and PGlite asset verification.
- Added a repository-wide TypeScript/TSX source inventory for executable TanStack server-function declarations, direct `getSql`/`withUserTransaction` calls, PGlite access and node-postgres Pool construction. It explicitly classifies the separate boolean-only connector-readiness server function and confines direct SQL/pool construction to reviewed server modules. CI run `52854580273` passed tests, typecheck, production build and PGlite asset verification. This is a source-pattern audit, not a proof against every possible runtime/generated data-access mechanism.
- Added optional server-only `BETTER_AUTH_DATABASE_URL` support. Better Auth prefers the dedicated URL and falls back to `DATABASE_URL`; a dedicated URL without `DATABASE_URL` fails closed to prevent auth and learner data splitting across databases. Unit tests cover precedence, whitespace and fallback.
- Added identity-free atomic transaction support for PostgreSQL and PGlite, then moved six admin/owner mutations so each business update and its `admin_audit_log` insert share one transaction. PGlite and mocked-Pool tests verify rollback on failure; CI run `52855352955` passed tests, typecheck, production build and PGlite asset verification. This improves atomicity only; admin/owner least-privilege roles and RLS policies remain unimplemented.
- Tightened admin concurrency and audit correctness: target learner rows are locked before suspension/course actions; enrollment restoration is blocked for suspended accounts; missing enrollment/feedback targets now fail instead of producing misleading audit entries. Regression tests cover locking, return checks and atomic audit pairing; CI run `52856953418` passed tests, typecheck, production build and PGlite asset verification.
- Removed the stale test exemption that described username availability as public. The endpoint must now satisfy the same verified-session middleware assertion as every other ISSB server function; the availability response remains a constrained boolean. CI run `52856953418` PASS.
- Added static route-order regression tests for Current Affairs cron GET/POST handlers; CI run `52845687185` passed tests, typecheck, production build and PGlite asset checks.
- Each migrated handler now keeps its account/feature check and protected SQL in one identity-bound transaction. Existing explicit `user_id = context.userId` predicates remain as defence in depth.
- Added transaction support for both node-postgres (one checked-out `PoolClient`) and PGlite (one PGlite transaction object). The verified identity is transaction-local; there is no pool-level fallback inside protected handlers.
- Added PGlite tests for identity reset after commit and concurrent synthetic learner contexts. Static invariant tests require the 20 migrated handlers to use auth middleware and transaction-bound SQL without falling back to `getSql()`.
- Secured the username-availability endpoint with verified auth middleware and added exact PostgreSQL `23505`/`profiles_username_lower_uidx` conflict mapping in profile saves. Added unit tests and a PGlite concurrent case-insensitive username uniqueness test.
- CI run `52839959918` passed tests, TypeScript typecheck, production build and PGlite asset checks for learner transaction/reset tests. Latest run `52841958446` also passed the full suite, TypeScript typecheck, production build and PGlite asset check, including source-backed Science/ICT answer checks and concurrent username uniqueness.
- Earlier code migration CI runs `52839651424`, `52839723123` and static invariant correction run `52839771058` also passed.
- Added 25 original English grammar/vocabulary MCQs, 25 quantitative aptitude MCQs, 15 verbal-reasoning MCQs, 15 science MCQs and 15 ICT MCQs. The MCQ bank baseline increases from 469 to **564 questions** (+95, approximately 20.3% bank growth). All five expanded banks have unique stable IDs; the new science/ICT items carry reference links and curated answer-key tests.
- The 564-item bank passed CI: answer-key/source checks, duplicate-stem/ID checks, test suite, TypeScript typecheck, production build and PGlite asset check (latest full run `52841958446`).
- Improved source specificity for Science/ICT items (NASA electromagnetic-wave reference for sound in vacuum; CISA phishing tip sheet; direct Microsoft formula, cell-reference and PowerPoint guidance) and added regression assertions. Representative authoritative source checks and the complete CI suite passed in run `52846327432`; full independent audit remains open.
- Latest READY branch Preview is commit `7fd1a2a` at `https://issb-master-academy-mmy0b0jao-azazalishah168-5300.vercel.app`; it predates the current database/security changes. A new Preview request returned Vercel 402 `api-deployments-free-per-day` with a 24-hour retry. No mapped Vercel CLI or local project checkout is available for the documented CLI fallback. No new Preview or Production deployment was made.

## Security status — remaining gates
- The first-wave 20 learner functions now use transaction-scoped identity. This is **not the same as enabled RLS**.
- Production RLS remains disabled on all 20 public tables. No RLS policies, grants, DB roles, schemas, migrations, Production flags or learner records were changed.
- Added `src/lib/db-transaction.provider.test.ts`, an opt-in disposable-PostgreSQL harness for forced-RLS isolation, pool-size-one connection reuse and identity reset, rollback, concurrent synthetic users, and actual ordered execution/idempotent rerun of `scripts/migrate.mjs` in a separate schema. CI run `52846327432` passed tests, typecheck, build and PGlite asset verification; provider execution was intentionally skipped because no isolated `ISSB_TEST_DATABASE_URL` was supplied.
- Completed a provider-backed blank-public-schema SQL rehearsal of migrations 0001–0004 using a schema-only clone and one synthetic legacy profile. Verified the four-entry custom ledger, profile preservation/email backfill, 21 application tables, eight courses, expected indexes, Current Affairs disabled, and successful 0004 rerun; deleted the temporary database. The repository migration runner itself was not invoked against this provider.
- Performed a manual provider-backed forced-RLS smoke test on a disposable schema-only clone as non-superuser/non-BYPASSRLS `prisma_application`, using two synthetic learner profiles. Verified own-row reads/writes, blocked cross-account INSERT, filtered cross-account UPDATE/DELETE, and transaction-local identity reset after commit. Deleted the task database and verified inventory. This does not execute the app's provider harness or test pool reuse/concurrency.
- Provider-backed PostgreSQL harness is implemented and CI-verified, but its live execution remains pending an isolated database URL; PGlite tests also exercise case-insensitive concurrent username uniqueness. Neither replaces an actual provider-backed run.
- `getMe`, public username availability, Better Auth routes/pool, admin/owner cross-account operations and the separate Current Affairs cron route remain separately classified. Admin/owner DB roles and grants still need a dedicated design/test cycle.
- Production migration 0004 remains pending; Current Affairs remains disabled by default.
- Authenticated desktop/mobile QA remains unverified due Preview access constraints. No signed APK is available.

## Track progress (planning estimates, not test scores)
- ISSB: approximately **33%** of the full requested Academy scope.
- CSS: approximately **5%** (architecture and official-source-backed roadmap only); learner-facing CSS implementation remains locked until ISSB release gates pass.
- The increase from 32% to 33% reflects repository-wide source access auditing, atomic admin/owner audit writes, a dedicated Better Auth DB URL configuration seam, and a disposable provider-backed forced-RLS smoke test. It is a planning estimate, not a release-readiness score.
- The MCQ bank grew by approximately 20.3%; this narrower metric must not be confused with total project completion.

## Next priorities
1. [x] Complete current 564-item bank tests, TypeScript typecheck, production build and PGlite asset verification on the latest content commits; latest CI run `52841958446` PASS. Full independent factual audit remains open.
2. Automate repository-wide discovery of SQL/server-function access paths beyond the central ISSB API.
3. Add provider-backed PostgreSQL tests using synthetic learners and a constrained pool, then migrate any remaining learner SQL paths.
4. Design separate auth, learner, admin and owner database roles; only then write per-table RLS policies.
5. Complete authenticated desktop/Android QA and ISSB curriculum/source audit.
6. Resolve the exact Production database connection mapping and perform a non-Production recovery rehearsal before any Production migration.
