# Development Progress — ISSB Master Academy

## Account-switch isolation for local learning tools — 2026-12-31
- Reviewed the local Mistake Notebook and Spaced Revision components on the Progress page. Both store user-specific records in browser localStorage, but their React component instances were not keyed by account ID.
- Added the authenticated `userId` as each component's React key. On account switch, React now remounts both tools with fresh state before loading that account's browser-local records, preventing stale notes or revision items from the prior account being briefly rendered.
- This is a UI-state isolation fix; it does not upload local notes, change storage formats, or modify server-side learner data.
- Code commit: `aa3587bd18b09050beb1ec40897a585861adb94a`. PR CI run `52983101118` passed tests, TypeScript typecheck, production build and PGlite asset verification.
- No Production changes. Overall Master Prompt completion remains 33%.

## Non-verbal visual item audit — 2026-12-31
- Reviewed all 11 visual-question renderer mappings in the non-verbal bank against the corresponding prompt, displayed diagram and answer key.
- Found one inconsistency: the shape-sequence prompt already named the hexagon even though the diagram asked the learner to identify the missing shape. Reworded the prompt to show triangle, square and pentagon followed by a missing figure; the keyed answer remains Hexagon.
- Added a regression test asserting that the stem describes the three shown shapes, explicitly identifies a missing shape, does not disclose "hexagon", and retains the correct answer.
- Code commits: `e991cf37cc02e99215bcdc9b79f3e2134c998c8a`, `1893d2da87d4eb8c60b5107c963aaf1c39211892`. CI push run `52982808646` passed tests, typecheck, production build and PGlite asset verification.
- Static content audit is complete for the 11 current visual items. Browser/device rendering QA is still open because Vercel Preview builds are rate-limited. No Production changes.
- Overall Master Prompt completion remains 33%; this is a targeted quality correction, not a broad milestone.

## Latest Courses security hardening — 2026-12-31
- The Courses catalog loader previously returned raw `Error.message` text to the learner-facing page. It now returns a fixed safe message for all catalog failures, while still distinguishing a failed load from a genuinely empty catalog.
- Enrollment errors now preserve only the explicit owner-assignment domain message. Unexpected server/database exceptions map to generic retry guidance; they are not exposed to the browser UI.
- Added regression tests including a simulated private database endpoint and non-Error failures.
- Code commit: `526d4e7d5942b6ca994ac9c26a8f8d58d1586765`. PR CI `52981732305` passed all four steps: tests, TypeScript typecheck, production build and PGlite asset verification.
- Vercel deployment remains blocked by the account daily build-rate limit. No Production changes were made; PR #8 remains open and draft.

## Latest implementation batch — 2026-12-31
- Added topic-level performance summaries to the Progress page. Focused-topic attempt records now show average score, attempt count and latest score.
- Added an incorrect-question retry path using the deterministic IDs already attached to original MCQs. A question remains in the retry set only when its latest saved outcome is incorrect or timed out; a later correct answer removes it.
- Retry selection is read-only and bounded to 20 IDs, validated against the selected subject's original question bank, and displays a safe empty-state message if a question is no longer available. Retry mode cannot be changed accidentally through the topic picker.
- Added regression coverage for topic averages, malformed history details, latest-result precedence with unordered attempts, subject isolation and bounded question lookup.
- Code head: `5a72a73ab1182c6480e1fc172d32400ac253ccfc`. CI run `52981234759` passed tests, TypeScript typecheck, production build and PGlite asset verification.
- Vercel Preview status remains blocked by the account's daily build-rate limit; no Preview is claimed for this code head. The earlier Vercel email failures were for older commits. Their syntax error was traced to a missing comma in the reasoning-course lesson list; the current branch contains the corrected list, and the later Academy Preview for commit `5678794cea77ab671ca18027ea657c02b516c5f4` reached READY.
- Master Prompt completion remains 33%; visual item review and authenticated learner QA remain open.
- Production schema, migration ledger, roles, grants, RLS, environment variables, secrets and learner data were not changed.

