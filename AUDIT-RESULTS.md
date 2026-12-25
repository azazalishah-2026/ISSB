# ISSB Master — all-in-one redesign audit

## Scope and source boundaries

- The uploaded `grok-workspace.zip` is the full React 19 / TanStack Start application.
- The connected GitHub repository's `main` branch is a different, older single-file static HTML app. It has not been overwritten by this working copy.
- The Softonic app listing and Scribd guide were used only to identify broad study-area coverage. No book pages, proprietary explanations, screenshots, or question sets were copied. Lessons and MCQs in `src/data/academy.ts`, `src/data/manual.ts`, and `src/data/bank.ts` are original practice material.
- Official ISSB instructions remain the authority for the current candidate process; this independent practice app is not an official ISSB product and does not predict selection.

## Product changes in this working copy

1. Reworked the application shell into a responsive dark academy interface with grouped desktop navigation and a compact mobile navigation.
2. Rebuilt the dashboard, practice centre, study library, knowledge atlas, course catalog, course lesson pages, study planner, progress page, account page, feedback inbox, activity journal, PIQ reflection notebook, API centre, and owner/support console.
3. Added a searchable reference library for countries/capitals, oceans/seas/waterways, Pakistan affairs/geography, world geography, international organisations, everyday science, Islamiyat, English/mathematics, Pakistan civics, Armed Forces awareness, and ICT/digital literacy.
4. Added original question sets and topic explanations, plus eight structured course curricula.
5. Added per-account course enrolment and lesson progress, 7/14/30-day study plans, task check-ins, practice history, and feedback.
6. Added owner-only controls for account suspension/restoration, course publishing, one-user course assignment/revocation, section locks, feedback review, and audit history.
7. Changed owner/support privilege checks to exact server-side user ID allowlists. No shared master password or client-side promotion exists.
8. Replaced phone-password sign-in with email/password registration, real name, and case-insensitive unique username.
9. Removed the bundled preview OAuth client secret; optional Google/X federation now requires deployment-owned server credentials. Email/password remains enabled by default.
10. Removed ad and paid-plan concepts from the full-stack working copy. No checkout, payment collection, subscriptions or automatic billing are included.
11. Replaced performance targets and obstacle practice instructions with balanced activity logging and supervised-only assessment safety notes.
12. Reworked the migration additively: accounts, courses, enrolments, feature controls, feedback/audit, study-plan check-ins and course progress. No existing learner rows are deleted.
13. Added the official ISSB educational documentary and current candidate-guidelines links to the learning library.
14. Separated the production build from database migrations so a normal Vercel build cannot silently mutate a configured Neon database.
15. Updated README and security/deployment setup instructions, including owner provisioning and migration safeguards.

## Verification completed

- `node --test 'scripts/**/*.test.mjs'`: **197/197 passed**.
- `node --experimental-strip-types --test src/lib/issb/admin.test.ts`: **2/2 passed**.
- TypeScript syntax transpilation: **77 source files, 0 syntax diagnostics**.
- Relative/alias import scan: **77 source files, 0 missing imports**.
- Static checks verified no ad-network script/ad placeholders, no payment UI, no browser-side Gemini key integration, no old personal identity defaults, and closed HTML-free source files where applicable.

## Verification not completed

- Full TypeScript semantic check did not run: the environment lacks installed `@types/node` and `vite/client`.
- `npm ci --ignore-scripts --no-audit --no-fund` timed out in this runtime; therefore `npm test` (including dependency-backed TypeScript tests), lint, production build, and browser/device smoke tests are not verified.
- No Neon connection was available to inspect the requested project/branch. No database migration was run.
- No full-stack Vercel deployment was created. The previously existing `issb-master-free.vercel.app` deployment is the older static HTML build, not this full-stack working copy.
- The full-stack source has not been committed to the GitHub repository in this turn. It is packaged as a separate source bundle for review.

## Launch blockers and sequence

1. Install dependencies in a network-enabled environment and pass full test, typecheck, lint and production build.
2. Inspect the intended Neon branch, take a backup, review `0003_academy_accounts_courses.sql`, then test the migration on a non-production branch.
3. Configure `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and the exact owner user ID in `ISSB_OWNER_USER_IDS` on the deployment host. Optional AI requires `XAI_API_KEY`; no client-side key is supported.
4. Configure email verification and password-reset mail delivery before public signup is opened broadly.
5. Deploy a preview, complete mobile/browser testing, then merge/publish only after review.
