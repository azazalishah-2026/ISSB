# ISSB Master — security and deployment checklist

## Authentication and profile identity

The learner signs in with email and password. Registration requires a real name plus a unique username (3–20 letters, numbers or underscores, beginning with a letter). The server enforces username uniqueness with a case-insensitive unique index; a client-side availability check is only a convenience, not the final protection.

Email verification and password-reset email delivery are not configured in this source bundle. Before public launch, connect a trusted mail provider and configure Better Auth verification and reset flows. Until then, operate with a controlled test group. Signed-in users can change their password through Account. Support staff must never request, view or set a user's password.

## Owner and support access

- Set `ISSB_OWNER_USER_IDS` to exact Better Auth user IDs in server-only deployment environment settings.
- Set `ISSB_ADMIN_USER_IDS` only for support staff who need the restricted review console.
- Owners inherit admin access. Only owners can suspend/restore accounts, assign/revoke individual course access, publish courses and lock/unlock sections.
- Support admins can inspect the support overview and review feedback, but cannot perform owner-only actions.
- Privileged mutations are checked again in server functions and written to `admin_audit_log`.
- The owner account cannot suspend itself or revoke its own owner course access.
- There is no shared master password and no role can be granted by a public form or by changing client state.

First owner provisioning: create the owner's account, copy their account reference from the Account page, add that exact ID to `ISSB_OWNER_USER_IDS`, then redeploy. Keep the allowlist private and review it periodically.

## Learner data

Study plans, course progress, practice attempts, profile records, and feedback are scoped to the authenticated user. PIQ notes are for general reflection only. The UI warns users not to enter CNICs, dates of birth, home addresses, phone numbers, family income, passwords or other people's private data. The activity journal is a simple duration log, not a fitness target or medical tool.

## Section locks and course assignment

The owner can disable supported sections through `feature_controls`. The UI hides locked sections and server-side write operations also check relevant feature flags. Read-only account/progress summaries remain available where required for the app shell. Courses can be public/self-enrollable or private/owner-assigned. Lesson progress is scoped to the learner and course. No payment gateway or billing operation is included.

## API and secrets

The Owner API Centre displays only whether server integrations are configured. Secret values are never sent to the client. Use server-only `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, optional `XAI_API_KEY`, and deployment-provided OAuth broker values. Never use `VITE_` for secrets. The AI coach is optional and limited to three server-side requests per user per day; if no key is configured, all non-AI learning features remain available.

## Database migrations

Migration `0003_academy_accounts_courses.sql` is additive. It allows legacy nullable phone/recovery fields, copies account email into profiles where possible, enforces case-insensitive username uniqueness, and adds courses/enrolments, feature controls, feedback/audit tables, study plans and lesson progress. It does not delete existing learner rows.

The production build does not run migrations. Database changes are an explicit `npm run db:migrate` operation. Before deployment:

1. Confirm the exact PostgreSQL provider, project and branch.
2. Take a backup or branch snapshot.
3. Review the complete pending migration list and SQL against that target.
4. Run migration on a non-production branch first and verify the schema/read-write paths.
5. Only then configure production `DATABASE_URL` and deploy.

Production requires `DATABASE_URL`; the server fails closed when it is missing. Do not use the PGLite fallback as persistent production storage. It is an in-process preview database and resets when that process restarts.

## Public launch requirements

- Configure email verification and password-reset delivery.
- Provision the owner by user ID; keep support IDs separate.
- Confirm database backups, migration status and server-only environment variables.
- Run the complete test, typecheck, lint, production build and browser/device smoke test suites.
- Keep ads, payment collection and automatic billing disabled in the free build.
- Follow the current official ISSB call letter and candidate guidance. This app is an independent practice aid, not an official ISSB service or selection predictor.