## Latest implementation batch — 2026-12-31
- Hardened the Courses catalog loader so a genuine empty published catalog is distinct from a load failure; catalog errors now have a retry action and no misleading empty state.
- Added cancellation for stale catalog requests, preventing outdated responses or loading-state updates after a newer request or route exit.
- Separated enrollment errors from catalog errors. If enrollment succeeds but navigation fails, the learner is told enrollment succeeded and can open the course or retry; concurrent enrollment actions are prevented.
- Added course-catalog tests for success, empty catalog, Error failures and non-Error failures.
- Code commits: `a92cd45413745b2c49074b95af4428904f9a93cf`, `235b35dfe5c52774d62d99bfbc9961a0730e7d3a`, `963da62bcec15e16e4eef1bf650728e04ed2c70a`, `8086e5460c2d7062c9be510bde4f3b5703d54225`, `8aefd5187c37b30ee58f2b4d328da1830b91895f`.
- Push CI run `52978654701` completed successfully: `npm test`, TypeScript typecheck, production build and PGlite asset verification all passed.
- Vercel Preview remains blocked by the daily build-rate limit; no current-commit Preview or authenticated learner QA is claimed.
- Master Prompt completion remains 33%; topic-level performance and incorrect-question retry remain open.
- Production schema, migration ledger, roles, grants, RLS, environment variables, secrets and learner data were not changed.

## Latest implementation batch — 2026-12-31
- Protected PIQ reflection notes against accidental overwrite: if the saved record cannot load, editing and saving remain disabled until a successful retry. The page now shows a clear load error and retry action.
- Added a safe parser that accepts only plain objects with string-valued fields; malformed JSON, arrays, primitives and non-string values are handled without throwing.
- Added three PIQ payload tests for valid data, malformed/incorrect shapes and filtering unexpected values.
- Code commit: 61262135349c38f4111efe374ce064cb7860520f.
- Push CI 52977886346 and PR CI 52977894550 both completed successfully. Both passed npm test, TypeScript typecheck, production build and PGlite asset verification.
- Vercel reported the daily build-rate limit for both Academy and Free deployments on this newer commit. The earlier Academy Preview for the Progress Dashboard commit is READY; it does not include this PIQ change. No authenticated Preview QA is claimed.
- Master Prompt completion remains 33%; the wider PIQ/account/course QA is still open.
- Production schema, migration ledger, roles, grants, RLS, environment variables, secrets and learner data were not changed.

## Latest implementation batch — 2026-12-31
- Improved the Progress Dashboard data loader: practice attempts, activity log, PIQ, study plan and courses now load independently. One failed section no longer discards successful sections; the page identifies unavailable sections and offers retry.
- Added three tests for full success, one failed source with retained successful data, and multiple independent failures.
- Code commit: 5678794cea77ab671ca18027ea657c02b516c5f4.
- Push CI 52977428012 and PR CI 52977433507 both completed successfully. Both passed npm test, TypeScript typecheck, production build and PGlite asset verification.
- Academy Preview deployment dpl_9b4GgFnBdQS3rqevub4Vg8tdrpFN is READY for this exact code commit. Free project deployment failed because the daily build-rate limit was exceeded. Preview SSO still blocks unauthenticated browser QA; READY does not equal authenticated learner QA.
- Master Prompt completion remains 33%; this is one verified reliability improvement, not completion of the full dashboard/course/PIQ QA scope.
- Production database, migrations, roles, grants, RLS, secrets and learner data were not changed.

## Latest implementation batch — 2026-12-31
- Added focused-topic shortcuts to the Practice Centre. Learners can now see the available MCQ count for each academic/reasoning bank and open the first three topic drills directly; additional topics remain reachable from the subject's full drill.
- Added and tested getPracticeQuestionCount for subject-wide and topic-filtered totals, including unknown-topic and non-MCQ safety cases.
- Latest code commit: 99840e7fd628173fa73a0906f38d312391a6dddb (the subsequent branch commits only update progress/PR documentation).
- CI push run 52973522640 and PR run 52973529332 both completed successfully. Both verify jobs passed npm test, TypeScript typecheck, production build and PGlite asset verification.
- No Vercel deployment exists for this code commit in either Academy or Free project at the time of verification. The account's free daily deployment limit was already exceeded; the previous Academy Preview remains READY but contains the prior docs-only commit, not this new Practice Centre change.
- This is a focused-topic navigation improvement, not yet topic-level performance analytics or incorrect-question retry. Those remain open.
- Master Prompt completion remains 33%; no Production changes were made.

