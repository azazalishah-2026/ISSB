# Learner Data Access Inventory

**Audit date:** 2026-12-31  
**Branch:** `issb/dual-track-redesign`  
**Scope:** Static source inspection of all repository TypeScript/TSX runtime files for TanStack server-function declarations, SQL adapter calls, PGlite access, node-postgres Pool construction, database-driver/query-builder imports (`pg`, Kysely, PGlite, Prisma, Drizzle, PostgreSQL and SQLite adapters), direct database-client constructors and raw PostgreSQL client query calls, plus detailed review of `src/lib/issb/api.ts`, auth middleware, database adapters and route entry points. Optional admin/owner and cron pool routing plus exact 16-table SQL inventory are covered by CI run `52942767036` (PASS). Test files are excluded from the runtime source inventory and are exercised by their own test suites. This is not a live penetration test or an exhaustive generated/runtime-code audit.

## Executive finding

The application has verified-session middleware. The first-wave 20 learner-facing handlers in `src/lib/issb/api.ts` now use `withLearnerSql(context.userId, ...)`, which binds protected SQL to one transaction carrying transaction-local `app.user_id`. `checkUsernameAvailable` is a separately classified, authenticated global uniqueness lookup; Better Auth identity reads and admin/owner operations remain separate access classes. Production currently has RLS disabled on all 20 public tables (see `SECURITY_AUDIT.md`). The transaction wrapper is **not an active RLS security boundary** until provider-backed connection-reuse/isolation tests, role separation and policy tests pass.

Do not enable RLS or change Production grants until the migration and isolation gates below pass.

## Server-function inventory

All functions below are defined in `src/lib/issb/api.ts`. The authenticated functions use `authMiddleware` unless noted.

| Function | Data touched | Access class | Transaction migration |
|---|---|---|---|
| `getMe` | Better Auth `user`, `profiles` | Own profile read | Profile row uses identity-bound transaction; auth identity lookup remains separate and needs dedicated role/connection plan |
| `checkUsernameAvailable` | `profiles` | Authenticated username availability read | Verified session middleware; global uniqueness lookup only |
| `saveProfile` | `user`, `profiles` | Own profile write + global uniqueness check | Multi-query atomic transaction; uniqueness constraint should be authoritative |
| `saveAttempt` | `attempts`, profile/feature gate | Own attempt write | User transaction |
| `listAttempts` | `attempts` | Own attempt read | User transaction |
| `savePhysical` | `physical_logs` | Own activity write | User transaction |
| `listPhysical` | `physical_logs` | Own activity read | User transaction |
| `savePiq` / `getPiq` | `piq` | Own PIQ write/read | User transaction |
| `getStudyPlan` / `saveStudyPlan` | `user_study_plans` | Own plan read/write | User transaction |
| `listPlanCheckins` / `setPlanCheckin` | `user_study_plans`, `study_plan_checkins` | Own plan/check-in read/write | User transaction; keep plan validation and upsert atomic |
| `listCourses` | `courses`, `course_enrollments` | Published catalogue + own enrollment | User transaction for enrollment visibility |
| `enrollCourse` | `courses`, `course_enrollments` | Own enrollment write | User transaction |
| `listCourseProgress` / `setCourseLessonProgress` | `courses`, `course_enrollments`, `course_progress` | Own enrolled course progress | User transaction; access check and write/read in same transaction |
| `submitFeedback` / `listMyFeedback` | `app_feedback` | Own feedback write/read | User transaction |
| `getFeatureControls` | `feature_controls` | Authenticated global config read | Deliberately global; separate policy from learner-owned rows |
| `adminOverview` | `profiles`, `attempts`, `courses`, `course_enrollments`, `app_feedback`, `feature_controls` | Admin cross-user read | Admin-only DB identity/policy; do not run as learner context |
| `adminSetUserStatus` | `profiles`, `user`, `admin_audit_log` | Owner cross-user write | Owner role + atomic audit transaction |
| `adminSetFeature` | `feature_controls`, `admin_audit_log` | Owner global config write | Owner role + atomic audit transaction |
| `adminAssignCourse` | `profiles`, `courses`, `course_enrollments`, `admin_audit_log` | Owner cross-user write | Owner role + atomic assignment/audit transaction |
| `adminSetEnrollmentStatus` | `profiles`, `user`, `courses`, `course_enrollments`, `admin_audit_log` | Owner cross-user write | Owner role + atomic status/audit transaction |
| `adminRecentAudit` | `admin_audit_log` | Admin cross-user read | Admin role/policy |
| `adminSetCourse` | `courses`, `admin_audit_log` | Owner catalogue write | Owner role + atomic audit transaction |
| `adminUpdateFeedback` | `app_feedback`, `admin_audit_log` | Admin feedback moderation | Admin role + atomic audit transaction |
| `adminApiStatus` | Environment metadata | Owner configuration read | No learner row access |
| `reviewWithCoach` | `ai_usage` | Own daily usage reservation | User transaction for quota reservation; provider call stays outside DB transaction |

