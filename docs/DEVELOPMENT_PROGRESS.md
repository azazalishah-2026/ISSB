# Development Progress

**Last reviewed:** 2026-12-30  
**Branch:** `issb/dual-track-redesign`  
**Latest feature commit with full CI:** `491ee8616a7357be9aa3f76c8b1f7557af8432ba`  
**Subsequent commits:** documentation-only audit updates.

## Last verified
- GitHub Actions run ID `52778365833` for feature commit `491ee86`: PASS.
- Steps passed: dependency install, `npm test`, `npm run typecheck`, `npm run build`, `npm run check:pglite-assets`.
- Latest feature Preview for commit `491ee86` reached `READY`: https://issb-master-academy-eqml5kshs-azazalishah168-5300.vercel.app
- This is a Preview deployment, not a Production release. Preview SSO remains enabled.
- Read-only Prisma inventory identified the likely ISSB Master production database, its `main` production branch, and a named production connection string. Exact mapping to Vercel's secret `DATABASE_URL` remains unverified because the value was not decrypted.
- The candidate database has no listed automated backups; a 12-hour PITR window is available. No restore was attempted.
- The isolated PGlite migration-chain test applies migrations 0001–0004 and checks legacy profile, attempt and PIQ preservation plus the disabled Current Affairs default. This is not a provider-backed rehearsal.
- No production DB query, migration, authenticated browser test or Android test is claimed.

## Existing implementation
- ISSB dashboard, courses, lessons, practice, timed drills, verbal/non-verbal reasoning, English, maths, GK, science, ICT, WAT/TAT/SRT/SCT, interview and communication guides.
- Study plans, revision queue, mistake notebook, progress history, PIQ preparation notes, knowledge atlas, current-affairs archive/sync code and offline deterministic study search.
- Better Auth email/password, per-user server-function middleware, owner/admin allowlists, course enrolments, section controls, feedback and audit log.
- Current Affairs feed scheduling/configuration is present; sync remains disabled by default until owner-controlled activation.

## In progress / blocked
- Migration 0004 production activation: BLOCKED pending exact Vercel-to-Prisma connection mapping, migration history, backup/restore plan, disposable provider-backed rehearsal and explicit owner approval.
- Phone number required at registration: NOT IMPLEMENTED.
- Complete CMS for courses/media/PDFs/exam templates: NOT IMPLEMENTED.
- Authenticated end-to-end browser and Android QA: NOT VERIFIED due preview SSO restriction.
- Production migration, production deployment and live learner-flow verification: NOT PERFORMED.

## Track progress (scope estimates)
- ISSB: approximately 30% of the full requested Academy scope.
- CSS: approximately 5% (architecture and roadmap only); learner-facing CSS implementation remains locked until ISSB release gates pass.
- These are planning estimates, not test-pass or release-readiness scores. Keep track percentages separate.

## Next exact task
Confirm the exact Vercel `DATABASE_URL` to Prisma production connection mapping without disclosing credentials, then obtain approved read-only `_migrations` evidence. Document the PITR recovery procedure, rehearse migrations 0001–0004 on a disposable provider-backed database, and test Current Affairs retry/concurrency behaviour. No production query or migration without explicit approval.
