# Development Progress

**Last reviewed:** 2026-12-31  
**Branch:** `issb/dual-track-redesign`  
**Latest verified code:** Current Affairs lease-fenced article and AI-summary writes, commit `06f3abd854898f458f5aa69d51f1365530291386`; stale-worker integration test commit `3053b1b717b9936e13b00fa05bcc83934b531424`.

## Last verified
- GitHub Actions run `52793034785` passed tests, TypeScript typecheck, production build and PGlite asset check for the lease-fenced source change.
- GitHub Actions run `52793106740` passed the new stale-worker data-write integration tests, typecheck, production build and PGlite asset check.
- GitHub Actions run `52793308968` passed the documentation update checks.
- Current Affairs sync now locks and checks the active lease row before article upserts and AI-summary writes; a worker whose lease was replaced cannot persist those changes.
- Integration coverage verifies only one concurrent daily lease claimant wins, stale lease takeover works, the previous worker cannot finish the new lease, and the expired worker cannot save feed articles or AI summaries.
- Study Plan rollback fix passed CI run `52780845412`; Preview reached READY: https://issb-master-academy-jujolafqs-azazalishah168-5300.vercel.app (Preview only; SSO remains enabled).
- Candidate Production `public._migrations` ledger was read-only queried: 0001–0003 applied; 0004 pending. No learner data was selected.
- A disposable Prisma Postgres task database cloned the candidate Production schema (78 schema statements, no application rows). Migration 0004 was applied twice successfully. Verification found 17 article columns, 8 sync-run columns, both feed indexes and the unique/primary-key indexes; Current Affairs feature control remained disabled with its awaiting-owner message.
- The disposable rehearsal database was deleted and a subsequent database inventory confirmed no task database remains.
- Rehearsal limitation: task database did not include the application's custom `_migrations` ledger, learner rows, RLS policies or grants. This validated migration 0004 against a provider-backed copy of the 0003 schema and its idempotence, not a full blank-database chain, data-preservation rehearsal or permissions test.
- Prisma reports no automated backups listed and a 12-hour PITR window. Restore was not attempted or verified.
- Vercel Production `DATABASE_URL` metadata comment names the ISSB Master Prisma Postgres database. Prisma connection-string names include production-labelled entries, but exact credential-to-connection mapping is not proven without exposing or safely validating the secret.
- No Production schema, migration ledger, learner data, environment settings or feature flags were changed. Authenticated browser and Android QA are not claimed.

## Existing implementation
- ISSB dashboard, courses, lessons, practice, timed drills, verbal/non-verbal reasoning, English, maths, GK, science, ICT, WAT/TAT/SRT/SCT, interview and communication guides.
- Study plans, revision queue, mistake notebook, progress history, PIQ preparation notes, knowledge atlas, current-affairs archive/sync code and offline deterministic study search.
- Better Auth email/password, per-user server-function middleware, owner/admin allowlists, course enrolments, section controls, feedback and audit log.
- Current Affairs sync remains disabled by default until owner-controlled activation.

## In progress / blocked
- Migration 0004 production activation: BLOCKED pending exact Vercel-to-Prisma connection mapping, PITR restore procedure, review of omitted RLS/grants, explicit owner approval and a controlled production change plan.
- Phone number required at registration: NOT IMPLEMENTED.
- Complete CMS for courses/media/PDFs/exam templates: NOT IMPLEMENTED.
- Authenticated end-to-end browser and Android QA: NOT VERIFIED due preview SSO restriction.
- Production migration, Production deployment and live learner-flow verification: NOT PERFORMED.

## Track progress (scope estimates)
- ISSB: approximately 30% of the full requested Academy scope.
- CSS: approximately 5% (architecture and official-source-backed roadmap only); learner-facing CSS implementation remains locked until ISSB release gates pass.
- These are planning estimates, not test-pass or release-readiness scores. Keep track percentages separate.

## Next exact tasks
1. [x] Finalise Study Plan rollback helper/UI CI and Preview verification.
2. [x] Add and pass Current Affairs lease concurrency and stale-worker data-write fencing tests (runs `52781394137`, `52793106740` PASS).
3. [x] Rehearse migration 0004 twice on a disposable provider-backed clone of the 0003 schema; verify disabled flag and delete the rehearsal database.
4. [ ] Resolve exact Vercel Production database connection mapping without decrypting or exposing credentials.
5. [x] Document PITR restore procedure in `docs/DATABASE_RECOVERY_RUNBOOK.md`; [ ] exercise recovery on a non-production dataset and review production RLS/grants differences.
6. [ ] Continue ISSB authenticated/mobile QA and question/source audit.
7. [ ] Maintain CSS versioned syllabus roadmap without starting learner-facing CSS implementation before the ISSB gate.
