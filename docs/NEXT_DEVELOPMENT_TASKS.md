# Next Development Tasks — Strict Priority

> **Execution schedule:** follow [ISSB_7_DAY_DELIVERY_PLAN.md](./ISSB_7_DAY_DELIVERY_PLAN.md): 30 grouped build work packages over Days 1–3, then 20 functional/security/device/release verification packages over Days 4–7. Batch related work; do not repeat completed items. Production and provider-dependent gates remain approval- and access-controlled.


## P0 — Migration 0004 and release safety
- [x] Audit migrations 0001–0004 without editing protected files.
- [x] Add isolated PGlite test for 0004 safe default and idempotence.
- [x] Add full ordered 0001–0004 PGlite chain test with sample learner data preservation.
- [x] CI run `52778365833` passed all checks for feature commit `491ee86`.
- [x] Read-only query of candidate Production `_migrations`: 0001–0003 applied; 0004 pending.
- [x] Read-only PITR inventory: 12-hour recovery window available; no automated backups listed.
- [x] Add sync lease concurrency, stale-worker data-write fencing and retry-state tests; CI runs `52781394137`, `52793106740` and `52821809608` PASS.
- [x] Provider-backed disposable rehearsal: cloned candidate Production schema without application rows, applied migration 0004 twice, verified expected tables/indexes and Current Affairs disabled flag, then deleted the task database.
- [x] Read-only Production role/RLS inventory: `prisma_application` is not superuser/BYPASSRLS, but is member of `pg_read_all_data` and `pg_write_all_data`; RLS disabled on all 20 public tables.
- [x] Document PITR restore procedure in `docs/DATABASE_RECOVERY_RUNBOOK.md`.
- [x] Review Production auth configuration metadata: auth secret and canonical URL present; no `VITE_AUTH_ENABLED` override; source defaults auth on.
- [x] Review current Production deployment and recent runtime errors: READY main deployment; no runtime error groups in last 24 hours.
- [x] Harden Current Affairs POST route to authenticate before revealing feature-disabled status; CI run `52822978706` PASS.
- [x] Add static CI regression tests proving GET only starts cron sync with a matching bearer and POST authenticates before disclosing the feature flag; CI run `52845687185` PASS.
- [ ] Confirm exact mapping between Vercel Production `DATABASE_URL` and Prisma connection without decrypting credentials.
- [ ] Exercise the recovery procedure on a non-production dataset without real learner data; no restore has been attempted.
- [x] Record source-verified transaction-context architecture decision and staged acceptance gates in `docs/DB_TRANSACTION_CONTEXT_ADR.md` (design only; no Production changes).
- [x] Static inventory of centralized learner/admin server functions and their data domains in `docs/LEARNER-DATA-ACCESS-INVENTORY.md`.
- [x] Add CI source audit that enumerates every exported centralized API server function and requires explicit access classification, verified-session middleware, and admin/owner authorization before SQL; CI run `52844077917` PASS. Repository-wide discovery outside this API remains open.
- [x] Implement PostgreSQL transaction-bound SQL helper using one checked-out `PoolClient` and PGlite transaction support; tests cover identity setup, same-client queries, rollback/release and PGlite identity reset/concurrency.
- [x] Add repository-wide source CI inventory for executable TanStack server-function declarations, direct `getSql`/`withUserTransaction` calls, PGlite access and `pg.Pool` construction; verifies the only additional server function is the boolean-only connector-readiness endpoint and SQL access remains confined to reviewed modules. CI run `52854580273` PASS (tests, typecheck, build and PGlite assets).
- [x] Extend the source audit to generic transaction callsites and enforce that Current Affairs sync is only invoked from its cron-gated route; CI run `52856492848` PASS.
- [x] Expand the repository-wide source inventory to detect database-driver/query-builder imports (`pg`, Kysely, PGlite, Prisma, Drizzle, PostgreSQL and SQLite adapters), unreviewed direct client constructors and raw PostgreSQL client query calls; CI run `52940400262` PASS.
- [x] Add an exact 16-table query-to-table regression inventory for the reviewed centralized API and Current Affairs SQL modules; document each table's access path and intended role/RLS treatment. CI run `52942160425` PASS (tests, typecheck, build and PGlite assets).
- [ ] Extend the inventory to generated/runtime code and data-access mechanisms not visible through the current TypeScript/TSX source-pattern scan.
- [~] Add optional server-only database pool routing for admin/owner (`ISSB_ADMIN_DATABASE_URL`) and Current Affairs cron (`ISSB_CRON_DATABASE_URL`), with same-host/port/database validation, safe fallback and unit/static regression tests. CI run `52942767036` PASS. Better Auth retains its dedicated URL seam; learner and migration runner retain their controlled `DATABASE_URL` paths. Dedicated roles/URLs are not provisioned or configured, so effective role isolation and provider-backed execution remain open.
- [x] Add PGlite tests proving transaction-local identity resets after commit and concurrent synthetic learners retain separate contexts; CI run `52839959918` PASS.
- [x] Implement opt-in provider PostgreSQL test harness for pool-size-one connection reuse/reset, rollback, RLS filtering, concurrent synthetic users, and actual `scripts/migrate.mjs` ordered application/idempotent rerun in a second isolated schema; CI run `52846327432` passes, with provider execution explicitly skipped when no isolated DB URL is configured.
- [x] Manual provider-backed forced-RLS smoke test on disposable schema-only clone as non-superuser/non-BYPASSRLS `prisma_application`: two synthetic learners, own-row read/update, rejected cross-account insert, filtered cross-account update/delete and transaction-local identity reset. Temporary DB deleted and inventory verified. This is not the application provider harness or pool-reuse test.
- [ ] Execute the actual application provider harness against a disposable PostgreSQL URL to test its pool-size-one reuse, concurrency and migration-runner path; no test URL is available to the CI runner, and Production must not be used.
- [x] Migrate 20 centralized learner handlers across profile, practice, activity, PIQ, plans, course progress, feedback and coach quota to transaction-bound SQL; retain explicit ownership predicates.
- [~] Repository-wide TypeScript/TSX source audit covers server-function declarations, known DB entry points, driver/query-builder imports and direct client constructors; CI run `52940196069` PASS. Generated/runtime mechanisms and exhaustive query-to-table privileges remain open.
- [x] Add optional `BETTER_AUTH_DATABASE_URL` resolution for Better Auth with safe fallback to the existing application URL; fail closed if the dedicated URL is configured without `DATABASE_URL`. Add unit and repository-source regression tests. Dedicated URL configuration does not provision roles or change Production.
- [x] Add identity-free atomic transaction helpers for PostgreSQL/PGlite and migrate six admin/owner mutations so the business change and audit insert commit or roll back together; PGlite and mocked-Pool rollback tests plus CI run `52855352955` PASS. This is atomicity only, not an admin authorization/RLS boundary.
- [x] Lock target learner rows in admin suspension/course actions; reject course restoration for suspended learners; verify enrollment/feedback rows exist before writing audit entries. Enforce verified-session middleware on username availability without a public exception. CI run `52856953418` PASS.
- [x] Parse the admin target-row locking SELECTs and UPDATE RETURNING statements against a disposable provider schema-only database; no rows were changed, the temporary database was deleted and inventory verified.
- [!] Separate auth, learner, admin/owner, cron and migration database responsibilities; test every role against a synthetic database. The connected provider workflow rejected a disposable `GRANT` with `restricted superuser cannot grant or revoke privileges`, and no role-management action is available here. `docs/DB_ROLE_PROVISIONING_RUNBOOK.md` now records the provider-admin steps and evidence gates. Optional server-only admin/owner and cron pool-routing seams are now implemented and CI-verified, but no dedicated URLs or provider roles are provisioned; those paths still fall back to the shared application pool until configured. Do not switch Production URLs or provision live roles until provider-backed role tests and the complete query/privilege inventory pass. No role or grant changes were made.
- [ ] Review RLS policies/grants omitted from the task DB clone; the rehearsal does not validate permission behavior.
- [x] Provider-backed blank-public-schema SQL rehearsal of migrations 0001–0004 with a custom _migrations ledger and one synthetic legacy profile; verified four ledger rows, profile preservation/email backfill, 21 application tables, eight seeded courses, expected indexes and Current Affairs disabled. Reapplied 0004 successfully and deleted the temporary task database. See DATABASE_MIGRATION_STATUS.md.
- [x] Include actual scripts/migrate.mjs execution plus an idempotent second run in the opt-in provider harness; CI run `52846327432` passes.
- [ ] Execute the expanded provider harness against a disposable PostgreSQL URL; no isolated test URL is currently configured, and Production must not be used.
- [x] Add `docs/DB_ROLE_PROVISIONING_RUNBOOK.md` documenting least-privilege responsibility boundaries, provider-admin provisioning steps, application prerequisites and required evidence; design/runbook only, no database changes.
- [ ] Explicit owner approval before production execution.
- [ ] Apply 0004 only after all preceding gates; keep Current Affairs disabled until owner activation.