## Query-to-table inventory for privilege review

The repository CI audit now extracts table identifiers from the reviewed SQL-bearing modules and asserts an exact set. The guard is intentionally narrow: it detects additions/removals in these modules but is not a SQL parser and does not prove that generated code or dynamic SQL is absent.

| Table | Current access path | Intended responsibility / RLS treatment |
|---|---|---|
| `profiles` | Learner profile CRUD; global username availability; admin/owner suspension and overview | Learner-owned rows plus explicitly authorised admin/owner access; username lookup is a deliberate global uniqueness exception |
| `attempts` | Learner practice history; admin overview | Learner-owned rows; admin aggregate/read path needs explicit admin capability |
| `physical_logs` | Learner activity history | Learner-owned rows |
| `piq` | Learner PIQ save/read | Learner-owned rows |
| `user_study_plans` | Learner study plan | Learner-owned rows |
| `study_plan_checkins` | Learner plan check-ins | Learner-owned rows |
| `course_enrollments` | Learner enrollment/progress checks; admin assignment/status | Learner-owned rows plus explicit admin/owner operations |
| `course_progress` | Learner course progress | Learner-owned rows |
| `app_feedback` | Learner submit/list; admin moderation/overview | Learner-owned rows plus explicit admin moderation |
| `ai_usage` | Learner coach quota reservation | Learner-owned rows |
| `courses` | Published course catalogue; admin/owner course management | Shared catalogue read; admin/owner write |
| `feature_controls` | Authenticated global feature reads; learner feature gates; owner updates | Shared configuration read; owner-only write |
| `user` | Better Auth identity lookup; admin status operation | Auth-owned identity data; limited application lookup/admin operation requires a deliberate shared-role grant or a safer identity boundary |
| `admin_audit_log` | Admin/owner audit writes and reads | Admin/owner only; never learner runtime |
| `current_affairs_articles` | Public archive read; cron sync insert/update | Public read subject to feature gate; cron-only writes |
| `current_affairs_sync_runs` | Archive status read; cron lease/status updates | Public status read subject to feature gate; cron-only writes |

Better Auth's adapter also operates on `user`, `session`, `account` and `verification`. The auth adapter's query-builder operations are not captured by the SQL table-extraction test; those four tables must be audited against Better Auth sign-up, sign-in, session, account-link, verification and recovery flows before auth-role grants are finalised.

Migration-defined tables not found in the two reviewed SQL modules include `pin_attempts`, `reset_requests` and `opinions`. They are not marked safe or unused merely because this source-pattern inventory did not find references; verify legacy/runtime callers and retention requirements before revoking access. The migration ledger `_migrations` is controlled by the migration runner and must not be granted to web runtime roles.

**Evidence:** `scripts/repository-data-access-invariant.test.mjs` now asserts the exact 16-table set referenced by `src/lib/issb/api.ts` and `src/lib/current-affairs.server.ts`. The assertion is a regression guard for the reviewed modules, not a substitute for the opt-in provider PostgreSQL harness or generated/runtime-code review.

## Other server surfaces

- `src/routes/api/current-affairs.ts` is a cron/feature-gated public API route, not a learner-session route. It has separate timing-safe cron-secret checks and fail-closed feature flag checks.
- `src/lib/auth/server.ts` creates a separate Better Auth database pool. It must not inherit learner RLS assumptions without a deliberate auth-role design.
- `src/lib/issb/api.ts` routes six admin/owner mutations through `withAdminTransaction` and admin overview/audit reads through `getAdminSql`. These use `ISSB_ADMIN_DATABASE_URL` only when configured; otherwise they fall back to the shared application pool.
- `src/lib/current-affairs.server.ts` routes sync reads/writes through `getCronSql` (`ISSB_CRON_DATABASE_URL` when configured) while public archive reads use the application pool. The sync route remains bearer-secret/feature gated.
- Both scoped URL resolvers reject a dedicated URL that points to a different PostgreSQL host, port or database. No dedicated admin/cron URL is configured in Production; these are optional routing seams, not proof of least-privilege roles.
- `src/lib/app-data/client.server.ts` proxies approved connector tools and is not the learner SQL data path.
- `src/lib/app-data/readiness.ts` exposes a separate boolean-only connector-readiness server function. It does not query the database or return provider credentials; it is explicitly enumerated by the repository-wide source audit.
- UI route files are primarily page shells; the SQL-backed server functions are centralized in `src/lib/issb/api.ts`.

