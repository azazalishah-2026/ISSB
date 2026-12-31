# Dual-Track Academy — Product and UX Architecture
**Status:** Design baseline for implementation  
**Date:** 2026-12-26  
**Branch:** `issb/dual-track-redesign`  
**Priority:** Build the shared platform and ISSB learning experience first. CSS architecture and data are prepared but learner access stays locked.

## 1. Product model

The product has two independent preparation tracks:
- **ISSB Preparation** — active track; full learner access and first implementation priority.
- **CSS Preparation** — designed and content-mapped, visible as a separate track card with a clear **Coming Soon / Locked** state. No CSS course, quiz, practice, enrolment or progress routes are accessible until its release gate passes.

A user's profile has a **Preparation Track** setting with two visually distinct options:
1. ISSB — Active
2. CSS — Coming Soon / Locked

The selector may preview the CSS track card and its roadmap, but choosing CSS before release must not silently switch the active learning workspace or expose incomplete routes. It should explain that ISSB remains the active track while CSS is being completed. Once CSS passes its release gate, the same selector can switch workspaces without creating a second account.

Track choice is a preference, not a separate identity. Keep authentication, account ID, email, security settings and shared learning history independent of track selection. Maintain separate progress, enrolments, attempts, bookmarks and mock results by `track_id`.

## 2. UX and navigation redesign

### First-use flow
1. Welcome screen explains the two preparation pathways.
2. User sees two track cards, not a confusing mixed dashboard.
3. ISSB card is active and shows its learning journey.
4. CSS card has a restrained lock treatment, syllabus preview, planned modules and expected release checklist; all learning actions are disabled.
5. User creates/updates account profile.
6. User completes a lightweight readiness profile and chooses a study schedule.
7. Dashboard shows the active track, next recommended lesson, due revisions, current-affairs updates and readiness gaps.

### Profile and track switch
- Add a dedicated **Preparation Track** panel to Account/Profile.
- Each card shows track name, purpose, current status, content coverage and switch/preview action.
- Preserve current account and all learner data.
- If CSS is locked, selecting it opens a Coming Soon explanation; it does not switch into a broken or empty CSS workspace.
- After CSS launch, switching tracks changes curriculum navigation and track-specific analytics while retaining the same login.
- Add a visible active-track label in the header, dashboard and mobile navigation.
- Never duplicate a shared topic just because it is mapped to both tracks.

### Separate visual identity
ISSB:
- Leadership, selection-readiness and service-awareness identity.
- Deep navy/blue foundation with a restrained warm accent.
- Dashboard focuses on learning journey, reasoning practice, self-reflection, interview communication, Pakistan/world knowledge and current readiness.

CSS:
- Civil-service, scholarship and analytical-writing identity.
- Distinct emerald/teal and neutral academic visual language.
- Dashboard architecture reserved for syllabus coverage, MPT, compulsory/optional subjects, essay/precis, answer writing, current affairs, past-paper practice and stage tracking.
- CSS design may be previewed, but all actions remain locked before release.

Shared components:
- Account/profile, search, source citations, bookmarks, notes, accessibility controls, notifications, calendar, knowledge atlas and current-affairs reader.
- Shared components inherit track context and permissions.
- Mobile-first, low-bandwidth, keyboard accessible, readable typography and no decorative animation that slows learning.

## 3. Content architecture: shared once, mapped many times

Canonical knowledge entities live once:
- `knowledge_items`
- `lessons`
- `question_items`
- `source_records`
- `current_affairs_items`
- `visual_assets`

Track mappings are separate:
- `track_curriculum_nodes(track_id, node_id, syllabus_version, depth, learning_objectives, assessment_profile)`
- `track_question_mappings(track_id, question_id, node_id, assessment_style)`
- `track_course_mappings(track_id, course_id, sequence, release_state)`

Track IDs: `issb`, `css`, `shared`. A shared lesson is stored once and mapped into one or both curricula. Track-specific objectives, explanations, assessment formats and depth may differ without duplicating the source fact. CSS-only material remains unavailable to ISSB learners unless intentionally mapped to ISSB.

Learner records must be track-scoped:
- `track_enrolments`
- `track_progress`
- `track_attempts`
- `track_revision_queue`
- `track_bookmarks`
- `track_readiness_snapshots`

Do not run database migrations as part of this design task. First inspect current schema and existing user data, design additive migration(s), test on a disposable/non-production database, verify backups and obtain explicit approval before production execution.

## 4. ISSB candidate biodata and personal-information preparation

Add an **ISSB Candidate Profile & Biodata Practice** module. It is a preparation worksheet and not an official submission form unless a current official ISSB document explicitly confirms a form and version.