## P1 — Existing ISSB quality and release gates
- [x] Fix Study Plan rollback so a failed task update cannot overwrite another concurrent task's optimistic state.
- [x] Add unit tests for independent rollback, new-item rollback and same-task replacement.
- [x] Confirm final CI and Preview status for UI commit `2a4ae18`: run `52780845412` PASS; Vercel Preview READY.
- [x] Scope browser-local Mistake Notebook and Spaced Revision component instances to the authenticated user ID so switching accounts remounts both tools with fresh state and cannot briefly display the previous account's local notes. PR CI `52983101118` passed tests, typecheck, production build and PGlite asset verification.
- [~] Continue Practice Centre, course, PIQ, account and dashboard error/loading-state QA. PIQ fields now remain blank/disabled until the exact active account payload loads; account-specific async completions are fenced across Progress, Courses/catalog and lesson progress, Study Plan/check-ins, Feedback and Account. Push CI run `53039634349` passed tests, typecheck, production build and PGlite asset verification for code commit `f23bae1bfb4a3acfede908cfabc36732188c7607`; authenticated browser/device QA remains open.
- [x] Harden Courses catalog loading: distinguish empty catalog from failed loading, add retry, cancel stale requests, isolate enrollment errors and prevent duplicate concurrent enrollment actions; add success/empty/error regression tests. Push CI `52978654701` passed tests, typecheck, production build and PGlite asset verification.
- [x] Sanitize Courses catalog and enrollment failures so raw database/server exception details are never rendered to learners; preserve the known owner-assignment message and use safe retry copy for all unexpected failures. Regression tests include a simulated private database endpoint. PR CI `52981732305` passed tests, typecheck, production build and PGlite asset verification.
- [x] Protect PIQ edits from silently overwriting saved notes when initial load fails; add retry, disable editing/saving until load succeeds, and safely parse string-only saved fields. Regression tests and push CI 52977886346 / PR CI 52977894550 passed all four verification steps.
- [x] Make the Progress Dashboard resilient to partial data-source failures: independently load practice, activity, PIQ, study plan and course sections; retain successful sections, show a retry action, and cover all-success/partial-failure/multiple-failure cases. Push CI `52977428012` and PR CI `52977433507` passed all four verification steps.
- [~] Independently verify Science/ICT references and improve source specificity: NASA sound-in-vacuum, CISA phishing, and Microsoft Excel/PowerPoint references now point to directly relevant official material; targeted source-mapping tests pass in CI `52846327432`. Full item-by-item audit of every ISSB lesson/question remains open.
- [x] Add subject question counts and direct focused-topic shortcuts to Practice Centre; regression tests and CI runs `52973522640` / `52973529332` passed. This is topic navigation, not performance analytics.
- [x] Add topic-level performance analytics and bounded incorrect-question retry. Focused-topic attempt details are aggregated by subject/topic; the latest recorded result per question controls retry eligibility; retry IDs are validated, subject-scoped and capped at 20. Added tests for averages, malformed details, out-of-order attempt history and subject-safe question lookup. CI run `52981234759` passed tests, typecheck, production build and PGlite asset verification.
- [x] Audit all 11 non-verbal visual-question renderer mappings against their stems and answer keys; correct the shape-sequence stem that prematurely disclosed the missing hexagon and add a regression test. CI run `52982808646` passed all four verification steps. Browser/device rendering QA remains open while current Vercel Preview builds are rate-limited.
- [x] Expand original English and quantitative aptitude banks by 25 English, 25 Maths, 15 verbal, 15 science and 15 ICT questions (95 total); increase MCQ bank baseline from 469 to 564 and update structure/coverage tests.
- [x] Create current-branch Vercel Preview deployments for commit `841dd716b6a01d6bf85eb0c2618a33e8a369e6da`; both Academy and Free deployments reached `READY`. Read-only browser QA then confirmed Preview SSO protection redirects unauthenticated visitors to Vercel Login. A one-hour shareable bypass was tested with the documented cookie parameter and still redirected to SSO; the temporary bypass was revoked. Build readiness is verified, but public/learner access is not.
- [ ] Provide a safe, dedicated QA access path for authenticated browser testing without weakening existing Preview or Production protection.
- [ ] Complete authenticated desktop and Android viewport QA.

