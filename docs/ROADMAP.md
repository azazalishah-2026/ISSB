# Pakistan Officer Preparation Academy — Master Roadmap

**Baseline:** main at 4e99db936e628f78ffc045194cd971ea9eea98b7  
**Roadmap updated:** 2026-12-26  
**Product direction:** One academy with two distinct preparation tracks: ISSB and CSS. ISSB remains the first delivery priority and must reach its release gate before CSS becomes an active learner track. CSS is shown as Coming Soon until its own content, workflow, test and release gates pass. This is an independent learning product, not an official ISSB/FPSC product; it cannot guarantee selection, examination success or service allocation.

## Delivery rules

1. Preserve existing learner accounts, course enrolments, attempts and study records.
2. Never run a production database migration as part of a normal build. Review the SQL, confirm the exact database, take a backup/snapshot and test a non-production branch first.
3. Keep all API keys, database credentials, cron secrets and model credentials server-side. No secret may use a `VITE_` prefix or be committed to Git.
4. News and changing office-holder facts must carry a source URL, publication/effective date and last-verified timestamp. Keep the **event date** separate from the **article publication date**.
5. Store only headlines, short excerpts, original summaries, factual key points and source links. Do not republish full copyrighted articles, commercial guidebook pages, answer banks or book illustrations.
6. Treat official ISSB candidate guidance as authoritative. Third-party books are topic maps, not official policy. Physical or outdoor activities must remain at the level of safe, supervised candidate guidance; this app will not provide weapon, tactical or dangerous-obstacle instructions.
7. Keep the app usable without an AI key. AI summaries are optional and fail closed when the server-side key is absent.
8. Make no paid-service subscription or automatic billing change. Use free-tier-compatible, bounded schedules and disclose service limits before enabling anything that could create usage charges.

## Baseline product already in the repository

- React 19 / TanStack Start / TypeScript / Tailwind.
- Email/password sign-in through Better Auth; profile, course, plan, progress and feedback data are designed for PostgreSQL.
- Dashboard, Practice Centre, reasoning and writing drills, WAT/TAT/SRT/SCT, interview prompts, coach, study library, knowledge atlas, eight courses, study plans, progress, account and owner/support console.
- Eight courses with six original lessons each (48 lessons), 16 study-library chapters and an expanded English practice bank are on `main`.
- Course enrolment now navigates directly to the selected course. Lesson-to-practice links and original SVG story scenes are included.
- SQL is issued through the tagged `getSql()` helper, which converts interpolated values to PostgreSQL placeholders.
- Normal Vercel build does not apply database migrations. Migration 0003 is documented as an explicit, reviewed database operation.

## Checklist audit — the user's 25 performance/security/reliability items

| # | Requested improvement | Baseline finding | Status / decision |
|---:|---|---|---|
| 1 | Redis caching | No Redis dependency, connection or cache configuration found. The app already has a shared PostgreSQL store; most knowledge content is bundled static data. | **Missing.** Measure latency first. Add Redis only for a demonstrated hot path and only after a free/approved provider is chosen; in-memory serverless cache is not a cross-instance substitute. |
| 2 | Debounce search | Knowledge Atlas and Admin account search filter on each keystroke. | **Missing.** Implement a shared 180 ms debounce for these local searches. |
| 3 | Lazy-load images | The audited screens use CSS, icons and inline SVG; no content `<img>` pipeline was found. | **Not currently applicable.** Apply native lazy loading and fixed dimensions when raster/article images are introduced. |
| 4 | Convert photos to WebP | No learner photo-upload pipeline or stored photo asset workflow was found in this repository. | **Not currently applicable.** Define conversion, size caps, metadata stripping and fallback formats when uploads are introduced. |
| 5 | Paginate API results | Several endpoints return fixed windows (for example 100 attempts, 40 activity logs, 200 Admin users, 60 feedback rows and 50 audit rows). | **Missing.** Add cursor pagination and matching UI before the dataset grows; do not silently increase limits. |
| 6 | Fix N+1 queries | The inspected Admin overview aggregates attempts and enrolments in SQL subqueries and joins; course listing is one join. No per-row query loop was found in the reviewed paths. | **No confirmed N+1 defect.** Keep query-count tests and re-audit new ingestion/reporting paths. |
| 7 | Brotli compression | A live Vercel HTML response was observed with `Content-Encoding: br`. | **Present via Vercel.** Platform-managed; no duplicate compression middleware. |
| 8 | Skeleton loaders | Skeleton states exist in the shell and several pages. | **Present, partial coverage.** Add route-specific loaders where data is still shown as plain “Loading…”. |
| 9 | Prevent layout shifts | Responsive containers, minimum card heights and skeleton placeholders exist; there is no full browser/device CLS measurement yet. | **Partial / unmeasured.** Reserve dimensions for future images and measure CLS in a browser test. |
| 10 | Optimistic updates | Study-plan check-ins already update locally and roll back on error. Course lesson completion currently waits for the server before updating. | **Partial.** Make lesson progress optimistic with rollback and prevent conflicting writes. |
| 11 | Responsive layouts | Desktop sidebar, mobile bottom navigation, flexible grids and mobile CSS breakpoints exist. | **Present at source level.** Full device smoke testing remains outstanding. |
| 12 | Proper empty states | Course catalogue and feedback include empty messages. | **Partial.** Audit all list and result pages for actionable empty states. |
| 13 | Smooth page transitions | `.page-enter`, button transitions and reduced-motion support exist. | **Present.** Preserve reduced-motion accessibility. |
| 14 | Argon2id password hashing | Better Auth is configured with its default password hasher; the project does not depend on or configure Argon2id. Better Auth v1.6 defaults to scrypt. | **Argon2id not present; scrypt is present.** Scrypt is memory-hard and an OWASP fallback when Argon2id is unavailable. Do not switch blindly: add dual verification / re-hash-on-success migration so existing users are not locked out. |
| 15 | Keep API keys server-side | The AI coach reads `XAI_API_KEY` from server-only `process.env`; Admin API status does not return secret values. | **Present in code.** The current Vercel environment listing did not include an `XAI_API_KEY`; AI remains unavailable until an owner configures one. |
| 16 | RBAC | Exact server-side owner/admin allowlists guard privileged handlers; owner-only operations are checked again on the server. | **Present in code.** Verify the actual owner user ID is provisioned before relying on the Owner Console. |
| 17 | Prevent SQL injection | The shared SQL helper turns tagged-template interpolations into positional parameters; reviewed calls use that interface. | **Present in reviewed query paths.** Continue banning interpolated raw SQL strings. |
| 18 | Rate limiting | AI Coach uses an atomic database upsert to cap a user's reviews at three per day. No general request/login/API limiter was found. | **Partial.** Add endpoint-specific limits for auth, feedback and sync triggers without blocking ordinary study use. |
| 19 | Secure cookies | Better Auth sets Secure, SameSite=Lax, Path=/ and host-prefixed session cookies. | **Present in source.** Keep the origin/CSRF checks and re-test deployment behaviour. |
| 20 | Horizontal scaling | The app is deployed on Vercel and production persistence is designed for shared PostgreSQL, not process-local state. No custom horizontal-scaling configuration exists. | **Platform-managed / partial.** Verify production DB connectivity and pool sizing; avoid process memory as durable state. |
| 21 | Job queue | No queue provider, worker, or queue schema was found. | **Missing.** Start with a single daily scheduled ingestion (one bounded run, idempotent writes); add a queue only if workload proves it necessary. |
| 22 | Stateless servers | Learner records live in PostgreSQL; PGlite is the local/preview fallback. Vercel functions are not intended to own durable learner state. | **Mostly present.** Ensure all production paths use the configured database, not preview fallback. |
| 23 | Load balancing | The app is hosted on Vercel; balancing is platform-managed. No custom load balancer is configured. | **Platform-managed.** No duplicate infrastructure required. |
| 24 | Circuit breakers | No circuit-breaker or bounded retry helper was found. | **Missing.** Add per-source timeout, failure backoff and circuit state to news ingestion; never let one unavailable feed break the whole page. |
| 25 | Idempotency keys | Unique constraints and `ON CONFLICT` upserts protect course enrolments, lesson progress and plan check-ins. No generic API idempotency-key contract was found. | **Partial.** Add a source GUID/canonical-URL uniqueness rule and daily-sync idempotency before scheduled ingestion. |

