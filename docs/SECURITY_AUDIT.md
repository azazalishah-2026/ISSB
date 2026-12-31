# Security Audit — Source-Level Baseline

**Date:** 2026-12-31  
**Scope:** Static review of repository code and read-only deployment/database metadata, plus a disposable provider-backed schema rehearsal. This is not a penetration test or production security certification.

## Positive controls found
- Better Auth owns the app session; private server functions in `src/lib/issb/api.ts` use `authMiddleware`.
- Middleware verifies the session user and applies same-site request checks.
- Learner queries reviewed in attempts, PIQ, plans, check-ins, courses, enrolments, progress and feedback bind the verified `context.userId`.
- Admin and owner privileges are derived from server-only user-ID allowlists, not a phone number or client-supplied role.
- Production requires a configured stable `BETTER_AUTH_SECRET`; preview/dev fallback is separate.
- Migration 0004 inserts Current Affairs disabled by default and preserves an existing owner-controlled flag.
- Current Affairs sync is server-gated, checks a secret bearer token using timing-safe comparison, and has feed allowlisting and response bounds.
- Current Affairs sync lease ownership is checked under a row lock before feed article upserts and AI-summary writes; stale workers cannot persist after lease takeover.
- Current Affairs manual POST sync now validates the bearer secret before returning the feature-disabled status, avoiding unauthenticated disclosure of the gate state. Secret comparison and exact fail-closed environment gate have unit tests.
- No administrator password or provider API key is intentionally embedded in frontend source.

## Findings / required work
1. **Phone number absent from sign-up UI.** `profiles.phone` is nullable after migration 0003 and registration does not request or verify a phone number. Do not simply make it NOT NULL: design a safe staged profile-completion flow and verified uniqueness checks.
2. **RLS disabled in Production.** Read-only inspection found `relrowsecurity=false` and `relforcerowsecurity=false` for all 20 public tables. Effective application role `prisma_application` is not superuser and has no `BYPASSRLS`, but is a member of `pg_read_all_data` and `pg_write_all_data`; effective SELECT/INSERT/UPDATE/DELETE privileges are true for all 20 tables. Tables are owned by `prisma_migration`. Current tenant isolation therefore depends on server-side middleware and user-scoped SQL, not database row policies.
3. **RLS rollout requires architectural work.** `src/lib/db.ts` uses a shared node-postgres `Pool` and issues independent queries. A session-wide user variable would be unsafe across pooled requests. A phased transaction-scoped identity, separate auth/runtime roles and per-table policy design is documented in [RLS_HARDENING_PLAN.md](./RLS_HARDENING_PLAN.md). Do not enable RLS on Production before the plan's cross-account, Better Auth and connection-reuse tests pass.
- Better Auth now supports optional server-only `BETTER_AUTH_DATABASE_URL` with backwards-compatible fallback to `DATABASE_URL`. This is only a code/configuration seam: no dedicated role or Production variable has been provisioned, and auth-table grants/policies still require provider-backed testing.
- Role/grant provisioning remains blocked in the connected provider workflow: a disposable-database `GRANT` attempt returned `restricted superuser cannot grant or revoke privileges`, and no role-management action is available through the connected database tools. No grant or role was changed. The project owner must provision least-privilege auth/learner/admin/owner roles through an approved provider/admin path before the separate URL can be configured.

4. **Authenticated global uniqueness lookup.** `checkUsernameAvailable` requires a verified session (now enforced by the same CI middleware invariant as every other ISSB server function) but reads the global username namespace, not only the caller's own profile. It returns only a constrained availability boolean and no account details. This path needs a deliberately scoped database role or equivalent global-read policy before RLS is enabled.
5. **PIQ retention and account deletion.** PIQ copy now accurately states that reflection notes are saved server-side; the separate biodata worksheet, Mistake Notebook and Spaced Revision tools are browser-local. Account-scoped PIQ clear and a versioned learner JSON export are implemented and CI-verified, with API caps and missing sections disclosed. Account-wide hard deletion remains intentionally unavailable until all learner-linked foreign keys, Better Auth identity/session dependencies, audit retention and provider-backed cascade behavior are inventoried and rehearsed. No additional sensitive personal data should be collected.
6. **No full production isolation test.** Add disposable-PostgreSQL cross-account tests, role-escalation tests, private storage tests and session revocation tests.
7. **Guest/dev identity configuration.** `VITE_AUTH_ENABLED=false` selects the no-auth demo path. Confirm the effective Production setting read-only before release; never assume source defaults prove deployed settings.
8. **AI provider governance.** Coach uses server-only `XAI_API_KEY`, model `grok-4.5`, and a three-review daily DB quota. No provider key is required for offline search. Add provider configuration/retention disclosure, abuse limits and timeout handling before general AI rollout.

