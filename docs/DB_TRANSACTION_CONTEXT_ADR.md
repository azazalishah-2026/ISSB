# Database Transaction Context — Architecture Decision Record

**Status:** Partially implemented in application code; provider-backed verification and Production rollout are not approved.
**Date:** 2026-12-31
**Scope:** Safe request-scoped database identity before any PostgreSQL RLS rollout.

## Context verified from source

- `src/lib/db.ts` creates one process-wide node-postgres `Pool` and retains the pool-level `Sql` wrapper for legacy/public paths. It now also exposes `withUserTransaction` and `withDatabaseTransaction`, which execute callback queries through a transaction-bound SQL object backed by one checked-out `PoolClient` on PostgreSQL, or a PGlite transaction callback on the embedded backend.
- `src/lib/auth/middleware.ts` calls `requireUserId(context.bearerToken)` and places the verified ID in server-function context as `context.userId`.
- `src/lib/auth/server.ts` creates a separate Better Auth `Pool`; it can use optional `BETTER_AUTH_DATABASE_URL` and otherwise falls back to `DATABASE_URL`. No separate auth role or Production URL has been provisioned.
- Twenty centralized learner handlers now execute inside `withUserTransaction(context.userId, ...)`; a repository-wide source-pattern audit covers known server-function declarations and database entry points, but generated/runtime mechanisms and an exhaustive query-to-table privilege inventory remain open.
- The Production role audit found broad `pg_read_all_data` / `pg_write_all_data` memberships and RLS disabled on all 20 public tables. No role or policy changes are authorised by this ADR.

## Decision

Do not enable RLS or change Production grants until all protected application queries can run through a transaction-scoped identity boundary and Better Auth has a separately tested database access design.

The implemented server-only transaction callback must:

1. On PostgreSQL, checks out one `PoolClient` from the application pool; on PGlite, uses its transaction callback.
2. Starts a transaction on that same transaction client.
3. Sets identity using parameterised `SELECT set_config('app.user_id', $1, true)` on that same client. The third argument makes the setting transaction-local.
4. Executes every protected query through a transaction-bound SQL object backed by that same client; it must not call `pool.query()` internally.
5. Commits on success; rolls back on every thrown error; always releases the PostgreSQL client. PGlite owns commit/rollback inside its transaction callback.
6. Rejects missing/empty verified identity for learner-scoped operations.
7. Does not accept identity, role, owner, or admin claims from request payloads.

A transaction callback must not silently fall back to the pool-level query runner. Nested transaction behavior must be explicit (reject nested calls initially, unless savepoint semantics are designed and tested).

## Required migration path

### Stage 1 — Inventory and compatibility
- Enumerate every server function and route that reads or writes learner-owned data.
- Record its auth middleware, verified identity source, tables touched, and whether every query constrains ownership.
- Separate public catalogue reads, cron jobs, Better Auth operations, owner/admin operations, and learner operations.
- Keep the existing query API unchanged while introducing the transaction API; migrate call sites incrementally.

### Stage 2 — Transaction implementation and tests
- [x] Add a transaction-bound SQL interface with parameterised tagged-template and `.query()` methods.
- [x] Add PostgreSQL helper unit tests for same-client identity/query ordering, rollback, identity-setting failure, missing identity, BEGIN failure and client release.
- [x] Add PGlite integration tests for local identity reset after commit and concurrent synthetic learner contexts.
- [x] Implement optional provider-backed PostgreSQL harness for transaction-local setting reset on PoolClient reuse, RLS isolation, rollback and concurrent-user isolation (CI `52844619633`; provider execution skipped without an isolated DB URL).
- [ ] Execute the provider harness against a disposable PostgreSQL database and record the actual result. Ordinary CI compiles the opt-in harness but skips provider execution without `ISSB_TEST_DATABASE_URL`.
- Add tests using a real PostgreSQL-compatible test database for commit, rollback, exception handling, client release, and transaction-local setting reset after connection reuse.
- Run two concurrent synthetic users through a deliberately constrained pool (one or two connections); prove identities never cross.
- Test missing identity, empty identity, nested transaction rejection, and failure while setting identity.
- Verify all queries in a protected transaction use the checked-out client, not the pool.

### Stage 3 — Better Auth and least privilege
- Keep Better Auth's separate pool explicit in the design. The optional server-only `BETTER_AUTH_DATABASE_URL` precedence/fallback is implemented and unit-tested; the dedicated role and provider-backed auth workflow tests remain pending.
- Capture actual Better Auth query needs for sign-up, sign-in, session lookup/refresh/revoke, account linking, verification and recovery.
- Create distinct migration, learner-runtime, auth-runtime, cron and owner/admin responsibilities only after required grants are evidenced.
- Remove broad all-data role memberships only in an isolated rehearsal after complete app and auth tests pass.

### Stage 4 — RLS policy rehearsal
- Use a disposable provider-backed database with synthetic learners only.
- Test cross-account SELECT, INSERT, UPDATE and DELETE for every learner-owned table.
- Test public course reads, feature-control reads, admin audit restrictions, recovery flows and cron sync.
- Apply the full migration chain, validate rollback, then repeat concurrency and connection-reuse tests.
- Obtain explicit owner approval before any Production role, grant, policy, migration or connection change.

## Release blockers

- No verified exhaustive query-to-table ownership/privilege inventory, and admin/owner/cron pool routing is not yet implemented.
- A transaction-bound helper supports both node-postgres PoolClient and PGlite transaction callbacks. Twenty centralized learner handlers in `src/lib/issb/api.ts` use the wrapper. PostgreSQL mocked-Pool unit tests and PGlite transaction-context tests pass; the opt-in provider harness is present but has not executed against a disposable URL, so real PostgreSQL pool-reuse/concurrency/RLS verification remains open.
- No cross-account integration tests against PostgreSQL RLS.
- No separated Better Auth runtime role, and no dedicated admin/owner or cron pool routing.
- Production role has broad global read/write memberships.
- RLS remains disabled on all 20 public tables.

## Safety rules

- Never use session-wide `SET app.user_id` with pooled connections.
- Never enable RLS before all relevant queries use the verified transaction context.
- Never use a client-supplied user ID or admin flag as database identity.
- Never change Production grants, policies, schema, or connection strings as part of this design-only step.


## Provider-backed verification harness

The optional test `src/lib/db-transaction.provider.test.ts` exercises a disposable PostgreSQL database with a non-superuser, non-`BYPASSRLS` role. It creates a uniquely named temporary schema, synthetic learner rows and a forced-RLS policy, then verifies pool-size-one connection reuse and identity reset, rollback, and concurrent isolation on a two-connection pool. The schema is dropped in a `finally` cleanup path.

Run only against a disposable test database, never Production:

```sh
ISSB_RUN_PROVIDER_DB_TESTS=true ISSB_TEST_DATABASE_URL='postgres://…' npm test
```

The harness also invokes the actual scripts/migrate.mjs runner against a second isolated schema, checks the four migration-ledger rows and safe Current Affairs default, then invokes it again to verify the runner reports the database up to date. The ordinary CI run intentionally skips this provider test when the explicit opt-in flag and isolated database URL are absent. A passing CI run therefore verifies compilation and the rest of the suite, **not** provider-backed isolation. The provider test remains an open release gate until it has actually executed against an isolated PostgreSQL database.