### Additional reliability items

| Item | Baseline finding | Planned action |
|---|---|---|
| Automated backups | No app-owned automated backup/restore workflow was found. | Verify provider backups and practise restore before production data growth. Never use application code to create unverified backups. |
| Structured logging | No structured logging package or consistent request/error event schema was found. | Add redacted structured server logs with request IDs; never log passwords, tokens or article bodies. |
| OpenTelemetry | No OpenTelemetry dependency or instrumentation was found. | Add only after the app has stable route/service boundaries and a free/approved destination. |
| API timeouts | The AI Coach's outbound fetch has no explicit timeout. | Add AbortSignal timeouts, bounded response size and clear provider-failure behaviour. |
| Integration tests | CI runs unit/script tests, TypeScript and production build; no live PostgreSQL integration or browser end-to-end suite was confirmed. | Add disposable test DB tests and Playwright smoke tests for sign-in, enrolment, lesson progress and current affairs. |
| Automated rollback | No automated rollback policy was found. | Keep deployment rollback as a controlled release operation; automate only after health checks and rollback criteria are defined. |
| p95 latency | No p95 API latency dashboard/alert was found. | Instrument routes first; set thresholds only after observing a baseline. |

## Delivery sequence

### Phase 0 — Baseline and safeguards
- [x] Read the latest repository instructions, package manifest, routes, data modules, auth setup, SQL helper, migrations, deployment and CI state.
- [x] Confirm the English-first content expansion and direct course-navigation fix are on `main`.
- [x] Confirm GitHub CI for the current main commit passed `npm ci`, `npm test`, `npm run typecheck` and `npm run build`.
- [x] Confirm the production deployment for the current main commit reached READY.
- [ ] Confirm whether migration 0003 is applied to the intended production database; do not infer this from a successful build.
- [ ] Confirm the exact owner account ID is in the server-only allowlist.
- [ ] Configure email verification/password-reset delivery before opening registration widely.

### Phase 1 — Immediate learner UX and code quality
- [x] Debounce Knowledge Atlas and Admin searches (180 ms, shared cancellable hook).
- [x] Make course lesson completion optimistic with rollback; serialize per-page writes to avoid overlapping rollback races.
- [ ] Add actionable empty states and route-specific skeletons where missing.
- [ ] Add Playwright route smoke tests and keyboard/mobile checks.
- [ ] Add cursor pagination to growing result sets.

### Phase 2 — Current Affairs Centre and archival pipeline
- [x] Add a dedicated Current Affairs route with Pakistan, world, economy and health/science filters, source links, publication/event dates and a search box.
- [x] Add a server-side, allowlisted RSS importer for APP, Dawn, UN News and WHO. Initial candidate feeds: APP (`https://www.app.com.pk/feed/`), Dawn (`https://www.dawn.com/feeds/home`), UN News (`https://news.un.org/feed/subscribe/en/news/all/rss.xml`) and WHO (`https://www.who.int/rss-feeds/news-english.xml`).
- [x] Add additive migration 0004 for headlines, source, canonical URL, publication timestamp, optional event date, excerpt, original AI summary, key points, tags and ingestion timestamps; archive upserts are idempotent. Migration application remains pending.
- [x] Display source, publication date and event date separately; unknown event dates are never guessed.
- [x] Add an optional bounded AI batch summariser using a server-only provider key, strict source-grounding and excerpt fallback. AI remains disabled until its server setting/key are configured.
- [x] Add feed timeouts, per-feed failure reporting, daily idempotent sync ledger and Vercel daily schedule. Actual sync remains disabled until migration 0004 is reviewed/applied and the owner enables the server-only flag.
- [x] Keep the page usable with a clear archive-not-ready state; RSS partial failures do not hide successfully imported sources, and AI failure falls back to source excerpts.
- [ ] Add an owner review queue for possible changes to office-holder facts. Do not silently replace a Prime Minister, service chief or other office-holder from an unverified news headline.

