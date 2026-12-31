# Learner Data Export and Retention Boundaries

## Export available in the learner workspace

The Progress page offers a user-initiated JSON copy. It is assembled through authenticated learner APIs and the current browser's user-scoped local storage keys. It does not use a database-wide query or an administrative credential.

Included when the corresponding section is available:

- Learner profile fields exposed by `getMe`: email, username, full name, city and preferred service.
- Practice attempts, including saved detail/question-result payloads. The current learner API returns at most the latest 100 attempts.
- Physical/activity log, at most the latest 40 entries.
- PIQ reflection payload.
- Active study plan and its check-ins.
- Courses visible to the learner and lesson progress for courses marked enrolled.
- Submitted feedback, at most the latest 30 entries.
- This browser's user-scoped Mistake Notebook, Spaced Revision queue and ISSB biodata practice worksheet.

The export marks failed sections and includes its record limits. A full result set at a limit is flagged as potentially truncated. Local-only records are included only from the browser where the export is requested.

## Explicitly excluded

- Passwords, authentication secrets, session tokens, cookies and server environment variables.
- Other learners' records, admin/owner audit records, internal moderation data and system/cron records.
- Data not exposed by the learner APIs, including any rows beyond the documented API limits and records in non-visible course contexts.

The JSON file is a convenient learner copy, not a database backup or a legally complete account archive. Keep the downloaded file private.

## Existing clear controls

- PIQ's **Clear saved notes** action replaces the user's saved payload with an empty JSON object through the authenticated learner API. The PIQ row remains; this is not a database row deletion.
- Mistake Notebook, Spaced Revision and the biodata worksheet each provide browser-local clear controls for their own user-scoped local storage key.
- Clearing browser site data may also remove those local-only records.

## Account-wide deletion is not implemented

There is no account-wide deletion control or server function. Do not implement a learner hard-delete based only on the visible UI/API list. Before offering account deletion, complete and review:

1. A current foreign-key and cascade inventory for all learner-linked tables and Better Auth identity/session/account tables.
2. Retention requirements for feedback, security events and admin audit records.
3. A provider-backed rehearsal on a disposable database containing synthetic accounts and linked rows.
4. A verified identity/re-authentication flow, clear consequences, confirmation and rollback/recovery design.
5. Tests proving deletion cannot affect another learner, owner/admin records or shared course content.

Until those gates are complete, preserve records and expose only the scoped clear controls described above. Production schema, role, RLS and deletion changes require separate explicit owner approval.

## Verification

The export model has unit tests for versioning, included records, unavailable sections and bounded-result disclosure. CI must pass tests, typecheck, production build and PGlite asset verification before the export is treated as release-ready.
