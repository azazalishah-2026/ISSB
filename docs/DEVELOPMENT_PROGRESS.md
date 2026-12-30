# Development Progress

**Last reviewed:** 2026-12-30  
**Branch:** `issb/dual-track-redesign`  
**Head:** `06c3f84ec95a50070794e0acef8a336f906b7d3e`

## Last verified
- GitHub Actions CI run #607 / ID `52766608027`: PASS.
- Steps passed: dependency install, `npm test`, `npm run typecheck`, `npm run build`, `npm run check:pglite-assets`.
- New in-memory PGlite test applies migrations 0001–0004 in order and checks that legacy profile, attempt and PIQ data remain present and that Current Affairs remains owner-locked.
- Vercel Preview for commit `06c3f84` reached READY; docs commit `b98c31a` also reached READY. Preview SSO remains enabled.
- Preview SSO remains enabled. No authenticated browser or Android test is claimed.

## Existing implementation
- ISSB dashboard, courses, lessons, practice, timed drills, verbal/non-verbal reasoning, English, maths, GK, science, ICT, WAT/TAT/SRT/SCT, interview and communication guides.
- Study plans, revision queue, mistake notebook, progress history, PIQ preparation notes, knowledge atlas, current-affairs archive/sync code and offline deterministic study search.
- Better Auth email/password, per-user server-function middleware, owner/admin allowlists, course enrolments, section controls, feedback and audit log.

## In progress / blocked
- Migration 0004 production activation: BLOCKED pending provider-backed non-production rehearsal, target verification, backup/restore evidence and explicit owner approval. Read-only Vercel metadata shows Production-scoped `DATABASE_URL` with a preview-only comment; target identity must be resolved first.
- Phone number required at registration: NOT IMPLEMENTED.
- Complete CMS for courses/media/PDFs/exam templates: NOT IMPLEMENTED.
- Authenticated end-to-end browser and Android QA: NOT VERIFIED due preview SSO restriction.
- Production migration, production deployment and live learner-flow verification: NOT PERFORMED.

## Next exact task
Prepare a disposable provider-backed rehearsal plan for migrations 0001–0004 and gather read-only evidence of the target database and migration history. Do not connect to or mutate production without explicit approval. Extend migration 0004 security tests for feature-flag fail-closed behaviour and sync concurrency before any activation decision.
