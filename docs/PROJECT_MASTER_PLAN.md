# Pakistan Aspirants Academy — Project Master Plan

**Repository:** `azazalishah-2026/ISSB`  
**Active branch:** `issb/dual-track-redesign`  
**Latest completed feature change:** Study Plan concurrent rollback fix, commit `2a4ae1811c17ae93534b7a5c34f4117cb106f7e9`  
**CI for feature commit:** run `52780845412` — PASS  
**Preview status:** Study Plan feature deployment for commit `2a4ae18` reached READY: https://issb-master-academy-jujolafqs-azazalishah168-5300.vercel.app (Preview only; not Production).

## Product direction
Evolve the existing ISSB Master Academy into Pakistan Aspirants Academy without replacing its React/TanStack/TypeScript architecture or discarding learner data. Tagline: **Prepare Better. Perform Better. Achieve More.**

## Architecture to preserve
- React 19, TanStack Start/Router, TypeScript, Tailwind, Vite/Nitro.
- Better Auth, server-side TanStack functions, PostgreSQL with isolated PGlite preview/development fallback. A PostgreSQL-only transaction-scoped identity helper now exists; learner call sites and provider-backed RLS verification remain pending.
- Existing migrations 0001–0004, practice banks, course data, study plans, revision queue, current affairs, offline search and admin controls.
- Shared account; ISSB and CSS are separate tracks. ISSB is active; CSS learner-facing implementation remains locked until ISSB release gates pass.
- Vercel deployment and GitHub Actions CI.

## Non-negotiable safeguards
- Never edit or reorder applied migrations 0001–0003.
- Never apply 0004 to Production without exact target confirmation, documented recovery, disposable provider-backed rehearsal and explicit owner approval.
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
6. **Phase 5 — CSS:** independent year-versioned syllabus and writing/test environment, after ISSB gates. See `docs/CSS_TRACK_ROADMAP.md`.
7. **Phase 6 — National exams:** reusable but examination-specific templates.
8. **Phase 7 — Knowledge library:** Pakistan/world knowledge, Islamic studies, science and sourced current affairs.
9. **Phase 8 — Media/PDF:** rights-cleared media CMS, private document access and honest offline support.
10. **Phase 9 — Alerts/tracker:** verified deadlines, preferences and editable application journey.
11. **Phase 10 — AI:** source-grounded tutor, optional providers, secure keys, quotas and fallbacks.
12. **Phase 11 — Release:** functional, security, accessibility, mobile, performance and deployment verification.

## Track progress (scope estimates)
- ISSB: approximately 33% of the complete requested Academy scope (planning estimate; database isolation and authenticated release gates remain open).
- CSS: approximately 5% (architecture and official-source-backed roadmap only).
- These are planning estimates, not test-pass rates or release-readiness scores. Keep track percentages separate.

## Current release stance
Read-only query of the likely Production database's `public._migrations` ledger found 0001–0003 applied and 0004 pending. Exact mapping to Vercel's encrypted `DATABASE_URL` remains unproven. No automated backups were listed; a 12-hour PITR window is available, but restore was not tested. A provider-backed blank-schema SQL rehearsal of migrations 0001–0004 and a separate forced-RLS smoke test on synthetic data have passed in disposable databases, which were deleted afterward. The actual application provider harness, pool/concurrency isolation, recovery rehearsal, grants/role separation and Production mapping remain outstanding; no Production schema or learner data was changed. See `docs/DATABASE_MIGRATION_STATUS.md`, `docs/SECURITY_AUDIT.md`, `docs/DEVELOPMENT_PROGRESS.md` and `docs/RELEASE_CHECKLIST.md`.