## P2 — Identity/security
- [x] Protect username-availability checks with verified session middleware; map the case-insensitive unique-index race to a safe validation message and cover it with PGlite tests.
- [ ] Complete authenticated live sign-in, logout, session refresh and recovery QA.
- [ ] Design phone collection, normalisation, verification and uniqueness without breaking legacy nullable rows.
- [~] Add data deletion/export controls and PIQ retention/privacy alignment. A versioned JSON export now includes the profile, bounded recent practice/activity/feedback, PIQ, plan/check-ins, visible/enrolled courses and lesson progress, plus this browser's mistake/revision/biodata records. The export documents limits and missing sections; model tests are registered. PIQ clear replaces the saved payload with an empty object, not a row deletion. Local clear controls exist for the three browser-only tools. Account-wide deletion remains blocked pending full FK/auth cascade and retention inventory; see `docs/LEARNER_DATA_EXPORT_AND_RETENTION.md`. Push CI run `53039634349` passed tests, typecheck, production build and PGlite asset verification for code commit `f23bae1bfb4a3acfede908cfabc36732188c7607`.
- [ ] Implement RLS only after request-scoped transaction context and cross-account tests prove compatibility.

## P3 — Product expansion after Phase 1
- [x] Create official-source-backed CSS track roadmap and subject/version governance plan.
- [ ] Brand transition and accessible design system.
- [ ] Complete ISSB modules and biodata workspace.
- [ ] Full course CMS and entitlements.
- [ ] CSS learner-track implementation only after ISSB release gate.
- [ ] Other exams, knowledge library, PDF/media, alerts/tracker and grounded AI.

Do not start P2/P3 implementation while P0 migration safety is blocked unless it directly reduces a P0 risk.
