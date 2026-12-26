# ISSB Master Academy — Verified Roadmap

**Baseline:** `main` at `b6d4eb3d2f2e857ccc52f4e97ca060ec966742e5`  
**Roadmap created:** 2026-12-25  
**Product:** Independent, English-first ISSB learning and general-knowledge academy. This is not an official ISSB product and cannot predict selection or guarantee CSS/PMS results.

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
