# Development Progress

**Last reviewed:** 2026-12-30  
**Branch:** `issb/dual-track-redesign`  
**Latest verified branch commit:** `491ee8616a7357be9aa3f76c8b1f7557af8432ba`

## Last verified
- GitHub Actions run ID `52778365833` for the latest branch commit: PASS.
- Steps passed: dependency install, `npm test`, `npm run typecheck`, `npm run build`, `npm run check:pglite-assets`.
- The preceding CI run #612 / ID `52767276560` also passed all verification steps.
- Latest Vercel branch preview for commit `491ee86` is `READY`: https://issb-master-academy-eqml5kshs-azazalishah168-5300.vercel.app
- This is a Preview deployment (`target: null`), not a Production release. Preview SSO remains enabled.
- The isolated PGlite migration-chain test applies migrations 0001–0004 in order and checks legacy profile, attempt and PIQ data preservation plus the disabled Current Affairs default. This is not a provider-backed rehearsal.
- No authenticated browser or Android test is claimed.

## Existing implementation
- ISSB dashboard, courses, lessons, practice, timed drills, verbal/non-verbal reasoning, English, maths, GK, science, ICT, WAT/TAT/SRT/SCT, interview and communication guides.
- Study plans, revision queue, mistake notebook, progress history, PIQ preparation notes, knowledge atlas, current-affairs archive/sync code and offline deterministic study search.
- Better Auth email/password, per-user server-function middleware, owner/admin allowlists, course enrolments, section controls, feedback and audit log.
- Current Affairs feed scheduling/configuration work is present on the latest branch; sync remains disabled by default until owner-controlled activation.

## In progress / blocked
- Migration 0004 production activation: BLOCKED pending provider-backed non-production rehearsal, target verification, backup/restore evidence and explicit owner approval. Read-only Vercel metadata shows Production-scoped `DATABASE_URL` with a preview-only comment; target identity must be resolved first.
- Phone number required at registration: NOT IMPLEMENTED.
- Complete CMS for courses/media/PDFs/exam templates: NOT IMPLEMENTED.
- Authenticated end-to-end browser and Android QA: NOT VERIFIED due preview SSO restriction.
- Production migration, production deployment and live learner-flow verification: NOT PERFORMED.

## Track progress (scope estimates)
- ISSB: approximately 30% of the full requested Academy scope. This is a planning estimate, not a test-pass or release-readiness score.
- CSS: approximately 5% (architecture and roadmap only); learner-facing CSS implementation remains locked until ISSB release gates pass.
- Keep these percentages separate; do not count shared infrastructure as completed subject content for both tracks.

## Next exact task
Resolve the Production `DATABASE_URL` target mismatch using safe, read-only provider metadata without decrypting or changing secrets. Then obtain read-only migration history, verify backup/restore, and rehearse migrations 0001–0004 on a disposable provider-backed database. Extend feature-gate and sync-concurrency tests before any activation decision. No production connection or migration without verified target and explicit approval.