Suggested sections:
- Basic candidate identity fields for practice: name as shown on identity document, date of birth, contact details and city/domicile.
- Education history: school/college/university, examination, board/university, year, subjects, marks/grades and current study status.
- Family/background reflection: only fields actually requested by a current official form; provide a skip option and explain privacy.
- Activities and interests: genuine hobbies, sports, clubs, responsibilities, volunteering and personal achievements.
- Self-reflection: strengths, areas for development, meaningful experiences, motivation and future goals.
- Service awareness: preferred service/entry only where the candidate has confirmed current eligibility and official recruitment information.
- Consistency review: identify blanks, inconsistent dates and mismatches between profile and supporting documents.
- Printable/downloadable personal preparation sheet, with a clear watermark: **Practice copy — not an official application**.

Privacy requirements:
- Do not collect CNIC/Form-B numbers, full home address, passwords, financial details, medical records or sensitive family details merely for practice.
- Keep optional sensitive reflections out of cloud storage by default. Prefer local-only draft or explicit user-initiated export; provide delete controls.
- Do not claim the app submits the form to ISSB or stores an official application.
- Do not invent an official biodata template. When a genuine official form is available, store the original link, issuing body, version/date and field-by-field explanation.

## 5. CSS candidate profile and application-preparation workspace (locked)

Prepare the architecture and reference content, but do not expose learner access yet.

Profile preparation:
- Candidate name and identity details checklist (do not store identity numbers in the academy by default).
- Date-of-birth and eligibility reference date per exam year.
- Degree, division/grade, university, completion date and equivalence checklist where relevant.
- Domicile and applicable quota/relaxation document checklist.
- MPT qualification year/status and attempt history, based on current rules.
- Optional subject selection planner with group-conflict validation against the current official syllabus/rules.
- Occupational group preference planner only when the current notice calls for it.
- Application history checklist, admission certificate, exam centre and required documents.
- Later-stage readiness: written papers, medical, psychological assessment, viva voce and final merit/allocation, all governed by current official rules.

Application guidance must be versioned per CSS examination year. Never use CE-2026 requirements as if they automatically apply to CE-2027 or later. The portal can help users prepare and deep-link to FPSC; it must not collect FPSC credentials, automate login, submit applications, or claim to be an official FPSC integration.

## 6. Official notices, schedules and deadline intelligence

### ISSB source registry
- Schedule: https://www.issb.gov.pk/issb-schedule
- Selection system: https://www.issb.gov.pk/selection-system
- Candidate guidelines: https://www.issb.gov.pk/guidelines
- Eligibility: https://www.issb.gov.pk/eligibility
- Ineligibility: https://issb.gov.pk/ineligibility
- Official downloads: https://issb.gov.pk/downloads
- Joining instructions: https://www.issb.gov.pk/documents/Joining-Instructions.pdf
- Contact: https://issb.gov.pk/contact

### CSS source registry
- FPSC official portal: https://www.fpsc.gov.pk/
- CSS rules: https://www.fpsc.gov.pk/MPTandMAIN?section=CSS+Rules
- MPT rules: https://fpsc.gov.pk/MPTandMAIN?section=MPT+Rules
- CSS syllabus: https://www.fpsc.gov.pk/Syllabuses?section=CSS+Syllabi
- Candidate portal: https://online.fpsc.gov.pk/
- CSS application portal: https://apply.fpsc.gov.pk/css/
- Official announcements and notices: https://www.fpsc.gov.pk/

### Current verified observations (2026-12-26)
- ISSB currently publishes a tentative schedule for Nov 2026–May 2027 and explicitly warns it may change. The app must display the date checked, mark it tentative and direct candidates to call letters and the latest official notice.
- ISSB provides official eligibility, ineligibility, joining instructions and download pages; use those as source material rather than unofficial coaching claims.
- FPSC's online portal currently displays CSS CE-2027 MPT and written-exam application notices/portals. These are live portal states, not a substitute for the full notice, rules or candidate-specific eligibility.
- FPSC cautions that online application information is treated as final and advises candidates to verify entries. The academy should include a pre-submit checklist and warn users to review every field.

### Update service design
- Maintain a registry of official URLs and source categories; poll only public pages and feeds at a conservative interval.
- Store source URL, fetched timestamp, content hash, extracted title, publication date, effective date, exam year, notice category, original file URL and verification state.
- Detect changes, but do not automatically publish a deadline from an unverified page parse. Put changed records into a review queue.
- Display statuses: Official / Tentative / Updated / Superseded / Needs verification.
- Show Pakistan Standard Time and the original timezone if stated by the issuing body.
- Send reminders only after the date and exam year are verified. Users can choose reminder preferences.
- Keep archived versions so users can see what changed.
- If an official page is unavailable, show last checked time and the direct official link; never fabricate a deadline.
- Do not scrape login-only candidate records or bypass access controls. Do not collect user portal passwords or automate application submission.

