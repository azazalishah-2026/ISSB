# Development Progress

**Last reviewed:** 2026-12-31  
**Branch:** `issb/dual-track-redesign`  
**Latest verified code:** PostgreSQL transaction-scoped learner identity helper, commit `32636c20a840079978d014abd6fd1467b6a84021` (CI run `52828505323` PASS).

## Last verified
- New PostgreSQL-only `withUserTransaction(verifiedUserId, work)` API uses one checked-out PoolClient, transaction-local `set_config('app.user_id', $1, true)`, and the same client for all callback queries. PGLite path fails closed; no learner call sites have been migrated yet.
- New unit tests cover same-client execution, parameterized tagged/query forms, rollback, identity-setting failure, missing/blank identity, BEGIN failure and client release. CI run `52828505323` passed `npm test`, TypeScript typecheck, production build and PGlite asset check.
- Vercel Preview status checks for code commit `32636c2` failed due account build-rate-limit (`upgradeToPro=build-rate-limit`); no new Preview was deployed and no Production deployment was attempted.
- GitHub Actions run `52793034785` passed tests, TypeScript typecheck, production build and PGlite asset check for lease-fenced article and AI-summary writes.
- GitHub Actions run `52793106740` passed stale-worker article/summary write-fencing tests, typecheck, production build and PGlite asset check.
- GitHub Actions run `52821809608` passed sync retry-state tests, typecheck, production build and PGlite asset check.
- Current Affairs route-security helper/tests and POST auth-before-feature-gate change passed CI run `52822978706` (tests, typecheck, build, PGlite asset check); helper/test commits `3ba07af` and `dd604e5` also passed runs `52822900581` and `52822907671`.
- The latest branch Preview still points to READY commit `06b48d8`; it does not include the newer route-security commit `1f4876d`. A manual Preview deployment attempt was blocked by Vercel's `api-deployments-free-per-day` limit (100/day; retry after 24 hours). No Production deployment was attempted.
- Documentation CI runs `52821580026`, `52821628903`, `52821636913`, `52821654036`, `52822271113`, `52822277981`, `52822284585` and `52822291685` passed.
- Current Affairs sync locks and checks the active lease row before article upserts and AI-summary writes; a worker whose lease was replaced cannot persist those changes.
- Integration coverage verifies concurrent claim exclusivity, stale lease takeover, stale worker fencing, retry after failed/partial runs, blocking active duplicate runs and no automatic rerun after completion.
- Study Plan rollback fix passed CI run `52780845412`; Preview reached READY: https://issb-master-academy-jujolafqs-azazalishah168-5300.vercel.app (Preview only; SSO remains enabled).
- Candidate Production `public._migrations` ledger was read-only queried: 0001–0003 applied; 0004 pending. No learner data was selected.
- Provider-backed rehearsal: disposable schema-only Prisma Postgres clone, migration 0004 applied twice; 17 article columns, 8 sync columns, expected indexes and disabled feature flag verified. Temporary DB deleted and inventory confirms no task database remains.
- Rehearsal did not include application rows, custom `_migrations` ledger, RLS policies or grants; it is not a full chain/data-preservation/permissions test.
- Read-only Production role audit: effective role `prisma_application`, not superuser and not BYPASSRLS; member of `pg_read_all_data` and `pg_write_all_data`; SELECT/INSERT/UPDATE/DELETE privileges resolve true for all 20 public tables. RLS is disabled on all 20 tables; table owner is `prisma_migration`. No data rows were queried.
- Production auth configuration metadata: `DATABASE_URL`, `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` are present; `VITE_AUTH_ENABLED` is absent from the complete visible Production env inventory. Source defaults auth on. This is configuration evidence, not an authenticated live sign-in test.
- Latest Production deployment is READY on `main`, commit `dc196b56` (deployment `dpl_5SiRXNkyCjrdNiQ83eguzugKg9Ar`). Last 24 hours had no Vercel runtime error groups. Errors from older deployments were last seen on 2026-12-29.
- Recovery runbook created at `docs/DATABASE_RECOVERY_RUNBOOK.md`; no restore has been executed. No automated backups listed; PITR window is 12 hours.
- Exact Vercel `DATABASE_URL` credential-to-Prisma connection mapping remains unproven. Secret values were not retrieved.
- No Production schema, migration ledger, learner data, environment settings or feature flags were changed. Authenticated browser and Android QA are not claimed.

## Existing implementation
- ISSB dashboard, courses, lessons, practice, timed drills, verbal/non-verbal reasoning, English, maths, GK, science, ICT, WAT/TAT/SRT/SCT, interview and communication guides.
- Study plans, revision queue, mistake notebook, progress history, PIQ preparation notes, knowledge atlas, current-affairs archive/sync code and offline deterministic study search.
- Better Auth email/password, per-user server-function middleware, owner/admin allowlists, course enrolments, section controls, feedback and audit log.
- Current Affairs sync remains disabled by default until owner-controlled activation.

## In progress / blocked
- Migration 0004 production activation: BLOCKED pending exact Vercel-to-Prisma connection mapping, PITR recovery rehearsal, RLS/least-privilege design review, explicit owner approval and a controlled production change plan.
- Database hardening: RLS is currently disabled; app isolation depends on server-side user-scoped queries. The transaction-context foundation is implemented and unit-tested, but no learner call sites are migrated, no provider-backed connection-reuse/concurrency tests exist, and no per-table RLS policies are implemented. Do not enable RLS. Plan: `docs/RLS_HARDENING_PLAN.md` and `docs/DB_TRANSACTION_CONTEXT_ADR.md`.
- Authenticated end-to-end browser and Android QA: NOT VERIFIED due preview SSO restriction.
- Phone number required at registration: NOT IMPLEMENTED.
- Complete CMS for courses/media/PDFs/exam templates: NOT IMPLEMENTED.
- Production migration, feature-branch deployment and live learner-flow verification: NOT PERFORMED.

## Track progress (scope estimates)
- ISSB: approximately 31% of the full requested Academy scope.
- CSS: approximately 5% (architecture and official-source-backed roadmap only); learner-facing CSS implementation remains locked until ISSB release gates pass.
- The 1-point increase reflects the new transaction-context foundation and passing CI; it is not a test-pass or release-readiness score. Keep track percentages separate.

## Next exact tasks
1. [x] Finalise Study Plan rollback helper/UI CI and Preview verification.
2. [x] Add and pass Current Affairs lease concurrency, stale-worker fencing and retry-state tests (runs `52781394137`, `52793106740`, `52821809608` PASS).
3. [x] Rehearse migration 0004 twice on a disposable provider-backed clone of the 0003 schema; verify disabled flag and delete the rehearsal database.
4. [x] Read-only inspect Production application role attributes, memberships, table privileges and RLS flags.
5. [x] Review Production auth configuration metadata and recent runtime error groups.
6. [ ] Resolve exact Vercel Production database connection mapping without decrypting or exposing credentials.
7. [ ] Exercise PITR recovery on a non-production dataset without real learner data; implement and test RLS/least-privilege architecture.
8. [ ] Continue ISSB authenticated/mobile QA and question/source audit.
9. [ ] Maintain CSS versioned syllabus roadmap without starting learner-facing CSS implementation before the ISSB gate.