## Latest checkpoint — 2026-12-31
- Rechecked branch head 253d9fca1f31540e0ea4e3ec3e2cd5a45e27f466. GitHub Actions push run 52971631695 completed successfully; its verify job passed npm test, npm run typecheck, npm run build and npm run check:pglite-assets.
- Rechecked Vercel deployment dpl_Cw3cZHyGQ5LMzMZTfTQ7SQ9eib1L: Academy Preview is READY for the current documentation commit. This does not remove Preview SSO or establish authenticated learner QA.
- PR #8 remains open, draft and unmerged. Vercel bot reported the free daily deployment cap (more than 100 deployments in 24 hours) for both project Preview deployments; deployments must be batched rather than repeatedly triggered for documentation-only changes.
- Reorganized the delivery roadmap into 30 grouped build work packages for Days 1–3 and 20 test/release work packages for Days 4–7 in docs/ISSB_7_DAY_DELIVERY_PLAN.md. This is a target schedule, not a guarantee against external provider/approval/quota blockers.
- Master Prompt progress remains 33% until measurable product scope and release gates move; this documentation change does not increase product completion.
- Production database, migration ledger, roles, grants, RLS, secrets, learner data, PR merge state and Production deployment were not changed.

**Branch:** `issb/dual-track-redesign`  
**Last updated:** 2026-12-31

