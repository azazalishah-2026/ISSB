# Pakistan Aspirants Academy — Project Master Plan

**Repository:** `azazalishah-2026/ISSB`  
**Active branch:** `issb/dual-track-redesign`  
**Latest verified branch commit:** `491ee8616a7357be9aa3f76c8b1f7557af8432ba`  
**Last verified CI:** run ID `52778365833` — PASS  
**Latest branch Preview:** READY (Preview only; not Production)

## Product direction
Evolve the existing ISSB Master Academy into Pakistan Aspirants Academy without replacing its React/TanStack/TypeScript architecture or discarding learner data. Tagline: **Prepare Better. Perform Better. Achieve More.**

## Architecture to preserve
- React 19, TanStack Start/Router, TypeScript, Tailwind, Vite/Nitro.
- Better Auth, server-side TanStack functions, PostgreSQL with isolated PGlite preview/development fallback.
- Existing migrations 0001–0004, practice banks, course data, study plans, revision queue, current affairs, offline search and admin controls.
- Shared account; ISSB and CSS are separate tracks. ISSB is active; CSS learner-facing implementation remains locked until ISSB release gates pass.
- Vercel deployment and GitHub Actions CI.

## Non-negotiable safeguards
- Never edit or reorder applied migrations 0001–0003.
- Never apply 0004 to production without verified target, backup/restore, non-production rehearsal and explicit approval.
- Never expose secrets, weaken preview SSO, bypass quotas, or make unapproved paid-service changes.
- Preserve learner progress and keep all private data scoped to the authenticated user.
- Use original/licensed content and cite official sources for volatile rules and dates.
- Mark features complete only after tests and the relevant user flow are verified.

## Ordered roadmap
1. **Phase 0 — Audit:** repository, architecture, database/migrations, auth, admin, deployment and feature inventory.
2. **Phase 1 — Existing priority:** migration 0004 safety rehearsal and security review; fix current application failures; verify existing flows.
3. **Phase 2 — Brand/design system:** identity, responsive UI, accessible interaction and themes.
4. **Phase 3 — Identity/security:** phone registration, protected guest boundaries, account lifecycle and admin controls.
5. **Phase 4 — ISSB:** finish content, practice, psychology, communication, interview, biodata, study progress and admin workflows.
6. **Phase 5 — CSS:** independent year-versioned syllabus and writing/test environment, after ISSB gates.
7. **Phase 6 — National exams:** reusable but examination-specific templates.
8. **Phase 7 — Knowledge library:** Pakistan/world knowledge, Islamic studies, science and sourced current affairs.
9. **Phase 8 — Media/PDF:** rights-cleared media CMS, private document access and honest offline support.
10. **Phase 9 — Alerts/tracker:** verified deadlines, preferences and editable application journey.
11. **Phase 10 — AI:** source-grounded tutor, optional providers, secure keys, quotas and fallbacks.
12. **Phase 11 — Release:** functional, security, accessibility, mobile, performance and deployment verification.

## Track progress (scope estimates)
- ISSB: approximately 30% of the complete requested Academy scope.
- CSS: approximately 5% (architecture and roadmap only).
- These are planning estimates, not test-pass rates or release-readiness scores. Keep track percentages separate.

## Current release stance
Latest branch CI is green and its Preview is READY. Preview builds are not production releases. Production database state for migration 0004 is unverified and must remain unchanged until the Production-scoped `DATABASE_URL` target mismatch is resolved, provider-backed rehearsal and backup/restore are evidenced, and explicit owner approval is recorded. See the migration, security, progress and release documents in this folder.
