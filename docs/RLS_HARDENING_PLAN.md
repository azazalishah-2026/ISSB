# Database RLS and Least-Privilege Hardening Plan

**Status:** Design only. No Production roles, grants, policies or schemas changed.  
**Last reviewed:** 2026-12-31  
**Evidence:** Read-only role audit recorded in `SECURITY_AUDIT.md`.

## Observed Production baseline
- Runtime connection role: `prisma_application`.
- Role is not superuser and does not have `BYPASSRLS`.
- It is a member of `pg_read_all_data` and `pg_write_all_data`; effective SELECT/INSERT/UPDATE/DELETE privileges resolve true on all 20 public tables.
- RLS is disabled on all 20 public tables.
- Tables are owned by `prisma_migration`.
- App SQL uses a shared node-postgres `Pool` in `src/lib/db.ts`; Better Auth separately creates another `Pool` using the same `DATABASE_URL` in `src/lib/auth/server.ts`.
- Current isolation is enforced by server-side session verification and user-scoped queries, not database RLS.

## Non-negotiable constraints
1. Do not enable RLS in Production as a standalone migration.
2. Never use session-wide `SET app.user_id = ...` on a pooled connection. A later request could inherit another user's identity.
3. Never accept a user ID, role, owner flag or admin flag from client input as the database identity context.
4. Do not remove the existing broad role memberships until all app, Better Auth, cron and admin operations have been tested against replacement least-privilege roles.
5. Keep a rollback path and a tested non-production rehearsal before any Production policy or grant change.

## Proposed architecture

### Phase A — Transaction-scoped identity
- The server-only SQL abstraction now supports a transaction callback on both node-postgres (one checked-out PoolClient) and PGlite (its transaction object). Both apply transaction-local identity with parameterised `select set_config('app.user_id', $1, true)` and execute protected queries on that same transaction object. PostgreSQL commit/rollback/release is explicit; PGlite owns commit/rollback.
- Expose a request-scoped helper that receives only the user ID returned by verified Better Auth middleware.
- The first 20 centralized learner API handlers now run inside this transaction boundary. The authenticated global username-availability lookup, Better Auth identity reads and admin/owner operations remain classified separately. A missing identity context must fail closed.
- Six admin/owner mutation handlers now use a separate identity-free transaction wrapper so each business change and its audit record commit or roll back together. This is atomicity only; it does not authorize cross-account access under RLS and does not replace dedicated admin/owner DB roles.
- [x] Add PGlite tests for reset after commit and concurrent synthetic identities.
- [ ] Add PostgreSQL tests for concurrent users on the same pool, connection reuse after commit/rollback, nested calls, exceptions, and missing context. Assert no cross-request identity leakage.
- Keep genuinely unauthenticated reads (for example, the public Current Affairs archive) on explicitly separate paths and roles/policies. `checkUsernameAvailable` is authenticated but performs a global uniqueness lookup; it needs a deliberate cross-user read design and must not be treated as a learner-owned query.

### Phase B — Separate database responsibilities
- Keep `prisma_migration` for controlled schema migrations only; it must not be the web runtime role.
- Create a least-privilege application runtime role without `pg_read_all_data` or `pg_write_all_data`. Grant only required schema usage and table operations.
- **External blocker:** the connected provider workflow rejected a disposable `GRANT` with `restricted superuser cannot grant or revoke privileges`; no role-management action is available in this environment. Project-owner/provider-admin role provisioning is required. No Production roles or grants were changed. See `DB_ROLE_PROVISIONING_RUNBOOK.md` for the staged provider-admin procedure and evidence requirements.
- Better Auth now prefers a separate server-only `BETTER_AUTH_DATABASE_URL` and falls back to `DATABASE_URL` for backwards compatibility. URL precedence/fail-closed tests and repository source invariants passed in CI run `52856953418`; documentation-only follow-up CI run `52857482307` also passed. This is only a code/configuration seam, not role provisioning. Provision and validate a dedicated role limited to the actual Better Auth query requirements before setting this variable in any deployment. Do not assume the learner app's transaction context automatically covers Better Auth.
- Restrict `reset_requests` and `pin_attempts` to the relevant server-side account-recovery flows; never expose direct learner-wide access.
- Keep `admin_audit_log` and `feature_controls` restricted to owner/admin server operations.
- The current source has a shared learner/application pool, an optional Better Auth pool, and no dedicated admin/owner or cron pool routing. Do not assume that separate database roles can be used safely until server-only pool selection and every role-specific call path are implemented and integration-tested. The identity-free admin transaction wrapper is atomicity only, not an authorization boundary.

### Phase C — Policy matrix (to be validated against every query)
| Table(s) | Intended policy |
|---|---|
| `profiles`, `attempts`, `physical_logs`, `piq`, `ai_usage`, `user_study_plans`, `study_plan_checkins`, `course_enrollments`, `course_progress`, `app_feedback` | Learner may access only rows whose `user_id` equals the verified transaction-local identity; admin access is a separate server-authorised policy. |
| `user`, `session`, `account` | Better Auth-only access; evaluate its actual query patterns and use a dedicated restricted role or compatible policies. |
| `verification` | Better Auth-only access; never expose to learner SQL paths. |
| `courses` | Public read only for published courses; writes restricted to owner/admin. |
| `feature_controls` | Read only the minimum public feature state needed; writes owner/admin only. |
| `admin_audit_log` | Owner/admin server access only; learners cannot read or write. |
| `reset_requests`, `pin_attempts` | Restricted server-side recovery/anti-abuse access; no broad learner table access. |
| `_migrations` | Migration role only; application runtime cannot modify migration history. |

### Phase D — Rehearsal and rollout
1. Create a disposable provider-backed database with a known schema and synthetic accounts only.
2. Implement transaction context and role changes in code first; add tests before any policy migration.
3. Test two synthetic learners against every user-owned table: cross-account SELECT, UPDATE, DELETE and INSERT must be denied.
4. Test Better Auth sign-up, sign-in, session refresh/revoke, account linking and verification with the separated role.
5. Test owner/admin functions, course public reads, cron sync and recovery flows.
6. Test failure rollback, connection reuse and concurrent requests.
7. Run the full migration chain and application integration suite on the disposable database.
8. Obtain explicit owner approval before any Production role, grant or RLS change.
9. Roll out with a controlled window, read-only verification, monitoring and a pre-written rollback plan.

## Manual provider-backed smoke test — 2026-12-31
- On a disposable schema-only clone, confirmed `prisma_application` was not superuser and did not have `BYPASSRLS`.
- Forced RLS on `profiles` with `app.user_id` policy and two synthetic profiles. Each identity saw only its own row; own update worked; cross-account insert was rejected; cross-account update/delete returned no rows; transaction-local identity cleared after commit.
- Deleted the disposable database and verified it was absent from inventory.
- This is a manual SQL smoke test only. The application provider harness, pooled connection reuse/concurrency, Better Auth role split, admin/owner role matrix and production grant/policy rollout remain pending.

## Exit criteria
- No user-controlled value can set database identity or admin context.
- Every protected query is inside a transaction with a verified local identity.
- No cross-account access in integration tests.
- Better Auth and public/cron/admin operations pass with least-privilege roles.
- Runtime roles no longer inherit global all-data privileges.
- RLS policies cover all sensitive learner tables and fail closed.
- Production rollout is separately approved and verified.

**Current disposition:** Transaction wrapper and first-wave learner call-site adoption are implemented; provider-backed PostgreSQL isolation, auth/admin role separation and RLS policies remain pending. This document is an architecture plan, not evidence that RLS is implemented or that Production is hardened.