## Verified work in this cycle
- Branch-head verification for commit `841dd716b6a01d6bf85eb0c2618a33e8a369e6da`: push CI run `52964270634` and pull-request CI run `52964280928` both completed successfully. Each verify job passed `npm test`, TypeScript typecheck, production build and PGlite asset verification. Both Academy and Free Vercel Preview deployments reached `READY`. Read-only browser QA confirmed the Preview URLs redirect unauthenticated visitors to Vercel Login because Preview SSO protection is enabled. A one-hour shareable bypass was tested with the cookie-setting query parameter; SSO still intercepted the request, so the temporary bypass was revoked. No protection settings were weakened. Preview build readiness is confirmed; learner-facing access and authenticated QA remain unverified.
- Migrated 20 centralized learner-facing server functions to `withLearnerSql(context.userId, ...)`: profile reads/updates, attempts, activity records, PIQ, study plans/check-ins, course enrolment/progress, feedback, feature-state reads and AI Coach quota reservation.
- Added an automated CI source audit that enumerates all exported server functions in the centralized ISSB API, requires explicit learner/global-read/admin/owner classification and verified-session middleware, and verifies admin/owner guards precede SQL. CI run `52844077917` passed all tests, TypeScript typecheck, production build and PGlite asset verification.
- Extended the repository-wide TypeScript/TSX source inventory to cover `withDatabaseTransaction` and enforce that Current Affairs sync can only be invoked from its cron-gated route. Latest full CI run `52856492848` passed tests, typecheck, production build and PGlite asset verification.
- Added a repository-wide TypeScript/TSX source inventory for executable TanStack server-function declarations, direct `getSql`/`withUserTransaction` calls, PGlite access and node-postgres Pool construction. It explicitly classifies the separate boolean-only connector-readiness server function and confines direct SQL/pool construction to reviewed server modules. CI run `52854580273` passed tests, typecheck, production build and PGlite asset verification. This is a source-pattern audit, not a proof against every possible runtime/generated data-access mechanism.
- Added optional server-only `BETTER_AUTH_DATABASE_URL` support. Better Auth prefers the dedicated URL and falls back to `DATABASE_URL`; a dedicated URL without `DATABASE_URL` fails closed to prevent auth and learner data splitting across databases. Unit tests cover precedence, whitespace and fallback.
- Expanded the repository-wide source audit to detect database-driver/query-builder imports (`pg`, Kysely, PGlite, Prisma, Drizzle, PostgreSQL and SQLite adapters), unreviewed direct client constructors and raw PostgreSQL client query calls. It confines current driver/query-builder use to the DB adapter and Better Auth/PGlite adapter modules. CI run `52940400262` passed tests, TypeScript typecheck, production build and PGlite asset verification. This remains a source-pattern audit, not a complete runtime/generated-code or query-to-table privilege proof.
- Added a CI regression assertion for the exact 16 SQL tables referenced by the reviewed centralized API and Current Affairs modules, and documented each table's current access path and intended role/RLS treatment. CI run `52942160425` passed tests, TypeScript typecheck, production build and PGlite asset verification.
- **Role-separation blocker:** a disposable provider `GRANT` attempt returned `restricted superuser cannot grant or revoke privileges`, and the connected tool set exposes no role-management action. No role or grant was changed. Provisioning auth/learner/admin/owner roles requires the project owner/provider-admin path; `BETTER_AUTH_DATABASE_URL` is only the code seam until that is done.
- Added optional server-only admin/owner and Current Affairs cron pool routing. Dedicated `ISSB_ADMIN_DATABASE_URL` and `ISSB_CRON_DATABASE_URL` values are validated against the application PostgreSQL host, port and database; unset values preserve the existing shared-pool behavior. Six admin/owner mutations now use `withAdminTransaction`; admin overview/audit reads use `getAdminSql`; Current Affairs sync uses `getCronSql` while public archive reads remain on the application pool. Unit and source-invariant tests passed in CI run `52942767036`. No dedicated URLs or roles were configured, so these are routing seams—not active least-privilege isolation.
- Added identity-free atomic transaction support for PostgreSQL and PGlite, then moved six admin/owner mutations so each business update and its `admin_audit_log` insert share one transaction. PGlite and mocked-Pool tests verify rollback on failure; CI run `52855352955` passed tests, typecheck, production build and PGlite asset verification. This improves atomicity only; admin/owner least-privilege roles and RLS policies remain unimplemented.
- Tightened admin concurrency and audit correctness: target learner rows are locked before suspension/course actions; enrollment restoration is blocked for suspended accounts; missing enrollment/feedback targets now fail instead of producing misleading audit entries. Regression tests cover locking, return checks and atomic audit pairing; CI run `52856953418` passed tests, typecheck, production build and PGlite asset verification. A separate disposable provider SQL check also parsed the locking SELECTs and UPDATE RETURNING statements successfully; its empty schema-only task database was deleted and inventory verified.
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
1. Provide a dedicated QA access path that preserves existing Preview SSO and Production protection; then complete authenticated desktop/Android learner-flow QA.
2. Execute the actual application provider harness against an isolated disposable PostgreSQL URL, including pool reuse, concurrency and migration-runner checks.
3. Finish generated/runtime data-access discovery and exhaustive query-to-table privilege mapping.
4. Obtain provider-admin capability to provision isolated least-privilege auth, learner, admin/owner, cron and migration roles; validate all roles before considering RLS.
5. Complete the ISSB curriculum/source audit and remaining Practice Centre, course, PIQ, account and dashboard error/loading-state QA.
6. Resolve exact Production database connection mapping and perform a non-Production recovery rehearsal before any Production migration.


## Account-switch data isolation — 2026-12-31
- Found that PIQ and Progress page effects depended on the signed-in boolean but not the authenticated user identity. When one signed-in account changed to another, prior-account form/analytics state could remain visible while new data was loading.
- PIQ now keys its saved-data load to the resolved user ID, clears the form and transient messages before loading, and cancels stale requests.
- Progress now keys its snapshot load to the resolved user ID, clears prior-account metrics immediately, and cancels stale requests.
- The shared MeProvider now clears its previous profile object when the authenticated user changes, preventing consumers from treating the old profile as the new identity while getMe is pending.
- Code commits: `2105cee777021d53caea9b2f7559559afd9000e3`, `fc93e47049a27a3d9779b8caa36229af85d8cdc2`, `e126a28a8664b714c71a41dd56b5fac24232dae6`.
- Exposed the authenticated session user ID directly from MeProvider so PIQ, Progress and browser-local learning tools key their reload/remount to the actual auth identity rather than a delayed profile lookup.
- Latest CI run `53001996867` passed `npm test` (216 passed, 1 skipped), TypeScript typecheck, production build and PGlite asset verification. An earlier intermediate run exposed a stale `me` reference in Progress; it was corrected and the final head passed all four checks.
- No Production changes.


