# Development Progress

**Last reviewed:** 2026-12-30  
**Branch:** `issb/dual-track-redesign`  
**Latest completed feature change:** Study Plan concurrent rollback fix, commit `2a4ae1811c17ae93534b7a5c34f4117cb106f7e9`.

## Last verified
- GitHub Actions run `52780801969` completed successfully for helper/test commit `cd85f41`: tests, typecheck, build and PGlite asset check all passed.
- GitHub Actions run `52780845412` for UI integration commit `2a4ae18` completed successfully: tests, typecheck, build and PGlite asset check all passed.
- Vercel Preview for the Study Plan UI fix commit `2a4ae18` reached `READY`: https://issb-master-academy-jujolafqs-azazalishah168-5300.vercel.app (Preview only; SSO remains enabled).
- The Study Plan change now rolls back only the failed task, preserves concurrent optimistic changes to other tasks, and prevents duplicate saves to the same task while pending.
- Candidate Production database migration ledger was read-only queried: 0001–0003 applied; 0004 pending. No learner data was selected.
- Candidate database has no listed automated backups; 12-hour PITR is available. No restore was attempted.
- A schema-only rehearsal database was created and removed after discovering the custom migration ledger was not copied and the available SQL tool cannot run DDL. No migration was executed there.
- No Production schema or learner data was changed. No authenticated browser or Android test is claimed.

## Existing implementation
- ISSB dashboard, courses, lessons, practice, timed drills, verbal/non-verbal reasoning, English, maths, GK, science, ICT, WAT/TAT/SRT/SCT, interview and communication guides.
- Study plans, revision queue, mistake notebook, progress history, PIQ preparation notes, knowledge atlas, current-affairs archive/sync code and offline deterministic study search.
- Better Auth email/password, per-user server-function middleware, owner/admin allowlists, course enrolments, section controls, feedback and audit log.
- Current Affairs sync remains disabled by default until owner-controlled activation.

## In progress / blocked
- Migration 0004 production activation: BLOCKED pending exact Vercel-to-Prisma mapping, approved disposable provider-backed DDL rehearsal, PITR recovery plan and explicit owner approval.
- Phone number required at registration: NOT IMPLEMENTED.
- Complete CMS for courses/media/PDFs/exam templates: NOT IMPLEMENTED.
- Authenticated end-to-end browser and Android QA: NOT VERIFIED due preview SSO restriction.
- Production migration, Production deployment and live learner-flow verification: NOT PERFORMED.

## Track progress (scope estimates)
- ISSB: approximately 30% of the full requested Academy scope.
- CSS: approximately 5% (architecture and official-source-backed roadmap only); learner-facing CSS implementation remains locked until ISSB release gates pass.
- These are planning estimates, not test-pass or release-readiness scores. Keep track percentages separate.

## Next exact tasks
1. [x] Finalise CI and Preview verification for the Study Plan rollback fix (run `52780845412` PASS; Preview READY).
2. Resolve exact Vercel Production database connection mapping without decrypting secrets.
3. Prepare a provider-backed rehearsal path with a DDL-capable runner and PITR restore procedure.
4. Continue ISSB authenticated/mobile QA and question/source audit.
5. Maintain CSS versioned syllabus roadmap without starting learner-facing CSS implementation before the ISSB gate.
