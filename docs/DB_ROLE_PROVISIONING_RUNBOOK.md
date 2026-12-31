# Database Role Provisioning Runbook

**Status:** Preparation only. No role, grant, connection string, schema, policy, or Production setting was changed.
**Reviewed:** 2026-12-31

## Why this is blocked

The current Production application role, `prisma_application`, is not a superuser and does not have `BYPASSRLS`, but it inherits PostgreSQL's `pg_read_all_data` and `pg_write_all_data` memberships. RLS is disabled on the 20 inspected public tables. This is not a least-privilege boundary.

The connected Prisma SQL workflow rejected a disposable `GRANT` with `restricted superuser cannot grant or revoke privileges`. No role-management action is exposed through the connected provider tools. Do not work around this by attempting grants against Production or by sharing credentials in chat.

## Important application prerequisite

**Do not provision or switch Production connection strings yet.** The application currently has:
- one shared learner/application pool in `src/lib/db.ts`;
- one optional separate Better Auth pool in `src/lib/auth/server.ts`;
- no separately routed admin/owner or cron pool.

The `BETTER_AUTH_DATABASE_URL` seam exists, but it does not itself establish a secure boundary. A dedicated auth URL must point to the same database and intended schema, and its role must be restricted to the exact Better Auth tables and operations after its query requirements are tested.

Before any Production role switch, implement and test server-only pool routing for learner, auth, admin/owner, cron and migration responsibilities. The current identity-free admin transaction helper provides atomicity only; it is not a role boundary. Never give an ordinary learner request an admin/owner connection.

## Target responsibility matrix

| Responsibility | Intended access | Must not receive |
|---|---|---|
| Migration | DDL and migration ledger, used only by controlled migration workflow | Web runtime use |
| Better Auth | Required operations on `user`, `session`, `account`, `verification` after query audit | Learner, PIQ, admin-audit or feature-control broad access |
| Learner runtime | Minimum required learner-owned table operations, with transaction-local verified identity and RLS | Global all-data memberships, migration DDL, owner/admin writes |
| Admin/owner | Explicitly authorised admin/owner operations and audit writes; preferably separate least-privilege capabilities | General use by learner requests |
| Cron | Only the tables/operations required by the authenticated Current Affairs sync route | Auth tables, learner-private data, migration DDL |

The exact grants must be generated from a complete query-to-table inventory and validated against the real app workflows. Do not apply a blanket grant on all current and future tables.

## Owner/provider-admin actions — only after application prerequisites pass

1. Use the provider's supported project-admin role-management interface or a provider-admin session. Do not use the restricted application SQL role to attempt role creation or grants.
2. In a disposable database first, create distinct non-login capability roles and narrowly scoped login/runtime roles for the responsibility matrix above. Use provider-generated connection credentials; do not paste credentials into issues, source code, or chat.
3. Ensure runtime roles are not members of `pg_read_all_data`, `pg_write_all_data`, or the migration role. Confirm they are not superusers and do not have `BYPASSRLS`.
4. Grant schema `USAGE` and only the table/sequence/function privileges required by the audited query inventory. Keep migration ledger and DDL privileges exclusive to the migration workflow.
5. Configure the app's dedicated auth connection only after Better Auth's real sign-up, sign-in, session, account-link, verification and recovery operations pass with the auth role.
6. Configure learner, admin/owner and cron pool routing only after their integration tests pass. Keep each connection server-only and prevent client-controlled role selection.
7. Re-run effective-privilege and role-membership queries, then the full synthetic-account application provider harness, including pool-size-one reuse, concurrency, rollback, RLS and migration-runner checks.
8. Review every RLS policy against the query inventory. Confirm cross-account SELECT/INSERT/UPDATE/DELETE denial on every learner-owned table, public course reads, admin/owner operations, recovery and Current Affairs cron behavior.
9. Obtain explicit owner approval and schedule a controlled rollout with a tested rollback plan. Production migration, role changes, grants, policies and environment changes are separate approval gates.

## Evidence to return to the engineering checklist

- Provider-admin role and membership inventory (role names only; never credentials).
- Effective table/schema/sequence/function privileges for every runtime role.
- Proof that no runtime role is superuser, has `BYPASSRLS`, or inherits global all-data roles.
- Successful disposable-database app provider test output for each role.
- Authenticated app smoke-test results and query-to-table inventory revision.
- Approved rollback steps and explicit Production change approval.

## Current disposition

Blocked pending (a) application pool routing and complete query/privilege inventory, and (b) provider-admin capability to provision roles in a disposable environment. No Production changes are authorised by this runbook.