## PIQ account-switch render isolation — 2027-01-01
- [x] Verified the current PIQ route, shared MeProvider identity handling, and existing PIQ payload parser/tests on the active branch.
- [x] Added an explicit loaded-account identity gate to PIQ rendering. Until the saved payload for the current authenticated user has loaded, fields render empty and remain disabled; the previous account's notes are not rendered during the transition.
- [x] Bound save/clear completion messages and busy-state updates to the account that initiated the operation; stale async completions cannot overwrite the newly selected account's UI state. Account changes reset the action state.
- [x] Initial run `53037797979` passed tests (216 passed, 1 skipped) and exposed a nullable `userId` passed to the account biodata component. Added an explicit non-null render guard in commit `ad5469572e7ebd6aeb88e53f5c8d5cbee92d8e9e`. Corrected-head CI run `53037918740` passed tests, TypeScript, production build and PGlite asset verification.
- Vercel checks for this commit are pending; no READY Preview is claimed. No Production changes.
- Overall ISSB Master Prompt estimate remains **33%** pending verified release milestone.


## Learner privacy, account isolation and export — 2027-01-01
- [x] Closed remaining PIQ transition gaps: both short and long fields render blank until the exact active account's payload is loaded; Save and Clear remain disabled until then.
- [x] Added a versioned learner JSON export on Progress. It gathers the current account profile, available practice attempts, activity, PIQ, study plan/check-ins, visible courses and enrolled-course lesson progress, submitted feedback, and this browser's Mistake Notebook, Spaced Revision and biodata worksheet.
- [x] Export discloses API result caps (100 attempts, 40 activity entries, 30 feedback entries), potentially truncated result sets, unavailable sections and the fact that local records are only from this browser. Passwords, session tokens and secrets are excluded.
- [x] Added export-model tests for versioning, included data, unavailable sections, truncation flags and credential exclusions; registered the test in `npm test`.
- [x] Added `docs/LEARNER_DATA_EXPORT_AND_RETENTION.md` documenting export scope, local clear controls and the safeguards required before account-wide deletion.
- [x] Extended account-switch isolation to Progress, Courses/catalog, course lesson progress, Study Plan/check-ins, Feedback history and Account profile/password forms. Async UI completions are scoped to the initiating account; course/plan/feedback state is cleared and reloaded on identity changes.
- [x] Study Plan pending-checkin keys now include account ID so a stale completion from a previous account cannot clear a new account's same-task pending marker.
- [x] Added retry for Feedback history loading and disabled submission until the history is available.
- [x] Push CI run `53039634349` and PR CI run `53039640057` both completed successfully: `npm test`, TypeScript, production build and PGlite asset verification all passed for code commit `f23bae1bfb4a3acfede908cfabc36732188c7607`. Documentation-only progress/roadmap updates followed; no application code changed after the verified commit.
- [ ] Authenticated browser/device account-switch QA remains open. Current-branch `issb-master-free` Preview is READY at commit `5c28c005de2474215c9b2d98f0291be557f7791a`; matching `issb-master-academy` Preview has no deployment yet due Vercel build-rate limit. Preview SSO remains enabled; no SSO bypass was created.
- Account-wide hard deletion is intentionally not implemented. Current FK/cascade and auth identity retention inventory is incomplete; Production deletion is not safe to expose yet.
- No Production changes; PR #8 remains draft and unmerged. Overall Master Prompt completion remains **33%** until a release milestone is independently verified.