**Scheduling/cost note:** the linked Vercel team is on the Hobby plan. Vercel's current Schedules guidance supports daily schedules on Hobby, with plan usage limits; a scheduled function still consumes function usage. Keep it to one run per day, monitor usage and do not upgrade or enable paid services automatically. See [Vercel Schedules migration and limits](https://vercel.com/changelog/vercel-cron-jobs-will-migrate-to-schedules).

### Phase 3 — Structured Pakistan and world knowledge
- [x] Add an original Pakistan history and major-events topic to the Knowledge Atlas, with chronological milestones, 12 original MCQs and National Assembly/Senate/PIPS source links. (Branch implementation; pending PR review.)
- [ ] Build a country/territory dataset with a clear count convention: 193 UN Member States plus the two UN Observer States are not the same thing as every country/territory list.
- [ ] Store capital, region, official languages, currency and area only with an authoritative reference and as-of date; handle multiple/administrative capitals explicitly.
- [ ] Add Pakistan's provinces, capital territory, administrative regions, area, census population, divisions/districts/tehsils, rivers, dams, deserts, mountain ranges and peaks.
- [ ] Add a mountain dataset with height, range, country, prominence/measurement reference and source date.
- [ ] Add Pakistan constitutional structure, Parliament, federal/provincial institutions, national symbols, history and verified Armed Forces organisation/ranks as non-operational general knowledge.
- [ ] Separate stable facts (e.g. mountain height) from changing facts (e.g. office holders, current population estimates, schedules).
- [ ] Add source citations, last-reviewed dates and correction workflow to every data collection.
- [ ] Add original quizzes, explanations and revision prompts for ISSB/general knowledge and broader CSS/PMS-style foundation subjects. Do not promise exam success.