## Read-only deployment and database metadata
- Vercel Production `DATABASE_URL` comment describes a direct connection to the ISSB Master Prisma Postgres production database; its secret value remains undecrypted. Prisma has production-labelled connection-string entries, but exact credential mapping is not proven.
- A read-only query against the likely Production database's `public._migrations` ledger found 0001, 0002 and 0003 applied, with 0004 absent/pending. Only migration filenames and timestamps were selected; no learner tables or learner rows were queried.
- Prisma reports no automated backups for the candidate database, but a 12-hour PITR window is available. Restore was not attempted.
- A disposable Prisma Postgres task database copied the candidate Production schema (no application rows); migration 0004 was applied twice and verified. The database was deleted after the rehearsal.
- Performed a provider-backed forced-RLS smoke test on a disposable schema-only clone using the `prisma_application` role (`rolsuper=false`, `rolbypassrls=false`) and two synthetic learner profiles. With `FORCE ROW LEVEL SECURITY` and a policy based on transaction-local `app.user_id`, each identity saw only its own profile; own-row update succeeded; cross-account insert was rejected; cross-account update/delete affected zero rows; identity cleared after commit and no-identity reads saw zero profiles. The temporary database was deleted and database inventory verified. This was manual SQL through the provider tool, not the application pool/provider harness or a role-separation test.
- The rehearsal clone omitted the application's custom `_migrations` table, RLS policies and grants. It validates the additive schema and idempotence only; it is not a full permissions, data-preservation or recovery test.
- Production variables `BETTER_AUTH_SECRET`, `ISSB_OWNER_USER_IDS`, and `CRON_SECRET` exist; values were not read.
- No visible `CURRENT_AFFAIRS_SYNC_ENABLED`, `XAI_API_KEY`, or `VITE_AUTH_ENABLED` entry was returned. Source default is auth-on; verify again before release.
- Recovery runbook: [DATABASE_RECOVERY_RUNBOOK.md](./DATABASE_RECOVERY_RUNBOOK.md). It has not been exercised.

## Production auth configuration and monitoring
- Vercel Production environment metadata shows `DATABASE_URL`, `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`; the complete visible Production inventory has no `VITE_AUTH_ENABLED` override. Source code disables auth only when that value is explicitly `false`, so configuration indicates auth is enabled. This does not replace live authenticated sign-in/session QA.
- Latest Production deployment is READY on `main`, commit `dc196b56`. Vercel reported no runtime error groups in the last 24 hours. In the prior 7-day view, older deployment errors were last seen 2026-12-29; do not assume they are current errors.

## Current disposition
No secrets were read or exposed. No Production environment settings, roles, schema, migration ledger, learner records, storage permissions or sessions were changed. Only migration metadata and database role/schema metadata were read. Production security and RLS remain unverified.


## Learner account isolation update — 2027-01-01
- Account-switch UI state is now gated by the exact active user ID on Account, PIQ, Progress, Courses/catalog, course lesson progress, Study Plan/check-ins and Feedback history.
- Async completion handlers are fenced to the account that initiated the operation; Study Plan pending markers are namespaced by account ID.
- Push CI `53039634349` and PR CI `53039640057` passed tests, typecheck, production build and PGlite asset verification for the code batch.
- Current-branch Free Preview is READY, but Preview SSO prevents anonymous browser walkthrough; Academy Preview has no deployment for the latest commit. Authenticated desktop/Android QA remains open.
