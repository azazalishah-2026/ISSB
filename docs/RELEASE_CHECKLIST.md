# Release Checklist

## Build and CI
- [x] GitHub Actions run `52793034785`: source-code tests passed.
- [x] GitHub Actions run `52793034785`: TypeScript typecheck passed.
- [x] GitHub Actions run `52793034785`: production build passed.
- [x] GitHub Actions run `52793034785`: PGlite runtime assets passed.
- [x] GitHub Actions run `52793106740`: stale-worker data-write integration tests, typecheck, build and PGlite asset check passed.
- [x] GitHub Actions run `52846327432`: source-mapping regressions, provider-harness compilation, tests, typecheck, production build and PGlite asset check passed. Provider DB tests are opt-in and skipped without an isolated DB URL.
- [x] CI run `52844077917` for centralized server access audit code: tests, TypeScript typecheck, production build and PGlite asset check all passed.
- [x] CI run `52854580273` for repository-wide server-function/database entry-point inventory: tests, TypeScript typecheck, production build and PGlite asset check all passed.
- [x] CI run `52856492848` for generic transaction and cron sync source-audit extensions: tests, TypeScript typecheck, production build and PGlite asset check all passed.
- [x] CI run `52856953418` for admin target locking, audit-on-success checks and authenticated username-availability invariant: tests, typecheck, build and PGlite asset check all passed.
- [x] Disposable provider SQL syntax check for admin target locks and UPDATE RETURNING; task database contained no learner rows, was deleted after verification.

## Database
- [x] Protected migration files 0001–0003 left unchanged.
- [x] Migration 0004 isolated PGlite test passed.
- [x] Full ordered 0001–0004 in-memory chain test passed.
- [x] Candidate Production `_migrations` history read-only verification: 0001–0003 applied; 0004 pending.
- [x] Provider-backed disposable schema rehearsal: migration 0004 applied twice to a schema-only clone; tables, indexes and disabled feature flag verified; temporary database deleted.
- [ ] Exact Vercel Production `DATABASE_URL` to Prisma connection mapping proven without exposing credentials.
- [x] PITR recovery procedure documented in `docs/DATABASE_RECOVERY_RUNBOOK.md`.
- [ ] Recovery rehearsal on a non-production dataset without real learner data.
- [x] Add optional provider-backed transaction/RLS isolation harness, including actual migration-runner invocation and idempotent rerun; CI run `52846327432` passes the suite, with provider execution explicitly skipped unless an isolated test URL is configured.
- [x] Manual provider-backed forced-RLS smoke test on disposable schema-only clone using non-superuser/non-BYPASSRLS role and two synthetic learners; verified own-row access, cross-account denial/filtering and identity reset. Temporary database deleted.
- [ ] Execute the application provider harness on disposable DB to validate pool-size-one reuse, concurrent requests and migration-runner path; manual SQL smoke test does not replace it.
- [x] Provider-backed blank-public-schema SQL rehearsal of 0001–0004 with custom ledger and one synthetic learner; verified preservation/email backfill, expected schema/indexes, disabled Current Affairs flag and 0004 idempotence; temporary DB deleted. The actual npm run db:migrate runner was not invoked against the provider.
- [ ] Explicit approval and controlled production migration.
- [ ] Owner feature activation and archive/sync smoke test.

## Security and identity
- [x] Source-level private server-function middleware guard in CI.
- [x] Six admin/owner business mutations and their audit rows now share an atomic transaction; mocked-Pool and PGlite rollback tests passed in CI run `52855352955`.
- [x] Dedicated Better Auth DB URL precedence/fallback and fail-closed split-database configuration tests passed in CI run `52855352955`.
- [x] Main learner-data functions reviewed for verified-user scoping.
- [x] Current Affairs stale-worker article and AI-summary write fencing covered by integration tests.
- [x] Current Affairs cron GET/POST authorization-order static regression tests; CI run `52845687185` PASS.
- [ ] Production auth mode and database role verified.
- [ ] RLS/database grants review and cross-account isolation tests.
- [ ] Phone verification and account lifecycle work.
- [~] PIQ Clear saved notes and versioned learner JSON export implemented and CI-verified. Account-wide deletion remains blocked pending complete foreign-key/auth cascade, retention and disposable-provider rehearsal.

## Learner experience
- [ ] Authenticated desktop browser walkthrough.
- [ ] Android viewport and touch interaction QA.
- [ ] Registration, login, logout, recovery and session expiry.
- [ ] Course join, lesson progress, attempts, revision and plan save/retry.
- [ ] Practice, PIQ, interview/communication and current-affairs user journeys.
- [ ] Accessibility, reduced motion, keyboard and low-bandwidth checks.

## Deployment
- [ ] Preview deployment for final release candidate is READY. Latest branch Preview is READY at commit `7fd1a2a` (`https://issb-master-academy-mmy0b0jao-azazalishah168-5300.vercel.app`) but predates current DB/security commits. A new deployment request returned Vercel 402 `api-deployments-free-per-day` with `retryAfter=86400`; CLI fallback could not be used because no local project checkout or Vercel CLI is available.
- [x] SSO protection remains enabled for previews.
- [ ] Production deployment reviewed and explicitly approved.
- [ ] Rollback and post-deploy monitoring documented.
- [ ] No production release claim until every applicable gate above is evidenced.

## Distribution
- [ ] PWA install experience verified on Android.
- [ ] Signed APK generated and verified only if separately authorised and configured.