### Phase 4 — Evidence-based learning experience
- [x] Add an offline-first Study Assistant that searches bundled ISSB chapters, Knowledge Atlas facts, Pakistan history, original MCQs, WAT/SRT/SCT/TAT, interview, lecturette, GPE/teamwork prompts and OLQ explanations without a network/API key. (PR branch; awaiting validation.)
- [x] Add local follow-up context and 30-day expiry for on-device chat history. Expired entries are purged when the assistant next opens; browser code cannot run a deletion timer while the app is completely closed.
- [x] Add service-worker shell and static-asset caching for the dashboard, offline-study route, knowledge, learn and installation guide. Offline operation requires one successful online load and may not include every dynamic/account page.
- [x] Add standard PWA manifest icons (192×192 and 512×512), ISSB app identity, and cross-platform Android/iOS Home Screen install instructions. (Merged in PR #7 and verified on production.)
- [ ] Spaced repetition with due dates and a review queue.
- [ ] Active recall: hide/reveal answers, explain-in-your-own-words prompts and short retrieval quizzes.
- [ ] Interleaving: mix English, maths, science, Pakistan/world knowledge and reasoning across short sessions.
- [ ] Progressive question difficulty, worked explanations, mistake notebook and topic mastery view.
- [ ] Revision scheduling based on actual attempts, not arbitrary pressure or excessive study hours.
- [ ] Keep Roman Urdu explanations optional and limited to places where they help understanding; default course content remains English.

### Phase 5 — Security, performance and operations
- [ ] Decide on Argon2id only with a tested legacy-scrypt verification and rehash path.
- [ ] Add general rate limits, API timeouts, structured logs and source-specific circuit breakers.
- [ ] Add integration tests, pagination and query-plan checks.
- [ ] Measure p95/CLS before selecting cache or Redis work.
- [ ] Verify backups, restore, production environment variables and rollback runbook.
- [ ] Use WebP/lazy images only when actual image assets are introduced; keep fixed dimensions to avoid layout shift.
- [ ] Consider Redis, a dedicated queue or OpenTelemetry only when measurements and provider limits justify them.

### Phase 6 — Release readiness
- [ ] CI green: tests, typecheck, lint, build.
- [ ] Preview browser/device tests for all navigation, forms, buttons and routes.
- [ ] Production database backup and reviewed migrations.
- [ ] Auth, owner provisioning, email verification/reset, source sync and AI key checks.
- [ ] Source freshness review and correction workflow.
- [ ] Confirm no billing/paid subscription setting changed.
- [ ] Publish only after critical defects are closed.

## Research and reference sources

- [ISSB official Selection System](https://issb.gov.pk/selection-system) and [ISSB official Schedule](https://issb.gov.pk/schedule). The official Board states that its activity structure is flexible and adjusted to service requirements.
- [Dogar Publishers — Comprehensive ISSB Guide](https://dogarsuniquebooks.com/books/comprehensive-issb-guide) and [ISSB Tests Preparation Guide](https://dogarsuniquebooks.com/books/issb-tests): used only as public topic-coverage maps (verbal/non-verbal reasoning, WAT/SCT/TAT, interview, group discussion/planning, self-reflection). No book text, paid question bank, test plate or illustration is copied.
- [Pakistan Bureau of Statistics — 2023 Census report](https://www.pbs.gov.pk/wp-content/uploads/2020/07/National-Census-Report-2023.pdf) and [Census Table 1](https://www.pbos.gov.pk/wp-content/uploads/census_tables/tables/table_1_national.pdf).
- [UN membership](https://research.un.org/en/unmembers/) — 193 Member States; keep the two Observer States separate.
- [Government of Pakistan](https://pakistan.gov.pk/), [President of Pakistan](https://www.president.gov.pk/), [Prime Minister's Office](https://www.pmo.gov.pk/) and [ISPR](https://ispr.gov.pk/) for current office-holder verification.
- [APP RSS](https://www.app.com.pk/feed/), [Dawn RSS](https://www.dawn.com/feeds/home), [UN News RSS](https://news.un.org/feed/subscribe/en/news/all/rss.xml), [WHO RSS](https://www.who.int/rss-feeds/news-english.xml).
- [Better Auth v1.6 security/password hashing](https://better-auth.com/docs/1.6/reference/security) and [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).

## Source-material boundaries and open inputs

- The Scribd guide, Taleem360 listing and publisher book descriptions are used to understand subject coverage only; their page layouts, book text, answer banks and illustrations are not copied into the app.
- The exact Noor Forces Academy ISSB PDF was not found in the accessible conversation files or Library search. The provided Scribd and Taleem360 links are available; the Noor PDF-specific contents remain unverified until its actual URL or file is available.
- This app is an independent study aid. Official candidate call letters, current ISSB instructions and official syllabi take precedence.


## Requested platform expansion — implementation specification

This section captures the next requested product capabilities. It is a design and delivery contract, not a claim that these features are already live.

### Knowledge library structure
- [x] Add a separate **Pakistan history** category in the Knowledge Atlas, with a chronological overview and original practice questions.
- [ ] Expand Pakistan Studies into distinct topic collections: Pakistan Movement; independence and founding leadership; constitutional development; democratic and political history; geography and natural resources; provinces and administrative structure; economy and development; culture, languages and heritage; science, education and national institutions; sports and notable achievements.
- [ ] Add source, publication/effective date, last-verified date and confidence/status metadata to each fact. Keep contested historical interpretation clearly attributed rather than presented as a single uncontested conclusion.
- [ ] Build event timelines with filters by era, subject and decade. Keep current office holders and current-affairs stories in a separate frequently refreshed collection.
- [ ] Expand original MCQs, explanations, short-answer prompts, flashcards and mixed revision sets. Every question must have an answer rationale and source where it tests a factual claim.
- [ ] Add original diagrams and maps. Use public-domain, openly licensed or commissioned imagery only; show attribution/licence and do not scrape copyrighted book illustrations or publisher question plates.

### PDF learning workspace
- [ ] Add a private PDF upload workspace with file-size/page limits, progress, cancel/retry and clear extraction status.
- [ ] Extract text and OCR scanned pages using a bounded, approved processing path. Preserve page references so every generated note or quiz can be traced back to the learner's document.
- [ ] Let the learner choose actions: searchable notes, chapter outline, glossary, revision cards, original MCQs and question explanations. Preview before saving anything into the personal library.
- [ ] Treat uploads as private user material by default. Do not publish, share between accounts or add uploaded book content to the global academy dataset.
- [ ] Require the uploader to confirm they have permission to process the document. Do not reproduce or redistribute copyrighted books, paid question banks or illustrations; provide summaries and study aids within applicable rights.
- [ ] Add deletion controls and a retention policy for original files, extracted text and generated derivatives. Do not send PDFs to external AI providers unless the user is told which provider and explicitly approves that processing.

### AI learning assistant and personal API keys
- [x] Add an offline-first, non-generative Study Assistant that retrieves from local academy notes and factual MCQ explanations; it clearly reports when no confident local answer is available. (Merged in PR #6.)
- [ ] Add a dedicated generative AI Study Assistant only after the provider terms and age eligibility allow the academy's actual audience.
- [x] Store offline-study chat history locally on the user's device, separate it by authenticated account ID when available, prune after 30 days on next open, and provide a clear-now control. This history is not cloud-synced.
- [ ] For any future cloud AI chat, use conversation context safely: retain the last messages in the active thread, persist only the user's own history, and expire cloud records after 30 days by default. Show the expiry date and provide a delete-now control.
- [ ] Use retrieval from the academy's approved knowledge collections and the user's own permitted documents. Cite the relevant source or uploaded page in answers; say when evidence is missing instead of inventing facts.
- [ ] Support optional user-provided API keys only for providers whose current terms explicitly allow the app's age range and audience. Enforce provider-specific age and regional eligibility; keep each credential isolated per account, never return keys to the browser after secure storage, never log them, and disclose provider data handling and possible charges before use.
- [ ] **Gemini API is not eligible for this app's current audience:** Google's Gemini API Additional Terms (effective 23 March 2026) require developers/users to be 18+ and prohibit using the API in apps directed to or likely to be accessed by under-18 users. Google also states unpaid-service prompts and outputs may be used to improve its products and may be reviewed by humans; sensitive or confidential information should not be submitted. Therefore no Gemini key form, Gemini “Get API key” shortcut or Gemini-powered learner chat is to be shipped while under-18 learners may use this app. Reassess only if both the provider terms and the product's actual audience change lawfully. See [Gemini API Additional Terms](https://aistudio.google.com/docs/terms).
- [ ] Separate the free tier from paid-provider features. Free access can include a small daily allowance for text feedback on WAT/story/short responses and a modest number of general study questions. Enforce quotas server-side, show remaining usage, and avoid surprise charges.
- [ ] Allow the user to disconnect a key and erase the stored credential. Never use one user's key to serve another user.

### Interview practice studio
- [ ] Add structured interview modes: introductory, academic, personal-information-form (PIQ), service awareness, Pakistan/world knowledge, current affairs and follow-up questioning.
- [ ] Make interviews adaptive: ask one question at a time, use the learner's previous answer to form a relevant follow-up, vary difficulty and produce a final evidence-based feedback report.
- [ ] Offer text-first practice and optional voice input/output. Natural voice requires a selected speech provider; compare privacy, supported languages, latency and cost before enabling. No paid voice provider or billing is enabled by default.
- [ ] Label the feature as an independent practice simulation. Do not claim to reproduce confidential board questions, official assessors or an official selection result. Feedback should cover clarity, relevance, factual accuracy and answer structure—not diagnose personality or predict selection.

### Premium access, admin controls and WhatsApp enquiries
- [ ] Extend the existing owner console with an entitlement manager: grant/revoke Premium to a selected account, choose a start/end date, record a reason, and write an immutable audit event.
- [ ] Model access as server-side entitlements and feature/lesson permissions. Do not rely on hiding buttons or client-side locks as security.
- [ ] Support free previews for locked lessons/sections (default proposal: show the first quarter of a lesson or content unit, then explain the restriction). The owner can set preview rules per feature; never partially expose private account data or paid source documents.
- [ ] Display a Premium enquiry action with the configured official WhatsApp contact and a prefilled enquiry message. This is an enquiry workflow only; no automated payment collection, billing or subscription activation is implied.
- [ ] Show upgrade information only where a feature is locked or a user requests it. Admin-granted access must take effect immediately after server verification and must be reversible.
- [ ] Keep the existing free learning path useful. Do not make basic safety, account security, privacy controls or deletion tools Premium-only.

### Delivery order and safeguards
1. Complete and test the Pakistan history/knowledge content increment.
2. Build the data model and owner entitlement controls before adding Premium UI.
3. Build private PDF ingestion and page-cited personal study outputs.
4. Build the AI assistant with chat history expiry, quota controls and private-key handling.
5. Build the interview studio in text mode, then evaluate optional voice separately.
6. Add WhatsApp enquiry display after the owner confirms the correct contact number and wording.
7. Run migration review, backup, non-production test, access-control tests and privacy checks before any production schema change.

**Not activated:** no new database migration, payment gateway, subscription charge, paid AI model, external voice provider or PDF-processing provider is enabled by this specification. These require explicit review and approval. Existing learner accounts, enrolments and progress must remain intact.


## Provider compliance and offline capabilities

- The Gemini API cannot be connected to this academy while it is likely to be used by under-18 learners. Google's current Additional Terms explicitly require 18+ API users and prohibit API clients directed to or likely accessed by under-18 users. Unpaid-service inputs/outputs may be used for product improvement and human review. The app must not invite learners to obtain Gemini keys or upload personal documents to the unpaid Gemini API.
- Do not treat "free API quota" as unlimited or cost-free in all circumstances. Provider quotas can change, and users may be liable for charges after moving to paid services or exceeding free allowances. Never enable billing or provider usage on behalf of a learner.
- The new offline helper uses a deterministic search index of content bundled with the app. It is not a language model, it cannot browse, and it must say when a topic is absent. Chat messages are kept in browser storage on the device, not uploaded to the academy database; expired chats are purged on next open.
- The new service worker caches selected public app pages and same-origin static assets only. It deliberately excludes API routes, authentication, account/admin pages, and query-string requests. This is offline support for selected study areas, not a guarantee that every app feature works without internet.
- External provider selection remains an open policy review. A provider must be checked for age, minors/audience rules, data use, key security, model availability, regional availability and costs before any API-key form or shortcut is implemented.
- No database migration is required for the current offline helper because its chat history is local-device storage. Migrations 0001–0004 remain separate from this work; migration 0004 for Current Affairs was previously committed but still requires its own backup/review/non-production/production process before news archive sync can be enabled.


## PWA installation and offline limits

- The academy is a Progressive Web App installed from the browser; it is not a signed APK, Play Store listing or native iOS app.
- The manifest now uses the ISSB Master identity and 192×192 plus 512×512 PNG icons, including a maskable 512 icon. Android/Chrome installation and iPhone/Safari Home Screen instructions are available at `/install`.
- The service worker caches selected public study pages and same-origin static assets only. Sign-in, account, admin, progress sync, live current affairs and external web search still require connectivity.
- Users should open the academy while online, then visit Study Assistant, Knowledge Atlas, Study Library and the install guide once so the browser can cache those routes/assets. Browser storage can be cleared by the OS or browser; offline retention is not a backup.
- No native APK or standalone app-store package is generated by this release. No database migration is needed for install icons or PWA routes.


---

# New master direction — ISSB first, CSS second, APK and sustainable revenue

**Status:** Roadmap/specification only. This update does not implement the CSS module, payment system, APK package or new database migration. Development starts in the delivery order below.

## Product architecture: two separate academies inside one app

### Entry and navigation
- [ ] Redesign first-run experience so learners choose ISSB Preparation or CSS Preparation after sign-in, and can switch tracks later without losing progress.
- [ ] Show two clear track cards on the dashboard: ISSB is available; CSS is visibly marked Coming Soon until its independent release gate passes.
- [ ] Keep separate track dashboards, syllabi, courses, question banks, mock exams, progress, recommendations, bookmarks, revision history and analytics. Never mix ISSB scores with CSS scores.
- [ ] Give each track its own navigation, content taxonomy, practice modes and exam-specific terminology. CSS learners must not see ISSB-only tests presented as CSS practice.
- [ ] Build shared learning services once: account/profile, accessibility, search, saved items, notes, study planner, notifications, source registry, PDF workspace, help, feedback and (when approved) AI tools.
- [ ] Shared content has one canonical record with track mappings/tags, not duplicate copies. Examples: English foundations, Pakistan geography/history, international organisations, current affairs, general science and study skills. Each track may apply different explanations, syllabus weightings and question formats.
- [ ] Add a visible Switch Track control. Confirm only when a test is in progress; never reset the other track's records.
- [ ] Preserve existing ISSB routes, accounts, enrolments, attempts and learning records. Use additive changes and migration review only.

### Frontend redesign and quality target
- [ ] Audit every route, button, form, menu, empty/loading/error state and mobile breakpoint. Fix dead links and actions before adding decoration.
- [ ] Redesign landing page, dashboard, track selector, course catalogue, lesson reader, practice centre, test runner, results, profile and admin console as one responsive design system.
- [ ] Create a polished learning-platform UI: clear hierarchy, strong typography, restrained colours, consistent spacing, meaningful icons, readable cards, progress visualisations and purposeful motion.
- [ ] Preserve accessibility: keyboard navigation, visible focus, semantic headings, sufficient contrast, screen-reader labels, reduced-motion support and text scaling.
- [ ] Add route-level skeleton, empty, network-error, permission-denied and retry states. Every visible button must work or be clearly disabled with an explanation.
- [ ] Add automated browser checks on desktop and small Android screens for sign-in, track switching, search, course join, question answers, timers, results, saved progress and admin entitlements.
- [ ] Measure performance and layout shift before adding heavy animation or caching. Lazy-load images, reserve dimensions and use responsive formats with fallbacks.

## ISSB track — complete and quality-gate before CSS release

### Syllabus and content
- [ ] Complete an ISSB syllabus-to-content matrix based on current official candidate guidance. Map every topic, lesson, practice mode and revision resource to a learning outcome.
- [ ] Expand original verbal reasoning: analogies, synonyms/antonyms, sentence completion, vocabulary in context, grammar, reading comprehension, coding/decoding, letter/number series, classification, direction sense, logical deductions and word relationships.
- [ ] Expand original non-verbal reasoning with progressively difficult visual items: pattern/matrix completion, figure series, odd-one-out, figure analogy, mirror/water reflection, rotation, embedded/hidden figures, spatial relations, paper-folding/cutting concepts, cubes/dice and shape classification.
- [ ] Create original visual plates specifically for the academy. Every item needs an ID, difficulty, skill tag, image/diagram, accessible description, answer, worked explanation, source/licence record and review status.
- [ ] Use clear, high-resolution SVG or raster assets with consistent dimensions, mobile zoom/crop protection and fast loading. Prefer accessible SVG/HTML diagrams over text embedded in images.
- [ ] Do not download or reuse proprietary question plates, screenshots or illustrations from commercial apps, paid books or other preparation apps. Use original commissioned/generated diagrams, public-domain material or compatible licensed assets with attribution. The previously shared Softonic app listing is a feature/topic reference only, not a source of copied assets or questions.
- [ ] Add separate timed verbal and non-verbal practice, mixed sets, adaptive difficulty, answer explanations and a mistake notebook. Never imply practice results predict official selection.
- [ ] Expand WAT, TAT, SCT, SRT, self-description, lecturette, group discussion/planning and teamwork preparation using original prompts and safe, general candidate guidance. Do not publish confidential, leaked or guaranteed board questions.
- [ ] Expand interview preparation: PIQ/personal background, education, hobbies, goals, motivation, strengths/areas to improve, Pakistan and international affairs, current affairs, service awareness and follow-up questions. Add answer-structure examples, preparation tips and common mistakes without coaching learners to fabricate answers.
- [ ] Add interview simulations with one question at a time, context-aware follow-ups, difficulty levels and final feedback for clarity, relevance, honesty, factual accuracy and communication. Label as independent practice, not an official assessment.
- [ ] Complete ISSB Pakistan Studies, history, geography, world knowledge, science, English and mathematics with source-backed facts and original questions.
- [ ] ISSB completion gate: content coverage, question/answer validation, image-rights audit, accessibility, mobile testing, progress-preservation tests and CI must pass before CSS work displaces ISSB priorities.

## CSS track — separate pathway, Coming Soon until release

### Official process map and candidate journey
- [ ] Build CSS from the latest FPSC CSS Rules, official syllabus, current MPT notice, annual advertisement, instructions and forms. Official sources override coaching blogs and old books.
- [ ] Present a versioned journey: eligibility and annual notice → online profile/application and documents → MPT screening → written examination → medical examination → psychological assessment → viva voce → merit, preferences and allocation/appointment steps under the applicable rules.
- [ ] Explain that rules, dates, age cut-offs, fees, paper pattern, optional-subject groups, forms and document instructions can change by exam year. Store each year's official notice, effective date, source URL and version metadata; show last-verified date.
- [ ] Add a candidate profile and preparation checklist for education, domicile, identity/document checklist, application milestones and optional-subject planning. This is an organiser, not an FPSC application portal; never imply an in-app form submits an official application.
- [ ] Present eligibility as a source-linked checklist only. Never guarantee eligibility or admission; point to the exact year's FPSC rules and notice.
- [ ] Explain each stage separately: purpose, official format/marks/time only when confirmed, preparation approach, documents, common administrative mistakes and FPSC links.
- [ ] Cover post-written stages: medical instructions, psychological assessment, educational profile, group tasks, viva voce, occupational-group preferences and allocation concepts. Distinguish official rules from academy explanations.
- [ ] Explain occupational groups/services and training/allocation at a high level with official sources and dates. Never guarantee a group or job from a mock score.

### CSS syllabus and course architecture
- [ ] Build compulsory subjects from the current FPSC syllabus: English Essay; English (Precis and Composition); General Science & Ability; Current Affairs; Pakistan Affairs; and Islamic Studies or the prescribed comparative-study option. Verify exact current wording and marks against the active syllabus.
- [ ] Build optional-subject catalogue by official group, subject, marks and selection constraints. Add a subject-combination planner validated against current official rules, not stale blog tables.
- [ ] For every subject, create syllabus map → topic notes → original examples → suitable MCQs → written-answer practice → timed paper → marking rubric → feedback → revision plan.
- [ ] Prioritise writing: essay thesis/outline, argument structure, evidence, coherence, précis, comprehension, grammar, expansion, translation where prescribed, analytical writing and answer presentation.
- [ ] Add General Science & Ability foundations: science concepts, quantitative reasoning, arithmetic, algebra, geometry, data interpretation and logical reasoning with worked solutions.
- [ ] Add Pakistan Affairs and Current Affairs: chronology, constitutional/political development, economy, governance, society, foreign policy and regional/global issues. Separate fact, analysis and opinion.
- [ ] Add optional-subject deep dives from the official syllabus, with separate progress and practice banks for each selected subject.
- [ ] Provide full MPT practice and written-paper simulations with original questions, current pattern settings and explanations. Do not label unofficial recalled questions as official past-paper questions.
- [ ] Add CSS psychological assessment and viva preparation as a distinct post-written module based on current FPSC instructions.
- [ ] CSS release gate: process map, compulsory syllabus, optional catalogue, annual-rule versioning, MPT, written practice, post-written guidance, sources, accessibility and browser tests must pass. Until then CSS remains Coming Soon and its study routes stay unavailable.

## Shared Pakistan and international knowledge engine
- [ ] Expand a shared searchable International Affairs and World Knowledge library for both tracks: countries/capitals, currencies, languages, geography, regions, source-supported borders, international organisations, headquarters, mandates, memberships, treaties, summits and institutions.
- [ ] Add world-history timelines, major political/diplomatic developments, world wars and consequences, decolonisation, international-law basics, global economy, climate, energy, technology, science and humanitarian institutions.
- [ ] Add Pakistan/world current affairs by date/category with primary-source links, publication date, event date, last-verified date and concise original analysis. Verify underlying sources, not headlines alone.
- [ ] Use a source hierarchy: official government/FPSC/ISSB/UN/World Bank/IMF/WHO/institutional sources first; reputable reporting for context; tertiary sources as leads only.
- [ ] Give changing facts review/expiry dates and static facts source/review dates. Attribute disputed facts and show uncertainty.
- [ ] Store shared content once and attach ISSB/CSS-specific learning objectives, weightings and question formats.
- [ ] Add international MCQs, map-based questions, comparison tables and timelines with explanations. Keep questions original and auditable.

## PDF and reference-book research workflow
- [ ] Revisit earlier references: Scribd ISSB Guide Book (https://www.scribd.com/document/701913514/ISSB-Guide-Book), Taleem360 ISSB interview Q&A (https://www.taleem360.com/issb-interview-most-repeated-questions-and-answers-in-pdf-0vf) and Softonic ISSB app listing (https://issb-guide-complete.en.softonic.com/android).
- [ ] The exact Noor Forces Academy PDF file/link is not in the currently accessible project context. Do not claim its pages have been read. When available, inspect topic coverage and create original notes/questions rather than copying protected text or test plates.
- [ ] Add private PDF workspace for learner-owned/permissioned files: secure upload, file/page limits, extraction/OCR, page-cited notes, searchable text, outline, glossary, original flashcards and original MCQs, with preview before saving.
- [ ] Keep uploaded files, extracted text and generated aids private to each account. No cross-user sharing or global ingestion. Provide delete controls and documented retention.
- [ ] Show source-page references for generated study items. Detect scanned/image-only PDFs and report OCR confidence/unreadable pages instead of inventing content.
- [ ] Do not bulk extract or republish commercial books, full answer banks, proprietary test plates or app screenshots. Create transformative summaries and original practice where permitted; use licensed/public-domain or original visuals.
- [ ] Do not send PDFs to external AI without clear provider disclosure and explicit consent. Keep a basic extraction path where practical.

## Android APK and distribution
- [ ] Keep the website canonical and internet-first. Do not promise full offline operation. Existing selected-page caching is only a convenience; review whether to retain, reduce or make optional. Authentication, live content, cloud AI, PDF processing and progress sync require internet.
- [ ] Add a prominent Download Android App (APK) button only after a real signed release APK exists and passes install/upgrade/security tests. Until then, label APK Coming Soon and show browser installation instructions; never link a placeholder or unsigned debug build.
- [ ] Evaluate Android Trusted Web Activity (TWA/Bubblewrap) first because the academy is already a responsive web app. Validate Digital Asset Links, app/site ownership, HTTPS, manifest, icons, launch, external navigation, file upload/download, authentication and back-button behaviour.
- [ ] If TWA cannot meet required native capabilities, evaluate a small native Android shell. Do not rebuild the whole app in another stack without a documented reason.
- [ ] Create release signing keys securely outside source control; document ownership, secure backup and rotation. Never expose signing credentials in logs or repository files.
- [ ] Produce signed release APK (and optionally Android App Bundle for Play), version code/name, release notes, SHA-256 checksum, security scan and install/upgrade test matrix.
- [ ] Host APK on an official controlled HTTPS endpoint, verify checksum/content type, and point the app button to the exact approved release artifact.
- [ ] Add release update notices and safe update path. Sideloaded APK updates require compatible signing identity and user confirmation; never silently install.
- [ ] Review Google Play developer/account eligibility, policies, target SDK, privacy policy, data safety, permissions, content rating, billing and testing requirements before submission. Do not promise Play approval.
- [ ] Keep browser/PWA fallback for iPhone and desktop. APK is Android-only.

## Sustainable earnings and Premium strategy — design first, payments later
- [ ] Keep a genuinely useful free tier. No advertisements, paid subscription, checkout, payment collection or automatic billing is currently enabled.
- [ ] Define transparent Free/Premium feature matrix per track. Free includes core syllabus navigation, meaningful sample lessons, selected practice and basic progress. Premium may add complete courses, advanced original visual question banks, full mock analytics, PDF tools and higher fair-use limits only after built and tested.
- [ ] Add configurable preview rules for locked content; proposed default is first 25% of an eligible lesson/content unit. Admin can set preview percentage by feature. Never expose locked content through APIs, page source, direct URLs or caches.
- [ ] Add owner/admin controls to grant, extend, expire, suspend or revoke Premium for a selected user. Require reason, start/end dates, actor ID and immutable audit history. Enforce entitlement server-side on every protected API/content route.
- [ ] Add Premium information panel and WhatsApp for Premium Details enquiry button using only owner-confirmed official contact details. Enquiry does not mean payment or automatic activation.
- [ ] Keep future plans/prices configurable, not hard-coded. Research affordability, support cost and demand before publishing. Clearly show price, duration, included features, renewal/expiry, refunds/cancellation and support terms.
- [ ] Review Pakistan payment providers only after business/guardian eligibility, settlement, fees, refunds, tax, privacy and consumer-protection checks. A minor must not operate a merchant account or bypass provider age rules; future commercial operation requires an eligible adult/legal business owner and appropriate oversight.
- [ ] Add earnings dashboard only after lawful payment integration: gross sales, provider fees, refunds, net settlement, active entitlements and reconciliation. Admin-granted free Premium must be separate from paid purchases.
- [ ] Do not sell learner data, expose study history to advertisers, use manipulative dark patterns or paywall account security/privacy/deletion. No forced ads or surprise recurring charges.
- [ ] Revenue is not guaranteed. Validate demand with a no-payment pilot before incurring hosting, AI, SMS, voice or payment costs.

## AI, voice and privacy policy
- [ ] Keep non-AI search, notes and practice available without an API key. Do not describe deterministic offline search as generative AI.
- [ ] Before adding an external AI provider or personal API keys, verify age/minor policy, regional availability, data retention/training terms, key security, quotas and pricing. Provider eligibility is a hard gate for this student audience.
- [ ] Do not ship Gemini API while Google's current terms prohibit use by under-18 users or apps likely accessed by them. Reassess only after both audience and terms are lawfully eligible.
- [ ] If a permitted provider is selected, isolate credentials per user, encrypt at rest, never expose/log keys, disclose usage/charges, enforce per-user limits and allow disconnect/deletion.
- [ ] Build text interview before optional voice. Voice requires explicit microphone permission, recording/transcription consent, data deletion, no always-on listening and strict cost limits.
- [ ] Interview feedback must be educational and evidence-based, not diagnostic and not a selection prediction.
- [ ] Cloud chat should be private per account, context-linked within active conversation, user-deletable and expire after 30 days by default, with clear retention explanation.

## Data quality and assessment standards
- [ ] Create content registry with ID, track, subject, topic, source URL/type, publication/effective date, last review, reviewer, licence/rights, confidence, status and change history.
- [ ] Require second review for answer keys, visual reasoning solutions, numerical solutions, rules/legal statements and current office-holder facts.
- [ ] Question templates require prompt, options/diagram, answer, explanation, distractor rationale, difficulty, skill, syllabus map, source, image rights and review status.
- [ ] Automate checks for duplicates, missing answers, broken image assets/source URLs, outdated rule versions and inconsistent metadata.
- [ ] Label official past papers and public documents with source links. Never label academy-created questions as official past-paper questions.
- [ ] Add report-question action and admin review queue; preserve prior version and audit corrections.

## Updated delivery sequence — ISSB remains first
1. **Roadmap and scope freeze (this update):** record both tracks, shared-core rules, APK, earnings, rights and quality gates. No implementation is claimed by this document.
2. **ISSB content audit:** inspect every existing section, map against official ISSB guidance and prior reference links; identify gaps and broken UX.
3. **ISSB visual/verbal reasoning:** create original visual plates and verbal sets with answer validation, accessible rendering and mobile testing.
4. **ISSB interview preparation:** expand tips, question families, follow-up simulations and evidence-based feedback.
5. **ISSB international/Pakistan knowledge:** source-backed facts, history timelines, current affairs, global organisations and original quizzes.
6. **ISSB frontend completion:** fix routes/actions, redesign responsive UI, add progress and test UX while preserving data.
7. **ISSB release gate:** content coverage, QA, rights audit, accessibility, mobile tests, CI and production health. Only then activate CSS as a learner track.
8. **CSS Coming Soon shell:** after ISSB gate, add track selector/card and CSS information page. Keep CSS study routes Coming Soon until CSS gate.
9. **CSS full process and syllabus:** official annual process, candidate checklist, compulsory/optional subjects, MPT, written papers, psychological assessment and viva.
10. **PDF workspace:** private page-cited extraction and original study outputs with limits, deletion and rights safeguards.
11. **Admin entitlements/Premium preview:** server-side grant/revoke, 25% preview, audit logs and WhatsApp enquiry. No payments yet.
12. **APK packaging:** build/test signed Android TWA/APK; add real download button only after verified release artifact.
13. **Monetisation readiness:** adult/legal ownership, provider compliance, transparent plans, payment-provider review, refund/support/tax policy, then optional payments only with explicit approval.
14. **AI and voice:** only after provider age, privacy and cost gates pass; test text before voice.

## Release acceptance criteria
- [ ] Existing accounts, passwords, enrolments, attempts, notes and progress remain intact.
- [ ] ISSB and CSS have distinct route namespaces, syllabi, question banks, tests and analytics; shared content is stored once and reused.
- [ ] CSS remains clearly Coming Soon until its release gate passes.
- [ ] Every ISSB visual reasoning item is original/licensed, mobile-readable, accessible and answer-verified.
- [ ] International facts/current affairs have reliable sources and review dates.
- [ ] No commercial book/app question banks, screenshots or proprietary plates are copied.
- [ ] APK button is enabled only for a signed, verified Android release; browser install remains available.
- [ ] App is internet-first; full offline functionality is not promised.
- [ ] Free/Premium entitlements are server-enforced and admin actions audited.
- [ ] No payment or paid-provider usage starts without explicit approval and legal/age/provider review.
- [ ] No production migration without SQL review, exact DB confirmation, backup and successful non-production test.
- [ ] CI, typecheck, lint, build, browser tests, security checks and production verification pass.

## Research sources for the expanded roadmap
- [ISSB official Selection System](https://www.issb.gov.pk/selection-system) — the Board says its activity structure is flexible and adjusted to service requirements.
- [ISSB official Candidate Guidelines](https://www.issb.gov.pk/guidelines) — candidate conduct, communication, academic preparation and general guidance.
- [FPSC CSS MPT and Main Rules](https://www.fpsc.gov.pk/MPTandMAIN?section=CSS+Rules) — use the currently posted rule version.
- [FPSC CSS Rules PDF](https://cp.fpsc.gov.pk/mpt/Final_Approved_Rules_CE-2019_and_onwards.pdf) — process/stage framework; check amendments before coding each annual cycle.
- [FPSC official syllabus and examination information](https://www.fpsc.gov.pk/) — retrieve current syllabus and annual notices, not stale third-party summaries.
- [FPSC psychological assessment and viva guidance](https://fpsc.gov.pk/uploads/publications/1767036303456_Instructions_-guidelines-and-forms-relating-to-Psychological-Assessment-and-Viva-Voce.pdf) — verify applicable exam-year version.
- [Android Trusted Web Activities](https://developer.android.com/develop/ui/views/layout/webapps/trusted-web-activities) — official Android packaging route for a PWA, subject to Digital Asset Links and release validation.
- [Softonic ISSB app reference](https://issb-guide-complete.en.softonic.com/android) — feature/topic discovery only; do not copy app assets or question content.
- [Scribd ISSB Guide Book](https://www.scribd.com/document/701913514/ISSB-Guide-Book) and [Taleem360 interview Q&A](https://www.taleem360.com/issb-interview-most-repeated-questions-and-answers-in-pdf-0vf) — topic discovery only.

**Open source input:** The exact Noor Forces Academy PDF is not present in accessible project files or exact prior-link records. Do not claim its contents have been reviewed until its actual file/link is accessible.