## Important risks and required corrections

1. **First-wave transaction adoption is complete for 20 centralized learner handlers.** They now use `withLearnerSql(context.userId, ...)`, which binds identity and all queries to one PostgreSQL or PGlite transaction. This does not enable RLS; provider-backed PostgreSQL isolation tests and the remaining auth/admin paths are still gates.
2. **Admin and learner data paths must remain distinct.** A learner's `app.user_id` context must never be used to authorize cross-account admin operations. Admin/owner operations need a separate least-privilege database identity and explicit authorization checks.
3. **Auth identity lookup uses Better Auth's separate pool.** Do not force RLS onto `user`, `session`, `account` or `verification` tables until auth access is separately designed and tested.
4. **Profile username uniqueness is protected by the database.** Migration `0003_academy_accounts_courses.sql` creates `profiles_username_lower_uidx` on `lower(username)`, which closes the concurrent-save race. The profile handler now maps that specific PostgreSQL `23505` constraint to a clear duplicate-username message; the application pre-check remains a faster user-facing guard. The username-availability endpoint requires verified session middleware; it remains a global username namespace lookup and must receive an explicit cross-user read policy/role before RLS rollout.
5. **Coach quota and external call are separate effects.** Reserve quota atomically, perform the provider request outside the DB transaction, and define safe refund/failed-call semantics without holding a DB transaction open over network I/O.
6. **Feature controls are intentionally global.** They require an explicit read policy and must not be accidentally filtered as learner-owned rows.
7. **RLS is not a substitute for query scoping.** Retain explicit `user_id = context.userId` predicates as defence in depth.

## Safe migration sequence

- [x] Add a CI source audit that enumerates every exported server function in the centralized ISSB API and requires explicit learner/global-read/admin/owner classification plus verified-session middleware; admin/owner guards must precede DB queries. This does not yet scan server functions outside this centralized file.
- [x] Migrate the centralized learner data domains (profile, attempts/activity, PIQ/plans, courses/progress, feedback, coach quota) to `withLearnerSql`; do not mix ordinary `getSql()` queries into a protected transaction.
- [x] Add PGlite embedded tests for user-context reset after commit and concurrent synthetic-user identity isolation.
- [x] Implement opt-in provider PostgreSQL test harness with a disposable schema, forced RLS policy, pool-size-one connection reuse/reset, rollback and concurrent synthetic learners; CI run `52844619633` passes with this provider test skipped when no isolated DB URL is supplied.
- [ ] Execute the provider harness against an isolated PostgreSQL database using a non-superuser, non-`BYPASSRLS` role; do not use Production.
- [ ] Review generated/runtime code and all indirect data-access mechanisms not visible in the TypeScript/TSX source scan; `getMe`'s Better Auth identity lookup, admin/owner and Better Auth flows remain separately classified; username availability is session-authenticated but globally scoped; it is not a public/anonymous endpoint.
- [ ] Design separate auth, learner, admin and owner DB roles; test every role against a synthetic database.
- [ ] Add and test table-specific RLS policies only after all access paths are transaction-safe.
- [ ] Rehearse the complete migration and rollback against a disposable provider database.
- [ ] Obtain explicit owner approval before any Production schema, role, grant, RLS or migration change.

## Completion status

- Static inventory: **complete for the centralized ISSB API file (20 learner handlers migrated to the transaction wrapper; public/admin/auth flows separately classified)**.
- Centralized API server-function discovery/classification: **implemented and CI-verified in run `52844077917`**; repository-wide source-pattern discovery for server functions and known SQL/Pool/PGlite entry points: **automated and CI-verified in run `52854580273`**; discovery of additional mechanisms and generated/runtime code remains open.
- Learner transaction adoption: **first wave complete for 20 centralized learner handlers**; provider-backed PostgreSQL validation pending.
- PGlite transaction reset, concurrent learner identity and case-insensitive username uniqueness tests: **implemented; latest CI `52841958446` PASS; centralized API access-classification audit CI `52844077917` PASS**.
- Provider-backed PostgreSQL harness: **implemented and CI-verified; runtime execution pending an isolated database URL**.
- RLS policy implementation: **blocked by design gates**.
- Production changes: **none**.