## 7. Forms, documents and application guidance library

ISSB:
- Entry-specific eligibility and age/education criteria explainer.
- Candidate biodata practice worksheet.
- PIQ preparation and consistency checklist.
- Original documents checklist based on current joining instructions and candidate call letter.
- Education certificates/result cards/equivalence/domicile checklist where applicable.
- Entry-specific call-letter checklist and official reporting instructions.
- Candidate centre/contact details and official downloads.
- A four-day assessment overview only as a general orientation where supported by official guidance; explicitly say the call letter/current instructions take precedence.

CSS:
- Eligibility calculator using the exact exam year's official rules; show assumptions and never issue an official eligibility verdict.
- MPT registration/application steps.
- Written exam application profile checklist.
- Optional subject selection and syllabus map.
- Fee payment and PSID guidance based on current official notice; never ask for banking credentials or process payment.
- Documents and hard-copy submission checklist only when the current notice requires it.
- Admission certificate and exam-centre reminders.
- Post-written stages and viva/psychological/medical guidance according to current rules.

## 8. Learning and assessment experience

ISSB learner journey:
- Diagnostic → foundation → guided lesson → easy practice → intermediate → advanced → timed mixed practice → mock → mistake review → spaced revision → readiness report.
- Broad topic library with no fixed exhaustion point.
- Every course has objectives, prerequisites, lesson notes, examples, fresh questions, answer explanations and cumulative assessment.
- Interview/biodata work encourages genuine self-knowledge and accurate statements, not memorised scripts.

CSS future learner journey:
- Eligibility and MPT readiness → MPT subject map → written syllabus map → compulsory subjects → optional subject planner → essay/precis/answer writing → past-paper analysis → timed papers → medical/psychological/viva stage guidance → official merit/allocation references.
- Version every syllabus and rule by CE year.
- Separate CSS question bank and progress analytics from ISSB.

## 9. Safety, accuracy and integrity
- No pass, recommendation, merit position or allocation guarantee.
- No invented "leaked", "sure-shot" or guaranteed questions.
- No coaching to fake personality, fabricate biodata, hide relevant facts or misrepresent achievements.
- No collection of portal credentials or identity documents by default.
- Do not present third-party apps/books/videos as official sources. Use them to discover missing subject coverage; create original explanations and questions.
- YouTube learning references may be linked and summarized in original words; do not reproduce transcripts or copyrighted passages.
- Provide source links, last-checked dates, corrections and uncertainty labels.
- AI features remain optional and disabled until provider age rules, privacy, safety, cost and explicit project approval are satisfied.

## 10. Implementation sequence

### Phase A — safe foundation
1. Inventory current route tree, account model, auth/profile API, database tables, progress/attempt records and current-affairs setup.
2. Define canonical content schema and track mapping; no destructive migration.
3. Build dual-track welcome/profile selector with ISSB active and CSS locked.
4. Add track label and active-track navigation state without changing existing learner records.
5. Build ISSB candidate biodata practice worksheet and privacy-first local draft/export.

### Phase B — ISSB first
6. Expand ISSB curriculum and original question banks.
7. Build ISSB readiness dashboard, practice, mocks and progress.
8. Add official ISSB schedule/notices centre with verification queue, freshness indicators and direct official links.
9. Add entry-specific application guidance and candidate document checklist.
10. Test mobile layout, accessibility, route guards, existing account continuity and no-regression.

### Phase C — CSS completion while locked
11. Build CSS content inventory, syllabus versioning, application/profile preparation, MPT/written/optional subject data and distinct design system.
12. Test all CSS pages behind a server-enforced release gate; no learner access.
13. Complete CSS data review and official source verification.

### Phase D — release
14. Run full test suite and security/privacy review.
15. Confirm data migration/backups and obtain explicit approval for any production migration.
16. Open CSS only after the independent release checklist passes.

## 11. Acceptance checklist
- [ ] Profile displays ISSB and CSS options.
- [ ] ISSB is active by default; CSS clearly locked.
- [ ] Selecting locked CSS cannot expose incomplete content or corrupt active-track state.
- [ ] Existing accounts, progress, enrolments and attempts remain intact.
- [ ] Shared topics have one canonical content record and separate curriculum mappings.
- [ ] ISSB and CSS progress/question banks remain isolated.
- [ ] ISSB biodata practice worksheet is labelled non-official and privacy-first.
- [ ] CSS profile/application workspace is designed but learner-inaccessible.
- [ ] Official schedule/notice pages show source, exam/entry, status and last-checked date.
- [ ] No guessed or stale deadlines are shown as current.
- [ ] No external portal credentials or payment details are collected.
- [ ] No production migrations, billing, AI API spend or paid services without explicit approval.
