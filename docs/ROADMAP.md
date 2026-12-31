# ISSB Master Academy — Final Product & Delivery Roadmap

**Document status:** Consolidated master roadmap / source of truth  
**Last researched and updated:** 29 December 2026  
**Working branch:** `issb/dual-track-redesign`  
**Product:** One Pakistan-focused preparation academy with two distinct tracks: **ISSB (first priority)** and **CSS (separate, locked until its own release gate)**.  
**Important:** This is an independent learning platform. It is not affiliated with ISSB, FPSC or the Government of Pakistan and cannot guarantee selection, passing, merit position or service allocation.

---

## 1. Product vision

Build a polished, reliable, mobile-first academy that helps learners understand the full preparation journey, learn concepts properly, practise repeatedly, identify weaknesses and keep improving over time.

The platform must be more than a static notes app or a collection of MCQs. It should combine:

- Structured curriculum and guided learning paths.
- Original lessons, examples, diagrams, maps, timelines and visual exercises.
- Large, expandable question banks with explanations and validated answer keys.
- Timed practice, mock examinations and realistic practice workflows.
- Retrieval practice, spaced revision, mistake analysis and adaptive recommendations.
- Pakistan and world knowledge with no arbitrary topic ceiling.
- Current affairs and official notices with visible sources and freshness status.
- Candidate profile, biodata/application-preparation worksheets and document checklists.
- Progress analytics that explain strengths and learning gaps without pretending to predict selection.
- A consistent, attractive and accessible interface where every visible action has a defined, tested outcome.

### What “infinite learning” means

Do not promise literally infinite prewritten content. Build an **open-ended content system** that can grow continuously without redesigning the application:

1. Content is organised by syllabus, subject, topic, subtopic, skill, difficulty and learning objective.
2. New approved lessons, facts, questions, diagrams, current-affairs items and mock blueprints can be added without changing learner identity or existing progress.
3. Question pools support controlled variation, but generated questions must be validated before being treated as answer-key material.
4. Learners receive fresh questions, due revisions, weak-area practice and mixed-topic sessions.
5. Repeated practice does not simply recycle the same small set in a fixed loop.
6. The system records content version and learner attempt version so corrections do not corrupt historical results.
7. Every content area has a coverage dashboard showing what exists, what is missing, what is reviewed and what is due for update.

No fixed 7-, 14-, 30- or 45-day plan should be the ceiling. Provide guided 7/14/30/45-day plans as entry points, then continue into an ongoing mastery pathway.

---

## 2. Non-negotiable delivery principles

1. **ISSB first.** CSS can be designed and its data model prepared in parallel, but CSS learner routes remain locked until the ISSB release gate is met and the CSS gate is separately approved.
2. **Preserve users.** Never delete, reset or silently transform existing accounts, passwords, enrolments, attempts, notes or progress.
3. **No production database changes without approval.** Inspect schema and data first; prepare additive SQL; review it; test on a disposable/non-production database; verify backup/restore; explain impact; obtain explicit approval before applying to production.
4. **No unverified completion claims.** A Git commit is not a successful build; a successful build is not a successful deployment; a deployment is not proof that all user flows work.
5. **No secret exposure.** API keys, database credentials, cron secrets, OAuth secrets and signing keys stay server-side and out of Git, browser bundles, logs and screenshots. Never use public `VITE_` variables for secrets.
6. **No surprise cost.** Do not activate paid plans, AI usage, voice, SMS, storage, hosting upgrades, payment providers or recurring schedules without explicit approval. Prefer bounded free-tier-compatible options and show limits before enabling them.
7. **AI is optional.** Core learning, search and practice must work without a model key. Never label deterministic local search as generative AI.
8. **Official sources govern policy.** ISSB and FPSC rules, syllabus, dates, eligibility and instructions must come from current official documents. Coaching material and third-party apps are only topic-discovery references.
9. **Content integrity.** Do not copy commercial guidebooks, proprietary question banks, test plates, app screenshots, illustrations or full copyrighted articles. Create original explanations, questions and visuals; cite factual sources.
10. **Honest preparation.** Teach skills, confidence, communication, teamwork, self-awareness and integrity. Do not coach candidates to fabricate biodata or memorise supposedly perfect personality-test answers.
11. **Safe practical guidance.** Group/outdoor activities are explained only at a general, supervised, safety-first level. No dangerous stunts, weapon/tactical instruction or hazardous obstacle replication.
12. **Privacy by default.** Collect the minimum information needed. No CNIC/Form-B numbers, passwords, banking credentials or sensitive family/medical details in practice worksheets by default.
13. **Accessible and responsive.** Design for Pixel/Android phones, smaller screens, keyboard use, readable contrast, reduced motion, low bandwidth and graceful loading/error states.
14. **No manipulative design.** No fake urgency, misleading scores, hidden charges, dark patterns or paywalls around account security and privacy.

---

## 3. Verified project baseline and current branch state

### Existing application baseline (repository audit)

- React 19, TanStack Start/Router, TypeScript and Tailwind.
- Better Auth email/password authentication and PostgreSQL-oriented persistence.
- Vercel deployment.
- Existing dashboard, practice, courses, study library, Knowledge Atlas, Current Affairs Centre, progress, account/profile and owner/support areas.
- Existing ISSB material includes verbal/non-verbal starter banks, WAT/TAT/SRT/SCT prompts, interview prompts, English, mathematics, science, Pakistan history and world knowledge.
- Earlier content baseline: 8 courses × 6 original lessons = 48 lessons; 16 study-library chapters.
- Existing study plans included 7/14/30-day options but the audit found a repeating seven-day task rotation rather than 30 unique progressive days.
- Course join navigation, lesson-to-practice links, original SVG story scenes and some progress/search improvements were previously implemented on project branches.
- Current Affairs Centre route and importer work exist, but its archive migration `0004_current_affairs.sql` was still awaiting review/application in the earlier audit; archive sync must remain disabled until the database operation is explicitly approved and completed.
- The existing offline assistant is deterministic local search, not a generative AI assistant. Existing PWA caching is limited and does not mean the entire academy works offline.
- The app is browser-installable as a PWA. No verified signed APK has been delivered yet.

### Work already recorded on project branches

- `main`: earlier master roadmap update, commit `174e6ffc2b83d56ded24e0eb0cf911852dbf227a` (per previous project record).
- `issb/content-master-plan`: `docs/ISSB-CONTENT-MASTER-PLAN.md`, a broad ISSB curriculum and learning-engine blueprint.
- `issb/dual-track-redesign`: `docs/DUAL-TRACK-ARCHITECTURE.md`, `src/data/preparation-tracks.ts`, `src/components/preparation-track-selector.tsx`, and account-page selector integration.
- Latest previously verified branch commit: `49a500be0c8a3134880cdf218cacdb0d290561cb`.
- The account selector is branch-only. CSS remains locked. The selector is not proof of a complete track-switching engine.
- Full biodata forms and live official-notice synchronisation are not yet complete.
- No successful CI run or production deployment was verified for the latest dual-track branch at the time of the earlier audit.

This roadmap consolidates the earlier documents; it does not claim those planned features are already implemented.

---

## 4. Two-track academy architecture

### ISSB Preparation — active priority

ISSB is the first complete learner experience. It receives the first full curriculum, question-bank, mock, interview, knowledge, current-affairs, profile, UX and quality work.

### CSS Preparation — independent and locked

CSS has its own curriculum, visual identity, content model, question banks, exam workflow, progress, mocks and release checklist. It can be populated and reviewed while ISSB remains the priority, but learners must see **Coming Soon / Locked** until CSS is genuinely complete.

### Profile track selector

The profile/account area presents two clear cards:

- **ISSB — Active**
- **CSS — Coming Soon / Locked**

While CSS is locked, pressing its card must show a clear explanation and preview only; it must not switch the learner into incomplete routes. Once CSS passes its independent release gate, the same account can switch tracks without creating another login.

The active track should be visible in the header, dashboard and navigation. Track selection is a preference, not a second identity.

### Shared content without duplication

Store canonical facts, concepts, source records, lessons and suitable shared questions once. Map them into ISSB and/or CSS using track-specific curriculum mappings, learning objectives, depth and assessment styles.

Shared candidates include English, mathematics/quantitative reasoning, science, Pakistan history/geography/affairs, world geography/history, international organisations, current affairs, critical thinking and information literacy.

Keep separate by track:

- Curriculum sequence and syllabus version.
- Enrolments and course completion.
- Attempts, marks and mock results.
- Revision queue and mastery.
- Track-specific question mappings and assessment rubrics.
- Bookmarks/notes where context is track-specific.
- Readiness/progress dashboards.

A shared source fact can support different explanations and questions for each track without copying the underlying fact record.

**Suggested logical entities (adapt to the actual schema after inspection):** `tracks`, `curriculum_nodes`, `track_curriculum_mappings`, `content_items`, `source_records`, `question_items`, `question_versions`, `track_question_mappings`, `learner_track_progress`, `attempts`, `revision_queue`, `mock_blueprints`, `official_notices`, `notice_versions`, `candidate_worksheets`.

Do not create these tables until the current schema, naming conventions, constraints, data volume and migration strategy have been reviewed.

---

## 5. ISSB complete curriculum — broad coverage with no artificial ceiling

Build a curriculum graph, not a flat menu. Each topic needs objectives, prerequisite knowledge, lessons, examples, practice, explanations, revision prompts and an assessment mapping.

### A. ISSB process and candidate literacy

- Purpose and role of ISSB in the commissioning pathway for Army, Navy and Air Force.
- Difference between initial recruitment/screening and ISSB assessment.
- Selection-system overview and the roles of relevant assessors, based only on current official descriptions.
- Candidate responsibilities, call-letter instructions, reporting, documents and centre guidance.
- Entry/service/course awareness and where official entry-specific instructions are found.
- Eligibility and ineligibility awareness with links to the exact official source and applicable entry.
- Common misinformation, outdated schedules, unofficial claims and unfair means.
- Preparation planning, personal readiness checklist and question-reporting/correction process.
- Explain that official activities and sequences can change; a coaching website's timing or question count is not guaranteed.

### B. Verbal intelligence and reasoning

- Number series: arithmetic, geometric, squares, cubes, primes, alternating and mixed rules.
- Alphabet and letter series, reverse alphabet, position values and letter patterns.
- Analogies: function, category, part-whole, cause-effect, tool-user, degree and relationships.
- Coding/decoding, substitution, shifts, symbol rules and pattern discovery.
- Classification and odd-one-out: words, numbers, letters, categories and relationships.
- Vocabulary: synonyms, antonyms, roots, prefixes, suffixes, context clues, collocations and commonly confused words.
- Grammar: parts of speech, tenses, subject-verb agreement, articles, prepositions, pronouns, modifiers, clauses, conditionals, voice, narration and punctuation.
- Sentence correction, completion, cloze passages and paragraph completion.
- Reading comprehension: main idea, inference, tone, fact/opinion, evidence and conclusion.
- Verbal logic: syllogisms, assumptions, deductions, ordering, ranking and argument evaluation.
- English and Urdu comprehension/communication practice, with optional Roman Urdu explanations for difficult concepts.

### C. Non-verbal and spatial reasoning

Use original, rights-cleared vector/SVG question plates with accessible labels and mobile zoom:

- Shape/pattern completion.
- Figure matrices and rule-based transformations.
- Rotation and reflection.
- Mirror/water-image concepts.
- Paper folding/cutting concepts.
- Embedded figures and shape classification.
- Sequence and odd-figure-out.
- Spatial orientation and 2D/3D visualisation.
- Counting shapes and visual relationships.
- Progressive difficulty from one-rule to multi-rule problems.

Every item needs a validated answer, a clear step-by-step explanation, a unique ID, difficulty, skill tag, original asset provenance and a mobile rendering test. Never use blurry, copyrighted or misleading diagrams.

### D. Quantitative aptitude and mathematics

- Number sense, place value, operations, fractions, decimals, percentages and ratios.
- Averages, proportion, rates, speed/time/distance and unit conversions.
- Profit/loss, simple interest and practical arithmetic.
- Algebraic expressions, equations, inequalities and sequences.
- Geometry: lines, angles, triangles, quadrilaterals, circles, perimeter and area.
- Mensuration, volume and surface-area foundations.
- Tables, charts, graphs, data interpretation and basic statistics.
- Probability and logical counting at an appropriate level.
- Estimation, mental maths, multi-step word problems and error checking.
- Formula library with symbols, units, worked examples and common mistakes.

### E. General science and everyday understanding

- Physics foundations: motion, force, energy, heat, light, sound, electricity and magnetism.
- Chemistry foundations: matter, elements, compounds, mixtures, atoms, reactions and everyday chemistry.
- Biology: cells, human body systems, plants, ecology, genetics basics and public health literacy.
- Earth and space science: weather, climate, Earth structure, solar system and astronomy basics.
- Environment, water, energy, sustainability and scientific method.
- Everyday machines and mechanical principles at safe conceptual level.
- Units, measurement, diagrams and scientific reasoning.
- Distinguish established facts, estimates and developing research.

### F. Psychological-test familiarisation and self-reflection

- WAT: understand timed word-association format; practise original neutral prompts and reflective writing.
- TAT: interpret original, non-disturbing story scenes; practise coherent story structure and realistic problem-solving.
- SCT: sentence-completion familiarisation in English and Urdu; encourage honest self-expression.
- SRT: everyday decision-making scenarios; practise clear, responsible and realistic responses.
- Self-description and personal reflection: strengths, improvement areas, values, experiences and goals.
- OPI/personality inventories: only explain the general purpose when confirmed by current official guidance; never claim to reproduce confidential instruments.
- Do not score personality as a diagnosis or teach a memorised “ideal personality”.
- Never claim private prompts are actual, leaked or guaranteed ISSB questions.

### G. Communication, group participation and leadership development

- Group discussion: listening, concise contributions, evidence, respectful disagreement and turn-taking.
- Lecturette/public speaking: topic understanding, structure, clarity, timing and delivery.
- Planning exercises: identify the problem, constraints, priorities, resources, risks and a reasoned plan at a conceptual level.
- Teamwork, cooperation, initiative, responsibility and constructive conflict handling.
- Leadership reflection through school, study, community and supervised activities.
- English and Urdu communication, vocabulary, grammar, clarity and confidence.
- Feedback focuses on communication and reasoning, not simulated selection verdicts.
- Any outdoor/physical preparation content remains general, age-appropriate, supervised and safety-first.

### H. Interview preparation

Build a structured interview library with question families and adaptive follow-ups:

- Personal background and education.
- Genuine hobbies, interests, books, sports and activities.
- Family/background only where an official form genuinely asks for it; make sensitive fields optional.
- Academic subjects and learning experiences.
- Strengths, areas for development, responsibilities and achievements.
- Motivation for service and understanding of the role.
- Pakistan studies, geography, history and current affairs.
- International awareness and general science.
- Service awareness based on official public information.
- Ethical dilemmas, teamwork, decision-making and self-reflection.
- Clear answer structures and examples without fabricated personal stories.
- Mock interview mode: one question at a time, optional follow-up, learner response, evidence-based feedback on clarity, relevance, honesty, factual accuracy and communication.
- Label every simulation as academy practice, not an official ISSB interview or selection prediction.

### I. Pakistan knowledge atlas

- Constitutional and historical timeline, independence movement and major national milestones.
- Constitution, federal structure, Parliament, judiciary and public institutions at an educational level.
- Provinces, territories, divisions, districts and administrative geography with versioned boundaries.
- Cities, capitals, rivers, dams, lakes, deserts, mountain ranges, peaks and passes.
- Population and census facts with census year clearly stated.
- Economy, agriculture, industries, transport, energy, education, health and environment.
- Culture, languages, literature, heritage and regional diversity.
- Pakistan's geography and regional/global relations.
- Armed Forces public institutional knowledge, roles and history only at a non-operational, public-information level.
- Maps, timelines, labelled diagrams, comparison cards and original quizzes.

### J. World knowledge and international affairs

- Countries and territories with a clearly stated counting convention.
- Capitals, administrative capitals, currencies, official languages and regions.
- Continents, oceans, seas, mountains, rivers, deserts, climate zones and map literacy.
- World history, ancient and modern civilisations, major transitions and decolonisation.
- International organisations: UN system, agencies, headquarters, mandates, memberships and major agreements.
- Global economy, trade, development, energy, climate and technology.
- International law and diplomacy foundations.
- Regional organisations and South Asian affairs.
- Major global institutions, summits and treaties with source and effective date.
- Avoid treating disputed territories or political status as simple settled facts; provide neutral context and source notes.

### K. Current affairs and general awareness

- Pakistan, regional and international affairs.
- Governance, economy, public policy, diplomacy, science, technology, health, climate, education and society.
- Daily/weekly/monthly digests and topic-based explainers.
- Timeline: what happened, when it happened, why it matters, key stakeholders and likely syllabus relevance.
- Distinguish fact, analysis, opinion and forecast.
- Every changing claim carries original source, publication date, event date (if known), last-checked time and confidence.
- Never turn a headline into an unverified fact. Office-holder changes require authoritative confirmation and review.
- Provide short revision cards and original questions from verified summaries.

### L. Academic foundation and study skills

- English, mathematics, science, Pakistan/world knowledge and reasoning prerequisites.
- Reading strategies, note-making, memory techniques and retrieval practice.
- Study planning, focus, time management and reflection.
- Explain concepts from beginner level before moving to advanced applications.
- Glossary, formula sheet, topic maps and prerequisite links.

---

## 6. CSS complete curriculum — separate product, locked for now

CSS must be developed from the latest FPSC rules, syllabus, annual notices and official instructions. CSS is not just an MCQ section: it needs long-form writing, analytical depth and exam-stage management.

### A. CSS process and candidate journey

- Annual notice and exam-year-specific eligibility.
- MPT registration and qualifying stage, where required by the current rules.
- Written examination application and documents.
- Written examination and paper structure.
- Medical examination, psychological assessment and viva voce.
- Merit, preferences and allocation concepts under current rules.
- Annual dates, fees, age cut-offs, educational requirements and domicile rules must be versioned by exam year.
- Never use an old year's dates or optional-subject groups as current policy.

### B. Compulsory subjects

Map every topic to the current FPSC syllabus and its version:

- English Essay.
- English (Precis and Composition).
- General Science & Ability.
- Current Affairs.
- Pakistan Affairs.
- Islamic Studies or the applicable comparative-study option.

Each subject requires structured lessons, definitions, examples, original MCQs where relevant, written-answer practice, marking rubrics, timed papers and revision.

### C. Optional subjects

- Catalogue every currently offered optional subject by official group, code, marks and selection constraint.
- Build a subject-combination planner that validates the current FPSC rules.
- Provide subject-specific curriculum maps, reading lists, notes, original practice and past-paper analysis.
- Track chosen subjects and progress separately.
- Do not rely on outdated coaching charts or assume a combination is valid without rule validation.

### D. Written skills and examination practice

- Essay thesis, outline, argument, evidence, structure, coherence and conclusion.
- Precis, comprehension, grammar, sentence correction and expansion.
- Analytical and critical writing.
- Answer planning, question command words, introductions, headings, evidence and time allocation.
- Subject-specific answer rubrics and self-review.
- Timed paper simulations and original model answers.
- Distinguish official past papers from academy-created practice.

### E. MPT, post-written and interview

- MPT topic maps and current pattern only from the relevant official notice/rules.
- Original practice MCQs with explanations and progress reports.
- Psychological-assessment and viva guidance from the applicable official instructions.
- Current-affairs discussion, profile reflection and interview practice.
- CSS post-written preparation must not be mixed with ISSB psychological tests; the purpose and process differ.

### CSS release gate

CSS remains locked until the current official process map, compulsory syllabus, optional catalogue, subject planner, MPT, written practice, post-written guidance, annual-rule versioning, sources, privacy, mobile UX and automated tests are complete.

---

## 7. Biodata, candidate profile and application-preparation workspace

### ISSB Candidate Profile & Biodata Practice

Build a guided, section-by-section worksheet labelled prominently:

**“Practice worksheet — not an official ISSB form and does not submit an application.”**

Suggested sections:
- Basic profile fields only as necessary for practice.
- Education history and academic record.
- Genuine interests, hobbies, responsibilities and achievements.
- Personal reflection: strengths, areas for development, motivation and goals.
- Preparation checklist and document checklist based on current official joining instructions.
- Review page showing missing optional sections and consistency checks.
- Printable/exportable personal copy under the learner's control.

Do not collect CNIC/Form-B numbers, passport numbers, passwords, bank details or unnecessary sensitive information. Avoid sensitive family/medical fields unless a current official form specifically requires them; even then, explain the purpose, make the practice worksheet optional and do not transmit the information to AI.

### CSS Profile & Application Preparation

When CSS is ready:
- Profile and academic history organiser.
- Optional-subject selection worksheet with official-rule validation.
- Exam-year milestones and checklist.
- Document checklist and application-preparation notes.
- Essay/writing profile and study plan.
- Clear warning that this is not the FPSC portal and cannot submit an official application.

### Privacy and data handling

- Prefer local draft storage for sensitive worksheet answers.
- Cloud save only with explicit user action and clear explanation.
- Allow export and deletion.
- Do not use profile/biodata content for model training or external AI by default.
- Never request portal passwords or automate official account logins/submissions.

---

## 8. Official schedules, application dates and notice monitoring

Build an **Official Updates Centre** for ISSB and CSS. It should reduce the need to hunt for updates while never pretending the academy itself is the official authority.

### Source registry

ISSB primary sources:
- https://www.issb.gov.pk/
- https://www.issb.gov.pk/selection-system
- https://www.issb.gov.pk/guidelines
- https://www.issb.gov.pk/eligibility
- https://www.issb.gov.pk/ineligibility
- https://www.issb.gov.pk/issb-schedule
- https://www.issb.gov.pk/documents/Joining-Instructions.pdf

FPSC primary sources:
- https://www.fpsc.gov.pk/
- https://www.fpsc.gov.pk/MPTandMAIN?section=CSS+Rules
- https://www.fpsc.gov.pk/Syllabuses?section=CSS+Syllabi
- https://www.fpsc.gov.pk/Schedule?section=Previous+Question+Papers%2FCSS
- https://www.fpsc.gov.pk/ (official announcements, advertisements and candidate portal links must be discovered and checked from the current official site)

### Research snapshot — 26 December 2026

- The official ISSB schedule page displayed a **tentative Nov 2026–May 2027** schedule and explicitly said it may change. It must never be hard-coded as permanent.
- FPSC search surfaced a CE-2027 public notice dated 8 November 2026. It described a tentative written-exam start of 27 January 2027 and an application deadline of 25 November 2026. These are a historical research snapshot only; the live notice and any amendments must be checked before displaying current actions.
- CSS syllabus and rules must be checked for amendments and exam-year applicability. An old PDF is not sufficient proof of the current version.

### Notice data model and review workflow

Each notice should store:
- Track and authority.
- Exam/entry year and course/induction identifier where applicable.
- Notice type: schedule, advertisement, application opening, deadline, eligibility, syllabus, rules, joining instructions, correction or cancellation.
- Official source URL and source document title.
- Published date, effective date, event date, application-open date and close date as separate fields.
- Retrieved timestamp, last-checked timestamp and content hash.
- Status: detected, needs review, verified official, tentative, superseded, withdrawn or expired.
- Change history and reviewer/audit record.

### Safe update workflow

1. Fetch only public, allowlisted official pages/documents.
2. Use bounded timeouts, request limits, source-specific backoff and idempotent checks.
3. Detect source changes by canonical URL and content hash.
4. Parse candidate dates into a review queue; do not publish parsed dates automatically.
5. Verify the actual source document and year, then approve the notice.
6. Show users the status, last checked time and official link.
7. If the source cannot be reached, show “Could not verify latest update” and the last successful check; never silently present stale dates as current.
8. Send notifications only for verified meaningful changes, with opt-in preferences and sensible frequency controls.
9. Keep source failure isolated; one unavailable website must not break the entire academy.
10. Do not scrape login-only portals, bypass access controls or submit applications on the user's behalf.

---

## 9. Research review: existing preparation apps and resources

Publicly visible product descriptions were reviewed on 26 December 2026 for feature discovery, not as authoritative exam policy.

### ISSB preparation patterns observed

- EXAMITICS highlights selection-process explanation, WAT/TAT/SCT/SRT/OPI familiarisation, mechanical aptitude concepts, communication, GTO/group preparation and interview guidance.
- GoTest describes verbal/non-verbal reasoning, mechanical aptitude concepts and timed practice.
- The previously supplied Softonic ISSB app listing is a discovery reference only.
- Official ISSB candidate guidelines are more important than coaching-centre advice and caution against rigid, superficial coaching.

### CSS preparation patterns observed

- Muqabla advertises past papers, syllabus, recommended books, compulsory-subject MCQs, performance reports, discussion and study-partner features.
- PrepTra advertises past papers, recurring-theme analysis, AI MCQs with difficulty levels and explanations, and compulsory/optional coverage.
- Pak Imtehan advertises past papers, notes, MCQs, mock tests and preparation articles.
- Aspirant CSS advertises subject courses, lectures, solved papers, mocks, vocabulary, current affairs, study reels and progress/offline features.

### What the academy should learn from this research

- Keep syllabus, topic notes, question practice, explanations and mock exams connected rather than scattered.
- Add topic-wise and subject-wise performance analytics.
- Provide past-paper mapping and trend analysis without claiming to predict future papers.
- Support discussion or peer learning only with moderation, privacy and anti-abuse controls.
- Offer vocabulary, current affairs, short revision cards and a searchable library.
- Provide a reliable low-bandwidth web experience and clear progress sync.
- Differentiate through source verification, original visual reasoning, adaptive learning, track-aware shared knowledge, honest assessment and comprehensive ISSB candidate development.

Do not copy their proprietary question banks, images, branding, layouts or paid content.

### Previously supplied user references

- Scribd ISSB Guide Book: https://www.scribd.com/document/701913514/ISSB-Guide-Book
- Taleem360 ISSB Interview Q&A: https://www.taleem360.com/issb-interview-most-repeated-questions-and-answers-in-pdf-0vf
- Softonic ISSB app listing: https://issb-guide-complete.en.softonic.com/android
- Noor Forces Academy PDF: exact file/link was not available in accessible project files or the retrieved prior context. Do not claim it has been read. When the actual file is provided, inspect topic coverage and create original learning materials rather than copying protected text or plates.

---

## 10. Frontend and interaction design — quality standard

The frontend needs a full, coherent redesign without sacrificing performance or accessibility.

### Visual system

- Distinct but related visual identity for ISSB and CSS.
- ISSB: deep navy/blue with restrained accent colours and a disciplined learning identity.
- CSS: separate teal/emerald academic identity, kept preview-only until release.
- Consistent spacing, typography scale, card density, borders, shadows, iconography and button hierarchy.
- Use a clear content hierarchy: one main page title, concise summary, primary action and secondary actions.
- Cards should be informative, not oversized; avoid both overcrowded screens and giant empty panels.
- Use original SVG/illustrations and diagrams where they teach something; do not add decorative animation everywhere.
- Respect reduced-motion preferences and keep transitions short.
- Use clear loading, empty, success, error, offline and permission-denied states.

### Navigation and key screens

- Welcome / track introduction.
- Account/profile with ISSB and locked CSS selector.
- ISSB dashboard: next lesson, daily plan, due revisions, weak topics, current affairs, mock progress and quick actions.
- Curriculum and course catalogue with clear progress and prerequisites.
- Lesson reader with objectives, explanation, worked examples, diagrams, glossary, related practice and revision.
- Practice centre with categories, difficulty, timed/untimed modes and explanations.
- Visual reasoning workspace with zoom and mobile-friendly plates.
- WAT/TAT/SCT/SRT/self-reflection practice areas.
- Interview preparation and mock interview.
- Pakistan/world Knowledge Atlas with search, filters, maps/timelines and source details.
- Current Affairs and Official Updates Centre.
- Biodata/profile worksheets and document checklist.
- Progress analytics, mistake notebook, bookmarks and revision queue.
- Private PDF workspace.
- Owner/admin content and notice review console.

### Every button must work

Create a route/action inventory for every interactive control:
- Expected action and destination.
- Loading and disabled behaviour.
- Validation and error handling.
- Success feedback.
- Keyboard and screen-reader behaviour.
- Mobile touch target.
- Automated test.

Remove dead buttons, placeholder links and fake progress. If a feature is not ready, mark it clearly as Coming Soon and do not make it look functional.

### Performance and responsive behaviour

- Debounce local searches (previous roadmap target: 180 ms).
- Cursor pagination for growing result sets.
- Lazy-load real content images; reserve dimensions to avoid layout shift.
- Compress original images where useful; use WebP with fallback and strip unnecessary metadata.
- Skeleton loaders for route data and actionable empty states.
- Optimistic progress updates only when rollback is safe and tested.
- Avoid unnecessary dependencies and animation libraries.
- Measure Core Web Vitals, p95 route latency and bundle size before introducing Redis or another cache.
- Do not add Redis, queues or paid monitoring without evidence and explicit cost approval.

---

## 11. Learning engine and assessment quality

### Adaptive learning loop

1. Initial diagnostic across the learner's selected topics.
2. Build a topic mastery estimate from correctness, difficulty, recency and repeated performance.
3. Recommend the next prerequisite or challenge.
4. Mix new questions with due revisions and weak-area practice.
5. Explain mistakes and save them to a mistake notebook.
6. Re-test after an interval using a different question where possible.
7. Update mastery and recommend the next learning action.

### Question bank standards

Every question must have:
- Stable unique ID and version.
- Track, subject, topic, skill and syllabus mapping.
- Difficulty and estimated time.
- Prompt, options or original diagram as needed.
- Correct answer and independently reviewed explanation.
- Distractor rationale where useful.
- Source/provenance and copyright/asset status.
- Review status and reviewer.
- Created/updated dates and retirement reason if withdrawn.

### Quality controls

- No missing answer keys or ambiguous prompts.
- Numerical answers independently recalculated.
- Visual answers manually verified and checked on small screens.
- Detect near-duplicates and repeated templates.
- Clearly distinguish academy questions from official past papers.
- Report-question workflow and correction history.
- Do not turn mock marks into a recommendation probability or guaranteed exam outcome.

### Mock examinations

- Configurable blueprints aligned to the relevant public syllabus/pattern.
- Timed and untimed modes where appropriate.
- Clear instructions, pause/resume rules and accessibility.
- Detailed results by topic and skill.
- Review all answers after completion.
- Compare attempts over time without misleading rank claims.
- Maintain separate ISSB and CSS mock histories.

---

## 12. Current affairs, knowledge and content operations

### Canonical content registry

For each content item record:
- ID, track mapping, subject/topic, title and content type.
- Source type: official, primary data, academic, reputable secondary or original.
- Source URL, source title and source publication date.
- Effective/event date and last-reviewed date.
- Reviewer, confidence, licence/rights and version.
- Review interval, expiry date if relevant, correction history and status.

### Source hierarchy

1. ISSB/FPSC and other relevant official government institutions for rules and notices.
2. Primary institutional datasets and reports (UN, World Bank, IMF, WHO, UNESCO, NASA and relevant national bodies).
3. Peer-reviewed research and university materials for academic concepts.
4. Reputable reporting for context and current-affairs discovery.
5. General reference sites as leads, not final authority for changing or disputed facts.

### Content workflow

- Research a topic and map it to syllabus objectives.
- Draft original explanation and practice.
- Attach sources and rights metadata.
- Validate factual claims and answer keys.
- Review a sample on mobile and desktop.
- Publish only after review.
- Schedule re-checks for changing facts.
- Keep prior versions and allow corrections.

### Private PDF and notes workspace

- User-owned or permissioned PDFs only.
- Secure upload with file/page/size limits.
- OCR for scanned pages with confidence reporting.
- Page-cited summaries, outlines, glossary, original flashcards and original MCQs.
- Preview generated outputs before saving.
- Keep files and derived content private to that account.
- Explicit consent before sending a document to an external AI provider.
- Delete controls and transparent retention.
- Never bulk republish copyrighted guidebooks or commercial question banks.

---

## 13. AI, personal API keys and voice

- The academy must remain useful without AI.
- Any AI feature requires an approved provider, current age eligibility, regional availability, privacy/retention review, key isolation, quotas and cost disclosure.
- Do not offer an AI provider or API-key flow to minors where the provider's terms prohibit it or where age eligibility cannot be verified.
- Do not expose personal API keys in frontend code, logs, analytics or support screens.
- If a permitted personal-key feature is ever approved, store credentials securely server-side, explain data sent to the provider, enforce user limits and provide disconnect/deletion.
- Do not promise free AI or unlimited provider usage.
- Text-based practice comes before voice.
- Voice requires explicit microphone permission, recording/transcription disclosure, user-initiated start/stop, deletion controls and cost limits.
- AI feedback is educational, source-grounded and non-diagnostic. It must not impersonate ISSB/FPSC or predict selection.

---

## 14. Security, reliability and operations

Preserve and extend the existing security posture after a fresh code audit:

- Server-side authorization for every protected route and admin action.
- Parameterised SQL only; no string-built user SQL.
- Secure session cookies, origin/CSRF checks and strict input validation.
- Endpoint-specific rate limits for authentication, feedback, AI and sync triggers.
- Bounded external fetch timeouts, response-size caps, retry/backoff and circuit-breaker behaviour.
- Idempotent imports and duplicate prevention.
- Structured redacted logs with request IDs; never log secrets or sensitive worksheet data.
- Backups and tested restore procedure before production data growth.
- Integration tests against a disposable database.
- Browser end-to-end tests for sign-in, track lock, enrolment, lesson completion, practice, profile forms and notices.
- Dependency and secret scanning.
- Controlled deploy rollback and post-deploy health checks.
- Measure p95 latency and query plans before adding infrastructure.
- Evaluate password-hashing changes only with a tested legacy-password migration path; never lock out existing accounts.
- Verify production environment configuration separately from local/preview fallbacks.
- Keep the current Vercel/free-tier constraints in view; do not enable paid resources automatically.

---

## 15. Android, PWA and distribution

- Keep the responsive website as the canonical product.
- Existing PWA install guidance can remain while tested.
- Do not claim full offline support; dynamic account data, sync, current affairs, external AI and PDF processing require connectivity.
- APK download button stays disabled/Coming Soon until a real signed release exists.
- Evaluate Android Trusted Web Activity first, including Digital Asset Links, HTTPS, manifest, icons, authentication, navigation, file handling, back button and update behaviour.
- If TWA cannot satisfy requirements, document why a native shell is needed.
- Keep signing keys outside source control and secure them properly.
- Publish only a verified signed artifact with version, checksum, release notes and install/upgrade tests.
- Keep iPhone/desktop browser installation as the fallback.
- Do not promise Google Play approval.

---

## 16. Sustainable future earnings — planning only

No payment or monetisation work should interfere with ISSB learning quality or begin without explicit approval and appropriate legal/age eligibility.

Possible future design:
- Meaningful free learning access.
- Transparent optional Premium features only after those features exist and are tested.
- Configurable plans and entitlements, not hard-coded prices.
- Admin grant/extend/expire/suspend/revoke controls with reason, dates, actor and immutable audit history.
- Server-side entitlement checks; never expose locked content through APIs or page source.
- Premium enquiry contact only after owner confirms the correct support channel.
- Future payment provider review must cover legal business eligibility, age requirements, fees, tax, refunds, privacy and consumer protection.
- No surprise renewals, forced ads, sale of learner data or paywalls around account privacy/security.
- No merchant account or age-rule bypass. Any future commercial operation requires an eligible adult/legal business owner and appropriate oversight.
- Revenue is not guaranteed; test demand before incurring service costs.

---

## 17. Delivery roadmap and release gates

### Phase 0 — Consolidate, audit and protect

- [x] Consolidate prior ISSB content and dual-track architecture documents into this master roadmap.
- [x] Research official ISSB/FPSC sources and public preparation-platform feature patterns.
- [ ] Re-fetch current branch head and inspect all changed files before further implementation.
- [ ] Audit all routes, buttons, data modules, tests, auth and database schema.
- [ ] Confirm production DB/migration state without modifying it.
- [ ] Confirm existing account/progress preservation tests and backup/restore path.
- [ ] Create an evidence-based gap register with severity and dependencies.

### Phase 1 — Finish the ISSB learner experience and UI foundation

- [ ] Review the account selector and CSS lock behaviour on mobile and desktop.
- [ ] Establish design tokens, typography, spacing, component hierarchy and navigation.
- [ ] Redesign dashboard, curriculum, lesson reader and practice centre.
- [ ] Add route/action inventory and remove/fix every dead button.
- [ ] Add loading, error, empty, success and offline states.
- [ ] Test keyboard, reduced motion, screen reader labels and small touch targets.
- [ ] Preserve existing routes and user records.

### Phase 2 — Build the expandable ISSB content engine

- [ ] Map every existing lesson, chapter and question to the curriculum.
- [ ] Expand verbal, non-verbal, spatial, quantitative and science foundations.
- [ ] Build original visual question plates and verified explanations.
- [ ] Expand WAT/TAT/SCT/SRT/self-reflection familiarisation with integrity safeguards.
- [ ] Expand group communication, leadership reflection and interview preparation.
- [ ] Build Pakistan and world knowledge atlas with maps/timelines and citations.
- [ ] Establish question review, versioning, duplicate checks and content coverage reports.
- [ ] Replace repeating 7-day rotation with a genuinely progressive 45-day guided pathway plus ongoing mastery.
- [ ] Add spaced repetition, mistake notebook, adaptive difficulty and mixed-topic practice.

### Phase 3 — Official Updates Centre

- [ ] Build source registry and official notice data model after schema audit.
- [ ] Add bounded official-source retrieval, content hashing and review queue.
- [ ] Add manual verification before publishing schedule/date changes.
- [ ] Add verified notice timeline, last-checked timestamps and official deep links.
- [ ] Add stale-source and fetch-failure states.
- [ ] Add opt-in notification preferences.
- [ ] Keep Current Affairs archive sync disabled until migration 0004 is reviewed, tested, backed up and explicitly approved.

### Phase 4 — Biodata and candidate preparation tools

- [ ] Build ISSB practice worksheet, clearly marked non-official.
- [ ] Add local-first save, preview, export and deletion.
- [ ] Add official document checklist sourced from current joining instructions.
- [ ] Add privacy review and tests proving sensitive fields are not sent to AI or logs.
- [ ] Prepare CSS profile/application organiser while CSS routes remain locked.

### Phase 5 — ISSB assessment and release gate

- [ ] Build timed/untimed mock workflows and topic-level feedback.
- [ ] Verify all answer keys, diagrams, numerical solutions and factual claims.
- [ ] Run route/button end-to-end tests and mobile/browser checks.
- [ ] Run CI: tests, typecheck, lint and production build.
- [ ] Verify accessibility, performance, security, source freshness and content rights.
- [ ] Confirm account, enrolment, attempts and progress preservation.
- [ ] Confirm production health after an explicitly approved deployment.
- [ ] Only when all critical criteria pass, mark ISSB release-ready.

### Phase 6 — CSS build-out (learner access still locked until CSS gate)

- [ ] Build complete compulsory subject maps and lesson architecture.
- [ ] Build current optional-subject catalogue and validated combination planner.
- [ ] Build MPT practice and written-answer workspace.
- [ ] Build essay, précis, analytical writing and timed paper simulations.
- [ ] Add post-written stages and viva preparation based on current FPSC instructions.
- [ ] Add CSS-specific profile, progress, mock analytics and current-affairs mapping.
- [ ] Verify official annual rules, syllabus version and notices.
- [ ] Complete independent CSS content, privacy, accessibility and QA gate.
- [ ] Only then enable CSS track switching for learners.

### Phase 7 — PDF workspace, distribution and future operations

- [ ] Build private PDF/OCR workspace with page citations and rights controls.
- [ ] Reassess PWA install experience and offline claims.
- [ ] Build and test signed Android TWA/APK only when approved.
- [ ] Add content administration, review queues and correction workflow.
- [ ] Consider analytics/caching/queues only from measured need.
- [ ] Keep monetisation and AI/voice behind separate policy, age, privacy and cost gates.

---

## 18. Acceptance criteria — “perfect” means measurable

A release is not complete because it looks attractive. It must meet all of these:

### Learning and content
- [ ] ISSB curriculum map covers the defined areas and reports remaining gaps.
- [ ] Content is progressive, expandable and not artificially capped at 30/45 days.
- [ ] Every published question has a reviewed answer and explanation.
- [ ] Original diagrams are readable on mobile and rights-cleared.
- [ ] Current affairs and changing facts have sources and freshness status.
- [ ] Academy-created questions are never mislabelled as official questions.

### Product and design
- [ ] Every visible button has a tested action.
- [ ] No dead route, placeholder destination or fake progress.
- [ ] No layout overflow on small Android screens.
- [ ] Loading, empty, offline and error states are complete.
- [ ] Typography and card density are consistent and readable.
- [ ] Reduced-motion and keyboard navigation work.

### Track separation
- [ ] ISSB and CSS have separate syllabus maps, progress, attempts, mock results and navigation.
- [ ] Shared facts/content are stored once and mapped into both.
- [ ] CSS remains locked until its release gate passes.
- [ ] Switching tracks never creates a second account or loses progress.

### Trust and operations
- [ ] Official dates are manually verified and clearly labelled tentative/official.
- [ ] Stale sources are never displayed as newly verified.
- [ ] Privacy, deletion and consent are clear.
- [ ] No secret appears in browser code or Git.
- [ ] No unapproved paid service, payment or production migration is activated.
- [ ] Tests, typecheck, lint, build and browser flows pass.
- [ ] Deployment and production health are verified separately.

---

## 19. Official and research references

### Official ISSB
- [ISSB official website](https://www.issb.gov.pk/)
- [Selection System](https://www.issb.gov.pk/selection-system)
- [Candidate Guidelines](https://www.issb.gov.pk/guidelines)
- [Eligibility](https://www.issb.gov.pk/eligibility)
- [Ineligibility](https://www.issb.gov.pk/ineligibility)
- [ISSB Schedule](https://www.issb.gov.pk/issb-schedule)
- [Joining Instructions PDF](https://www.issb.gov.pk/documents/Joining-Instructions.pdf)

### Official FPSC / CSS
- [FPSC official website](https://www.fpsc.gov.pk/)
- [CSS rules and MPT information](https://www.fpsc.gov.pk/MPTandMAIN?section=CSS+Rules)
- [CSS syllabus](https://www.fpsc.gov.pk/Syllabuses?section=CSS+Syllabi)
- [Previous CSS papers](https://www.fpsc.gov.pk/Schedule?section=Previous+Question+Papers%2FCSS)
- Use the currently published annual advertisement, amendments and instructions for each exam year.

### Public preparation-platform research (feature discovery only)
- [EXAMITICS ISSB preparation](https://www.examitics.com/issb-1)
- [GoTest ISSB practice](https://gotest.com.pk/issb-test-online-preparation/)
- [Muqabla CSS app](https://apps.apple.com/pk/app/muqabla-css-exam-prep/id1247343811)
- [PrepTra CSS app](https://play.google.com/store/apps/details?hl=en-US&id=com.preptra.app)
- [Pak Imtehan](https://pakimtehan.com/)
- [Aspirant CSS feature overview](https://www.aspirant.com.pk/blog/aspirant-css-app-complete-features)

### Academic and public data sources
- [United Nations](https://www.un.org/)
- [UN Member States reference](https://research.un.org/en/unmembers/)
- [World Bank Data](https://data.worldbank.org/)
- [International Monetary Fund](https://www.imf.org/)
- [World Health Organization](https://www.who.int/)
- [UNESCO](https://www.unesco.org/)
- [NASA Science](https://science.nasa.gov/)
- [NOAA](https://www.noaa.gov/)
- [Pakistan Bureau of Statistics](https://www.pbs.gov.pk/)

### Android distribution reference
- [Android Trusted Web Activities](https://developer.android.com/develop/ui/views/layout/webapps/trusted-web-activities)

---

## 20. Current status summary

| Area | Status |
|---|---|
| Existing ISSB app foundation | Present; requires a fresh route/content audit |
| ISSB content blueprint | Documented on project branch |
| Dual-track architecture | Documented on project branch |
| Account ISSB/CSS selector | Branch implementation exists; verify build and UI |
| CSS learner access | Locked / Coming Soon |
| Shared-content architecture | Additive TypeScript curriculum registry added; database/schema integration still requires review |
| ISSB biodata practice worksheet | Local-only reflection worksheet added on branch; not an official form or server submission |
| CSS application organiser | Planned, locked |
| Official notice registry | Source list and design documented; live sync not complete |
| Current Affairs archive | Migration/sync approval still required |
| Adaptive learning foundations | Partial: attempt-based recommendations, local mistake notebook and spaced revision are implemented; ongoing content expansion remains planned |
| Full frontend redesign | Planned; not yet complete |
| Private PDF/OCR workspace | Planned |
| Signed Android APK | Not yet verified |
| Payments/earnings | Planning only; no payment integration approved |
| Production deployment of this roadmap branch | Not claimed or verified |

**Next execution rule:** continue from `issb/dual-track-redesign`; inspect the latest branch head and code before editing. Work in small, reviewable batches. After each batch, report exact files/commits, tests actually run, test outcomes, remaining risks and the next checklist items. Never claim “complete” without evidence.


---

## 21. Live execution log — 26 December 2026

This section is updated as implementation batches are completed. A checked item means the repository change exists and was fetched back from GitHub; it does **not** imply a successful runtime test unless explicitly stated.

### Completed and repository-verified

- [x] Preserve the existing dual-track roadmap and continue on `issb/dual-track-redesign`; no restart.
- [x] Add a local-only ISSB biodata reflection worksheet to the account area. It is clearly labelled as practice, avoids sensitive identifiers, and does not submit data to ISSB or a server.
- [x] Add practice-bank structural validation coverage in `src/data/bank.test.ts`.
- [x] Add `src/data/curriculum.ts`, an additive registry that indexes existing course, Knowledge Atlas, study-library and Pakistan-history content without copying the underlying content.
- [x] Map shared knowledge and Pakistan history to both track identifiers while keeping CSS learner access locked.
- [x] Add registry integrity/track-mapping assertions to `src/data/academy.test.ts`.
- [x] Replace the repeating 7-day rotation with 30 distinct daily learning themes across baseline, foundations, application, consolidation and assessment.
- [x] Keep 7- and 14-day plans as progressive prefixes of the same 30-day curriculum.
- [x] Version new task identifiers so old check-ins are not silently assigned to different tasks.
- [x] Scope displayed completion percentage to tasks in the active plan version.
- [x] Add plan progression assertions and include the practice-bank test file in `npm test`.
- [x] Correct registry paths to match the existing route structure and use explicit TypeScript module extensions.
- [x] Enable the existing CI workflow to run on pushes to `issb/dual-track-redesign`.

### Not yet verified

- [x] Automated test suite passed on the previous CI rerun (all tests green at that commit); rerun again after latest adaptive-learning changes.
- [ ] Typecheck and production build: previous CI run exposed one incorrect CourseCurriculum.title assumption; corrected by deriving display labels from the existing slug. Newer changes still require a fresh CI run.
- [ ] Browser-test the account worksheet, course navigation, knowledge pages and mobile layouts.
- [ ] Validate every knowledge source and every answer key against authoritative references.
- [x] Replace the repeating study-plan rotation with a 30-day progressive, non-repeating learning cycle; 7- and 14-day plans are the first 7/14 days of that cycle.
- [ ] Build learner-facing curriculum navigation and coverage/progress views from the new registry.
- [ ] Complete the CSS curriculum and keep its learner routes gated.
- [ ] Verify deployment separately; no production deployment is claimed.

### Safety and release boundaries

No production database migration, schema mutation, payment activation, paid service, secret change, main-branch merge or production deployment was performed in this batch. Existing user accounts and learning progress were not intentionally modified.

**Current implementation head:** see latest branch commit; progressive plan implementation committed in `f0134d7a0d8d136b5060d5e0451eeb5ea37cf40d`, route progress fix in `5fa5d6f4b4e2c849c8321277ad5cd95a2531fb59`, plan tests in `06020b21c831656702ad3e29ce908810083f74bd`, and test-script inclusion in `7cd9912a9660e8e5e2f71822859b0cef12b8d771`.


### Execution log update — progressive plan batch

- [x] 30-day curriculum no longer repeats a seven-day rotation.
- [x] 7-day and 14-day choices reuse the first 7/14 days of the same structured progression.
- [x] Daily tasks move from diagnostic foundations to subject practice, communication exercises, mixed assessments, mistake correction and next-cycle planning.
- [x] Old check-in identifiers are retained in storage but new task identifiers are versioned, preventing accidental carry-over to different tasks.
- [x] Progress totals now count only check-ins matching tasks in the selected plan version.
- [x] Added automated assertions for 7/14/30 day lengths, prefix consistency, unique day titles, unique task keys and valid task links.
- [x] Added `src/data/bank.test.ts` to the main `npm test` command.
- [ ] CI execution, typecheck and build result pending. First CI attempt found an over-strict hard-coded registry-size assertion; the assertion was corrected to derive the expected count from source collections. Awaiting rerun.


### CI correction note

The first full test run executed 78 tests: 77 passed and one curriculum-registry test failed because its hard-coded minimum expected more content entries than the existing source modules currently contain. The 30-day progression test itself passed. The brittle count was replaced with an exact structural assertion derived from the four source collections; rerun is required before marking the suite green.


### Execution log update — adaptive practice batch

- [x] Add a pure adaptive recommendation engine using saved attempt kinds and scores.
- [x] Prioritise a topic as a review area only after at least two saved attempts average below 70%; a single low score is not labelled a weakness.
- [x] Ignore unknown practice kinds and invalid scores; recommend untouched starter areas without inventing performance data.
- [x] Display up to three recommended next practice sets on the learner progress page, with direct links.
- [x] Add tests for repeated low scores, invalid data, starter recommendations and single-attempt caution.
- [ ] Re-run CI after the TypeScript correction and adaptive UI changes; confirm test, typecheck and build stages separately.
- [ ] Build persistent mistake notebook with learner-controlled notes and review state.


### Execution log update — mistake notebook batch (26 December 2026)

- [x] Add bounded, validated mistake-note data helpers in `src/data/mistake-notebook.ts`.
- [x] Add a learner-facing Mistake Notebook to the Progress page.
- [x] Store entries locally per authenticated user ID in the current browser; no database schema or server endpoint was added.
- [x] Support topic, question/concept reference, learner-written correction, review status, deletion and clearing the local notebook.
- [x] Add a 100-entry cap and field-length limits; reject incomplete entries and ignore malformed stored records.
- [x] Display a clear privacy notice: notes remain in browser storage and can be lost when site data is cleared; learners should not enter credentials or sensitive identifiers.
- [x] Add automated tests for valid entry creation, required fields, malformed storage and safe serialization.
- [x] Verify GitHub Actions run [51995929241](https://github.com/azazalishah-2026/ISSB/actions/runs/51995929241): `npm test`, `npm run typecheck` and `npm run build` all succeeded on commit `f895d76632a22fef7b78424f7a8772110db727fd`.
- [ ] Browser-test notebook create/review/delete/clear flows on mobile and desktop.
- [ ] Add spaced-repetition scheduling and review reminders after validating the learner workflow; do not create a database migration for this without a separate schema review.
- [ ] Continue expanding and source-checking the question/content bank.

No production database, existing learner records, main branch, or deployment was changed in this batch.


### Execution log update — spaced revision system (26 December 2026)

- [x] Add a pure spaced-revision scheduler in `src/data/spaced-revision.ts`.
- [x] Add Again / Hard / Good / Easy recall ratings with progressively longer intervals; Again resets the successful-review count.
- [x] Add a private, device-local revision queue to the learner Progress page.
- [x] Show topics due now and upcoming topics; allow manual topic addition and removal.
- [x] Automatically seed revision topics from repeated low-scoring practice areas (at least two saved attempts, average below 70%) and saved Mistake Notebook topics; duplicate topics are not added again.
- [x] Preserve existing schedule entries when new topics are discovered; cap the queue at 200 entries and validate stored data.
- [x] Add tests for interval scheduling, due/upcoming filtering, malformed storage and duplicate-safe topic seeding.
- [x] Verify GitHub Actions run [51996535894](https://github.com/azazalishah-2026/ISSB/actions/runs/51996535894) on commit `4b947a4f0b0cecf96fb16d40bd01b4d4d97e3cde`: all 83 tests passed, TypeScript typecheck passed, and production build passed.
- [ ] Browser-test the full learner flow on mobile and desktop, including local-storage persistence and date boundaries.
- [ ] Consider optional reminders only after testing the basic revision workflow; do not add push notifications or new database schema in this phase.

The revision queue is browser-local and is not synchronized across devices. No production database, existing learner records, main branch, or deployment was changed.


### Execution log update — verified question-bank expansion (27 December 2026)

- [x] Audit the existing MCQ banks before expansion: 94 original items across verbal, non-verbal, GK, English, mathematics and science; no duplicate question stems found across those six banks.
- [x] Add 48 original practice questions: 8 each in verbal reasoning, non-verbal reasoning, general knowledge, English, mathematics and science.
- [x] Expand the six MCQ banks to 142 questions total: verbal 28, non-verbal 20, GK 28, English 23, mathematics 23 and science 20.
- [x] Add topic and difficulty metadata (foundation / intermediate / advanced) to every new question.
- [x] Add source links to all 8 new Pakistan-specific factual GK questions, using Pakistan Bureau of Statistics, Government of Pakistan tourism/provincial information and the Constitution text. Dated census values are explicitly labelled as 2023 census figures.
- [x] Show topic and difficulty labels in the drill interface and expose source links after answering source-backed questions.
- [x] Add automated checks for total count, per-bank coverage, duplicate stems, metadata completeness and HTTPS source URLs.
- [x] Manually correct and recheck the algebra and percentage-discount answer keys before final verification.
- [x] Verify GitHub Actions run [51997928382](https://github.com/azazalishah-2026/ISSB/actions/runs/51997928382) on commit `41f31598f5c6981f7d098026af1f92c977d9b9cc`: test groups passed (198 + 89; zero failures), TypeScript typecheck passed and production build passed.
- [ ] Browser-test the updated practice drill on mobile and desktop, including source-link opening and answer feedback.
- [ ] Continue the next content batch with Pakistan history, constitutional basics, world geography and everyday science, each with topic-level sources and duplicate checks.
- [ ] Do not add changing office-holder/current-affairs facts to static banks; route those through the dated Current Affairs Centre.

Content is original practice material and is not represented as official ISSB question paper content. No production database, learner attempts, main branch or deployment was changed.


### Execution log update — Pakistan constitutional foundations (27 December 2026)

- [x] Review existing Pakistan history and civics content before adding material; extend the existing `pakistan-civics` Knowledge Atlas topic rather than creating a duplicate topic.
- [x] Add seven constitutional study facts covering Articles 19A, 25, 25A, 51, 59, 73, 91 and 140A, with plain-language explanations.
- [x] Add seven original practice questions on constitutional rights, Parliament, the Senate, Money Bills, Cabinet structure, voting age and local-government elections.
- [x] Link the civics topic to the Government of Pakistan, Ministry of Law and Justice 2024 Constitution text (updated through the Twenty-sixth Amendment).
- [x] Date-label the 96-member Senate figure as the 2024 official text and instruct learners to recheck the latest amended Constitution before relying on seat counts.
- [x] Add automated checks for constitutional topic coverage, question structure, explanations and HTTPS source links.
- [ ] Await GitHub Actions test, TypeScript and production-build results for the implementation commits.
- [ ] Browser-test Knowledge Atlas display, source-link opening and question practice on mobile and desktop.
- [ ] Continue Pakistan history source validation and broader Pakistan Affairs coverage; keep changing political office-holders and live statistics in the dated Current Affairs Centre, not static notes.

The new constitutional content is original study material, not an official ISSB paper. No production database, learner records, main branch or deployment was changed.


### Execution log update — Pakistan Affairs and geography (27 December 2026)

- [x] Review existing Pakistan Affairs topic and preserve its original history, capital, mountain and national-symbol notes; extend the same topic rather than creating a duplicate.
- [x] Add original notes on Article 1's provincial/federal-capital structure, Pakistan's major physical regions, the Indus system, Kabul River, Panjnad, Punjab's five rivers, and selected deserts/plateaus.
- [x] Add Khyber Pakhtunkhwa geography: northern mountain regions, Trans-Indus valleys and the PBS 2023 report's 7,690-metre figure for Tirich Mir.
- [x] Add seven original geography MCQs with explanations, including river-system, provincial, desert, plateau and KP geography questions.
- [x] Attach official Constitution, Pakistan Bureau of Statistics, Government of Pakistan and tourism source links.
- [x] Add automated assertions for topic coverage, source links, unique question stems, option validity and explanations.
- [ ] Verify GitHub Actions tests, TypeScript typecheck and production build after this batch.
- [ ] Browser-test Knowledge Atlas topic rendering and source links on mobile and desktop.
- [ ] Continue with a separately scoped Pakistan economy, agriculture, energy and natural-resources learning pack after checking official sources and avoiding volatile unsourced statistics.

All new notes and questions are original learning material, not official ISSB paper content. No production database, learner records, main branch or deployment was changed.


### Execution log update — Pakistan economy, agriculture, energy and natural resources (27 December 2026)

- [x] Verify the previous Pakistan Affairs content commit and test commit: GitHub Actions runs [51998503099](https://github.com/azazalishah-2026/ISSB/actions/runs/51998503099) and [51998513466](https://github.com/azazalishah-2026/ISSB/actions/runs/51998513466) both completed successfully; each passed `npm test`, `npm run typecheck` and `npm run build`.
- [x] Review the existing Knowledge Atlas registry and add a separate `pakistan-economy-agriculture-energy` topic rather than duplicating Pakistan Affairs or civics.
- [x] Add 35 original foundational facts spanning GDP, inflation, fiscal and external accounts, agriculture subsectors, crop seasons, irrigation, livestock, food security, the Integrated Agricultural Census, electricity generation/transmission/distribution, circular debt and mineral resources.
- [x] Add 10 original MCQs with explanations.
- [x] Link the topic to the Ministry of Finance Economic Survey 2024–25, PBS Integrated Agricultural Census, SBP Annual Report 2024–25 and Ministry of Energy publications.
- [x] Keep changing macroeconomic indicators, tariffs, output estimates and policy announcements out of timeless notes; use dated sources in the Current Affairs Centre.
- [x] Add automated coverage, HTTPS-source, unique-stem, four-option, answer-index and explanation checks for the new topic.
- [ ] Verify the new content and test commits with GitHub Actions: `npm test`, TypeScript typecheck and production build.
- [ ] Browser-test Knowledge Atlas topic display, mobile layout and source links.
- [ ] Extend the next priority area only after this batch's CI result is green.

All questions are original academy practice material, not official ISSB questions. No production database, learner records, main branch, paid service or deployment was changed.


### Execution log update — Pakistan history and international relations (27 December 2026)

- [x] Verify the preceding Pakistan economy content, test and roadmap workflows: [51998720772](https://github.com/azazalishah-2026/ISSB/actions/runs/51998720772), [51998735862](https://github.com/azazalishah-2026/ISSB/actions/runs/51998735862) and [51998741431](https://github.com/azazalishah-2026/ISSB/actions/runs/51998741431) completed successfully.
- [x] Review existing World History, Pakistan Affairs and International Organisations topics to avoid duplicate coverage; add two distinct Knowledge Atlas topics.
- [x] Add 27 original Pakistan history facts covering the Aligarh Movement, political milestones, Pakistan Movement, transfer of power, constitutional development and the 1971 transition.
- [x] Add 10 original Pakistan history MCQs with explanations.
- [x] Add 30 original international-relations facts covering foreign policy, diplomacy, international law, UN organs, peaceful dispute settlement, and the roles of OIC, SAARC, SCO, WTO, IMF and World Bank.
- [x] Add 12 original international-relations MCQs with explanations.
- [x] Attach National Assembly, Senate, Pakistan Code, UN, Ministry of Foreign Affairs, OIC, SAARC, SCO, WTO, IMF and World Bank source links.
- [x] Keep office-holders, summit outcomes, live disputes and changing membership data in dated current-affairs material rather than timeless notes.
- [x] Add automated checks for required topic coverage, source links, unique question stems, four distinct options, valid answer indexes and explanations.
- [ ] Verify GitHub Actions tests, TypeScript typecheck and production build for both implementation commits.
- [ ] Browser-test the expanded Knowledge Atlas on mobile and desktop, including topic navigation and source links.
- [ ] Continue with Pakistan's international geography / regional relations and source-check the existing World History and International Organisations topics before further expansion.

All questions are original academy practice material, not official ISSB questions. No production database, learner records, main branch, paid service or deployment was changed.


### Verification correction — Pakistan history and international relations (27 December 2026)

- [x] Correct the history coverage test to match the existing fact label “Constitution of 1973” rather than expecting the reversed phrase “1973 Constitution”; no learning content or answer key needed changing.
- [x] Verify final test-fix commit `83070b104ecf3b16124bb173cd671af3f39d680d` with GitHub Actions run [51999051144](https://github.com/azazalishah-2026/ISSB/actions/runs/51999051144): `npm test`, `npm run typecheck` and `npm run build` all passed.
- [ ] Browser-test the two new Knowledge Atlas topics on mobile and desktop; this remains unverified.


### Execution log update — Pakistan regional geography and knowledge-topic audit (27 December 2026)

- [x] Verify the previous roadmap-only commit CI run [51999117889](https://github.com/azazalishah-2026/ISSB/actions/runs/51999117889): completed successfully.
- [x] Add the separate `pakistan-regional-geography` Knowledge Atlas topic with 27 original facts and 12 original MCQs covering Pakistan's neighbours, the Wakhan Corridor, regional geography, the Arabian Sea, Strait of Hormuz, Khunjerab, Khyber and Bolan passes, and the Karakoram Highway.
- [x] Link the regional topic to PBS, Government of Pakistan, NDMA and Salam Pakistan references; keep border status and route conditions explicitly subject to fresh verification.
- [x] Audit the existing World History topic: retained its original foundations, added three questions on the Magna Carta, Russian Revolution and dissolution of the Soviet Union, and attached official historical references.
- [x] Audit the existing International Organisations topic: retained existing organisations and headquarters notes, added original questions on ILO, WHO and FAO, and attached UN/agency sources.
- [x] Add automated coverage for the new regional topic, source-link requirements, unique question stems, four distinct options, valid answer indexes and explanations; add structural checks for the two audited topics.
- [ ] Verify GitHub Actions for the content and test commits: `npm test`, TypeScript typecheck and production build must all pass before this batch is marked verified.
- [ ] Browser-test Knowledge Atlas topic navigation, source links and responsive layouts on mobile and desktop.
- [ ] Next priority: add a sourced regional organisations and geography comparison exercise, then review current-affairs ingestion freshness and source-date display without enabling any archive sync or production data mutation.

The regional study material is original and is not represented as official ISSB questions. No production database, learner records, main branch, paid service or deployment was changed.


### Execution log update — expanded regional geography and international organisations (27 December 2026)

- [x] Verify corrected regional-topic implementation commit `d107f7c77f1ff2c1ff83d2692570fdfa60bf210b` with GitHub Actions run [52003579177](https://github.com/azazalishah-2026/ISSB/actions/runs/52003579177): all verification jobs passed.
- [x] Expand Pakistan regional geography from 27 to 55 original facts and from 12 to 27 MCQs.
- [x] Add river-system coverage: Indus, Jhelum, Chenab, Ravi, Sutlej, Panjnad, Kabul, Swat, Panjkora and Chitral/Kunar.
- [x] Add northern and regional geography: Lowari and Shandur passes, Deosai, Potohar, Thar and Kharan deserts, Makran Coast, Indus Delta, mangroves, K2, Nanga Parbat and Tirich Mir.
- [x] Expand International Organisations from 11 to 41 facts and from 8 to 23 MCQs, covering SAARC, SCO, OIC, ASEAN, NATO, WHO, ILO, WTO, FAO, UNESCO, IMF and World Bank.
- [x] Add official source references for SAARC, SCO, OIC, WHO, ILO, WTO and UN specialised agencies. Leadership and other time-sensitive figures remain outside timeless study facts.
- [x] Strengthen automated tests for the new geography subtopics and minimum organisation-topic coverage.
- [ ] Verify the expansion and test commits through GitHub Actions: tests, typecheck and production build.
- [ ] Continue with a dedicated regional-comparison practice pack and review Current Affairs source freshness/date handling. Do not enable archive sync or mutate production data without a separate review and approval.

This is original educational content, not official ISSB questions. No production database, learner records, main branch, paid service or deployment was changed.


### Execution log update — Current Affairs publication freshness (27 December 2026)

- [x] Verify expanded geography/organisations batch commit `db9452620a7c176d7af1d5505f1262f53638e622` with GitHub Actions run [52004145836](https://github.com/azazalishah-2026/ISSB/actions/runs/52004145836): `npm test`, `npm run typecheck` and `npm run build` all passed.
- [x] Audit Current Affairs parser, server importer, API route, archive UI and migration 0004 without applying the migration or enabling sync.
- [x] Add publication-age classification based only on the publisher's `publishedAt` value: within 24 hours, within 7 days, older archive, future timestamp requiring verification, or publication date unavailable.
- [x] Display the freshness classification beside the publication timestamp so imported/archived older stories are not mistaken for breaking news.
- [x] Add deterministic boundary tests for recent, week-old, older, future, missing and invalid publication timestamps.
- [x] Verify implementation commits with GitHub Actions runs [52004444562](https://github.com/azazalishah-2026/ISSB/actions/runs/52004444562), [52004448816](https://github.com/azazalishah-2026/ISSB/actions/runs/52004448816) and [52004453695](https://github.com/azazalishah-2026/ISSB/actions/runs/52004453695): `npm test`, `npm run typecheck` and `npm run build` all passed.
- [ ] Browser-test the Current Affairs Centre on mobile and desktop; production archive activation remains blocked pending migration review, backup and explicit approval.
- [ ] Next: build the original regional geography and international-organisations comparison exercise, then audit pagination and sync-ledger edge cases.

No migration was applied, no production data was changed, and the daily sync / AI summary settings remain disabled.


### Execution log update — regional organisations and strategic geography comparison (27 December 2026)

- [x] Complete and verify Current Affairs publication-freshness work; tests, typecheck and build passed in [run 52004453695](https://github.com/azazalishah-2026/ISSB/actions/runs/52004453695), with related implementation/test runs [52004444562](https://github.com/azazalishah-2026/ISSB/actions/runs/52004444562) and [52004448816](https://github.com/azazalishah-2026/ISSB/actions/runs/52004448816).
- [x] Add a new original Knowledge Atlas comparison topic covering SAARC, SCO, OIC, ASEAN, NATO, ECO and BIMSTEC, plus Pakistan's regional passes and key maritime chokepoints.
- [x] Add 23 comparative reference facts and 12 original MCQs with explanations.
- [x] Attach official organisation portals and UN geospatial reference; keep changing membership counts and office-holders out of static notes.
- [x] Add automated checks for minimum topic coverage, required concepts, HTTPS sources, unique question stems, four distinct options, valid answer indexes and explanations.
- [x] Verify the comparison topic implementation with GitHub Actions runs [52004721992](https://github.com/azazalishah-2026/ISSB/actions/runs/52004721992) and [52004726499](https://github.com/azazalishah-2026/ISSB/actions/runs/52004726499): `npm test`, `npm run typecheck` and `npm run build` all passed.
- [ ] Browser-test Knowledge Atlas navigation and responsive display on mobile and desktop.

No production database, learner records, main branch, paid service or deployment was changed.


### Execution log update — archive-wide Current Affairs search (27 December 2026)

- [x] Identify that the previous client-side search covered only currently loaded articles, not the full archive.
- [x] Move keyword filtering into the database query so search covers all archived rows while preserving category and cursor pagination.
- [x] Normalize and cap search terms at 100 characters; use literal substring matching so percent/underscore characters are not interpreted as SQL wildcards.
- [x] Reset pagination when category or debounced search changes and guard against stale load-more responses mixing results from an older query.
- [x] Add automated tests for normalization, empty input, maximum length and wildcard literal handling.
- [x] Verify implementation with GitHub Actions runs [52005250083](https://github.com/azazalishah-2026/ISSB/actions/runs/52005250083), [52005254077](https://github.com/azazalishah-2026/ISSB/actions/runs/52005254077), [52005257628](https://github.com/azazalishah-2026/ISSB/actions/runs/52005257628), [52005261765](https://github.com/azazalishah-2026/ISSB/actions/runs/52005261765) and [52005266165](https://github.com/azazalishah-2026/ISSB/actions/runs/52005266165): tests, TypeScript typecheck and production build all passed.
- [ ] Browser-test full-archive search, category changes and pagination on mobile and desktop.

Production sync remains disabled; no migration or production database changes were made.


### Execution log update — Current Affairs pagination and sync-ledger hardening (27 December 2026)

- [x] Reject malformed, oversized, invalid-timestamp and unsafe-ID pagination cursors with a clear HTTP 400 response instead of silently returning the first page.
- [x] Extract the cursor codec into a server-safe helper and add round-trip / malformed-input tests.
- [x] Make failed and partially successful daily sync runs retryable; reset attempt counters and AI status when a new retry is claimed.
- [x] Fence ledger completion/failure updates by the exact claimed `started_at` timestamp so an expired older attempt cannot overwrite a newer attempt's ledger status.
- [x] Preserve a distinct `partial` ledger status when some approved feeds succeed and others fail, retaining bounded per-feed error messages.
- [x] Verify final cursor and sync hardening commits with GitHub Actions runs [52005625426](https://github.com/azazalishah-2026/ISSB/actions/runs/52005625426), [52005630500](https://github.com/azazalishah-2026/ISSB/actions/runs/52005630500) and [52005634701](https://github.com/azazalishah-2026/ISSB/actions/runs/52005634701): tests, TypeScript typecheck and production build all passed.
- [ ] Add database-backed integration tests for concurrent sync claims, lease expiry and partial-feed retry after the migration has been reviewed and a safe test database is available.
- [ ] Browser-test archive pagination and error handling on mobile and desktop.

No migration was applied, no production database was changed, and Current Affairs sync / AI summaries remain disabled.

---

## Execution log — Current Affairs migration 0004 static integration audit (27 December 2026)

**Status: static review recorded; production activation remains blocked.**

- Confirmed migration 0003 creates the `feature_controls` table and the columns required by migration 0004.
- Confirmed `current-affairs` is not currently consumed by the public archive GET route; the inserted feature flag is therefore not an effective archive access switch.
- Confirmed the archive GET API is public/read-only by design and the sync POST route is gated by the server-only enable switch plus timing-safe Bearer cron-secret comparison.
- Identified a deployment-process mismatch: `scripts/migrate.mjs` says it runs during build, but the current `package.json` build command invokes Vite directly and does not call that script. Migration execution must be verified separately.
- Identified a feed-response size-boundary gap when a publisher omits or misreports `Content-Length`; the importer should enforce the 1 MB cap while streaming.
- Recorded remaining concurrency, backup/restore, migration-history, Vercel environment, and mobile/desktop test gates in [`docs/CURRENT-AFFAIRS-MIGRATION-AUDIT.md`](./CURRENT-AFFAIRS-MIGRATION-AUDIT.md).

**Not performed:** no database queried or changed, no migration applied, no cron/AI setting changed, no sync invoked, and no deployment or browser test performed.

### Follow-up hardening — bounded RSS response reads (27 December 2026)

- Added `readBoundedFeedResponse` to enforce the 1 MB response cap during streaming rather than relying only on an optional/misreported `Content-Length` header.
- Updated the server importer to use the bounded reader.
- Added regression coverage for valid chunked text and an oversized response with no declared content length.
- Audit note updated in `docs/CURRENT-AFFAIRS-MIGRATION-AUDIT.md`.
- **Verification pending:** GitHub Actions must pass tests, typecheck and production build for the final branch head.
- No database, cron, AI, deployment, or production settings were changed.

---

## Execution log — Current Affairs release hardening + practice-bank expansion (27 December 2026)

### Migration 0004 / security readiness

- [x] Complete static review of migration prerequisites, database selection, API exposure, sync authorization, migration application path and retry/lease behavior.
- [x] Correct the earlier feature-flag gap: archive reads and sync now check `feature_controls.enabled` for `current-affairs`; missing or disabled rows fail closed with an explicit 503 response.
- [x] Enforce a hard 1 MB RSS/Atom response limit while streaming, independent of `Content-Length`.
- [x] Add a regression test for oversized chunked feed responses.
- [x] Update `docs/CURRENT-AFFAIRS-MIGRATION-AUDIT.md` with the remediation.
- [ ] Run database-backed non-production tests for migration 0004, archive queries, URL upserts, feature-flag lockout, partial retries and concurrent lease claims. Pure fail-closed feature-flag unit tests are now included; they do not substitute for DB integration.
- [ ] Verify actual production database target and `_migrations` history, provider backup/restore, and the Vercel environment/cron configuration before any production activation.
- [ ] Apply migration 0004 to production only after a verified backup, safe non-production rehearsal and explicit production release approval. Sync and AI remain disabled until separately verified.

**Important correction to the earlier audit note:** the feature-control flag is no longer inert on the current branch, and the feed-size gap has been addressed in code. Production activation is still not complete.

### Original ISSB practice expansion

- [x] Add 12 original English Grammar questions: agreement, articles, prepositions, voice, reported speech, conditionals, parts of speech, punctuation and vocabulary.
- [x] Add 12 original Quantitative Aptitude questions: percentages, fractions, unitary method, algebra, speed/time, ratios, geometry, statistics, simple interest and work/time.
- [x] Add 10 original Verbal Intelligence questions: number/letter series, coding, deduction, alphabetical order, relations, calendars, analogies and direction reasoning.
- [x] Add 10 original Non-Verbal Intelligence questions: visual sequences, rotation, cube reasoning, grids, folding, symmetry, spatial counting and mirror images.
- [x] Include explanations, topic tags and foundation/intermediate/advanced difficulty metadata.
- [x] Strengthen bank tests to enforce the updated total of 186 MCQs, unique stems, valid answer keys and minimum topic coverage.
- [x] Verify the final code branch head with GitHub Actions run [52007341082](https://github.com/azazalishah-2026/ISSB/actions/runs/52007341082): `npm test`, TypeScript typecheck and production build all passed.
- [ ] Browser-test subject filters, question rendering, explanations and mobile layouts.

All questions are original learning material, not official ISSB test questions. No production database, migration, cron, AI setting, deployment, main branch or paid service was changed.

### Verification close-out — combined code batch (27 December 2026)

- [x] Final code head: `c57800b51a54fb045e975129915ed9dda64c960e`.
- [x] GitHub Actions [52007341082](https://github.com/azazalishah-2026/ISSB/actions/runs/52007341082) passed `npm test`, `npm run typecheck` and `npm run build`.
- [x] Feature-control unit tests cover missing/disabled rows (closed) and explicitly enabled rows (open).
- [x] Expanded MCQ bank contains 186 unique question stems across the six existing MCQ categories, with dedicated coverage checks for English, Maths, Verbal and Non-Verbal.
- [ ] Production migration 0004 activation remains pending target DB verification, backup/restore confirmation, non-production rehearsal and explicit release authorization.
- [ ] Browser tests and DB-backed concurrency tests remain pending.



### Execution log update — Migration 0004 rehearsal safety and isolated SQL test (27 December 2026)

- [x] Re-confirm that `npm run build` runs Vite only and does not apply database migrations; the manual `npm run db:migrate` path is separate.
- [x] Correct the stale migrator header so it no longer claims migrations run during every Vercel build.
- [x] Add a fail-closed opt-in: a configured `DATABASE_URL` requires the exact `MIGRATIONS_APPROVED=true` acknowledgement before the manual PostgreSQL migration runner can connect.
- [x] Add unit coverage for the migration approval gate.
- [x] Add an isolated PGLite integration test for migration 0004: required tables, canonical URL uniqueness, preservation of an owner-disabled feature flag, enabled defaults and idempotent re-application.
- [x] Update the migration audit and activation guide to distinguish CI/PGLite verification from a provider-backed non-production rehearsal.
- [x] Verify the isolated Migration 0004 PGLite integration test with GitHub Actions run [52055290604](https://github.com/azazalishah-2026/ISSB/actions/runs/52055290604): `npm test`, `npm run typecheck` and `npm run build` passed.
- [x] Verify the migration approval guard with run [52055286970](https://github.com/azazalishah-2026/ISSB/actions/runs/52055286970): tests, typecheck and build passed.
- [x] Verify the migration runner change and audit documentation with runs [52055282258](https://github.com/azazalishah-2026/ISSB/actions/runs/52055282258) and [52055317320](https://github.com/azazalishah-2026/ISSB/actions/runs/52055317320): tests, typecheck and build passed.
- [ ] Still required: provider-backed non-production rehearsal, exact production target and migration-history verification, backup/restore proof, database-backed retry/concurrency tests, and mobile/desktop browser tests.
- [ ] Production migration, Current Affairs sync, AI summaries, deployment and main-branch merge remain disabled/not performed pending their separate release gates and explicit authorization.

No production database was connected or changed, no migration was applied, no secret/environment variable was read or changed, and no sync or deployment was triggered.


### Execution log update — ISSB academic and intelligence practice expansion (27 December 2026)

- [x] Add 8 original English Grammar questions covering articles, prepositions, active/passive voice, reported speech, parts of speech, punctuation, comparison and subject–verb agreement.
- [x] Add 8 original Quantitative Aptitude questions covering discount percentages, ratios, simple interest, combined work rates, algebra, probability, geometry and mean.
- [x] Add 8 original Verbal Intelligence questions covering analogies, coding, logical deduction, dictionary order, family relationships, direction sense, number series and calendar reasoning.
- [x] Add 8 original Non-Verbal Intelligence questions covering symmetry, grids, cube counting, mirror reflection, position patterns, folding and rotation.
- [x] Update bank validation for 218 total MCQs, 124 enriched questions and expanded minimum counts / topic coverage.
- [x] Resolve the first CI failure: the uniqueness test found one repeated punctuation-question stem; reworded the new stem to make it unique.
- [x] Verify the corrected final code head `e94df83a73a37914cca39855cb2315d7b714e8c1` in GitHub Actions [52055806361](https://github.com/azazalishah-2026/ISSB/actions/runs/52055806361): `npm test`, `npm run typecheck` and `npm run build` all passed.
- [ ] Continue browser testing of practice filters, question rendering, answer explanations and responsive layouts.
- [ ] Continue Migration 0004 provider-backed non-production rehearsal only after a safe disposable database target is available; no production migration or sync activation.
  
All 32 added questions are original practice material, not official ISSB questions. No production database, deployment, main branch, learner records or paid service was changed.

### Execution log update — Topic-specific practice selection (27 December 2026)

- [x] Add a reusable topic index for verbal, non-verbal, general knowledge, English, mathematics and science MCQ banks.
- [x] Add a focused-topic selector to the drill screen when that bank has topic metadata; mixed practice remains the default.
- [x] Focused sessions include all questions for the selected topic; the existing mixed-session sizes and behaviour remain unchanged.
- [x] Hide the selector once a learner begins answering so changing topics cannot silently discard an in-progress attempt.
- [x] Add tests for unique/sorted topic lists, valid filtering, missing topics and invalid-topic handling.
- [x] Verify the corrected final code head `021101a69ed50b2b0f65b4b8edf484debcdaeaa4` in GitHub Actions [52057568316](https://github.com/azazalishah-2026/ISSB/actions/runs/52057568316): `npm test`, `npm run typecheck` and `npm run build` all passed. The first test run exposed a Node ESM path-alias issue; the helper import was corrected and the final workflow passed.
- [ ] Browser interaction testing remains pending.



## Topic-level adaptive recommendations — 27 December 2026

- Focused practice attempts retain the selected topic in the existing attempt detail field; no schema or migration change is required.
- Progress recommendations group focused attempts by subject and topic, surface repeated low averages as review priorities, and deep-link back into the selected topic.
- The drill route validates topic names against the selected question bank; unknown topic query values safely fall back to mixed practice.
- Existing subject-level recommendations and legacy attempts remain supported.
- Automated verification is pending for this change; browser testing and production deployment remain separate release gates.


## Mistake Notebook filtering — 27 December 2026

- Added topic and review-status filters to the private device-local Mistake Notebook.
- Learners can isolate one topic, pending notes, reviewed notes, or the complete notebook.
- Filtering is derived in memory and does not rewrite, upload, or delete saved notes.
- Added pure filtering logic and regression tests; automated verification is pending.


## Verification correction — adaptive recommendations and Mistake Notebook (27 December 2026)

- [x] Topic-level adaptive recommendations are now covered by the final integrated code-head CI run; earlier per-commit failures were TypeScript compatibility failures from newly required drill search parameters, not failing learning-logic tests.
- [x] Fixed all mixed-practice links to supply an explicit empty topic, preserving the drill route's validated search contract.
- [x] Mistake Notebook topic and review-state filters remain local-only and non-mutating.
- [x] Final integrated code-head workflow [52077370555](https://github.com/azazalishah-2026/ISSB/actions/runs/52077370555) passed `npm test`, `npm run typecheck`, and `npm run build`.
- [ ] Mobile and desktop browser interaction testing remains pending.
- [ ] Provider-backed Migration 0004 rehearsal remains pending; no production DB, migration, sync, deployment, main-branch merge or paid service was changed.


## Mistake-to-revision cards — 27 December 2026

- [x] Each saved Mistake Notebook entry is imported as its own device-local spaced-revision card, rather than collapsing all mistakes in one topic into a single topic reminder.
- [x] Cards retain the original prompt and correction; the correction is hidden until the learner chooses to reveal it.
- [x] Imports are idempotent by source mistake ID and preserve an existing card's review schedule; legacy topic-only revision entries remain valid.
- [x] Added regression tests for individual imports, duplicate prevention, schedule preservation, malformed inputs and legacy storage compatibility.
- [x] Final integrated workflow [52077513642](https://github.com/azazalishah-2026/ISSB/actions/runs/52077513642) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Browser testing of reveal/hide interactions, mobile layout and local-storage persistence remains pending.


## Question-bank quality and difficulty expansion — 27 December 2026

- [x] Expanded the MCQ bank from 218 to **232 original questions** with 14 new items across verbal reasoning, non-verbal reasoning, English, mathematics and science.
- [x] Added advanced verbal logic, factorial series and alphabet-opposite coding; advanced percentage change, combined work-rate and two-dice probability; advanced cube counting; advanced conditional grammar and subject–verb agreement; and applied electricity / measurement questions.
- [x] Added independent explanations and topic/difficulty metadata to every new item.
- [x] Strengthened regression checks for 232 total MCQs, 138 topic/difficulty-enriched entries, normalized option uniqueness and advanced-level coverage in core banks.
- [x] Resolved a missing comma caught by CI in the science bank; final workflow [52078103015](https://github.com/azazalishah-2026/ISSB/actions/runs/52078103015) passed `npm test`, `npm run typecheck` and `npm run build`.

- [x] Added a curated answer-key regression audit for all 14 new items; the final code-head workflow [52078217135](https://github.com/azazalishah-2026/ISSB/actions/runs/52078217135) passed all tests, typecheck and build.
- [ ] Remaining quality work: independently audit answer keys across the complete bank, improve metadata coverage for the 94 legacy untagged questions, and test question rendering / difficulty filters in desktop and mobile browsers.
- [ ] No production database, migration, deployment, main-branch merge or paid service was changed.


## Pakistan constitutional literacy and civic institutions — 27 December 2026

- [x] Added 10 original Pakistan Studies / General Knowledge MCQs, expanding the total bank from 232 to **242**.
- [x] Coverage: constitutional protection of life and liberty (Article 9), fair trial (10A), dignity and privacy of home (14), association (17), access to information (19A), religious freedom (20), equality (25), education (25A), and Election Commission responsibilities (218).
- [x] Every new item includes a topic, difficulty, explanation and direct official Pakistan Code Constitution source (2024 edition, amended through the Twenty-sixth Amendment).
- [x] Added regression tests for all 10 answer keys and their official source links; updated totals to 242 MCQs, 148 enriched questions and 18 sourced questions.
- [x] Final integrated code-head workflow [52078409194](https://github.com/azazalishah-2026/ISSB/actions/runs/52078409194) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Continue the Pakistan Studies sequence with constitutional structure and federal-provincial responsibilities, while avoiding volatile office-holder or seat-count facts unless dated and sourced.
- [ ] Browser/mobile testing and full historical answer-key audit remain pending.
- [ ] No production database, migration, deployment, main-branch merge or paid service was changed.


## Constitutional structure and federal-provincial relations — 27 December 2026

- [x] Added 8 further original Pakistan Studies MCQs covering Federal Government (Articles 90–91), Provincial Government (Article 129), local government (140A), Council of Common Interests (153–154), National Finance Commission (160), and court jurisdiction / structure (175).
- [x] Questions explain the institutional roles and include the official Pakistan Code Constitution (2024 edition, amended through the Twenty-sixth Amendment) as the source.
- [x] Added answer-key and source regression tests for all 8 items.
- [x] Total question bank is now **250 MCQs**, with **156** questions carrying topic/difficulty/source metadata and **26** carrying official source links.
- [x] Final code-head workflow [52078558186](https://github.com/azazalishah-2026/ISSB/actions/runs/52078558186) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Remaining: expand non-constitutional Pakistan Studies coverage, audit legacy answer keys and metadata, and perform responsive browser testing.
- [ ] No production database, migration, deployment, main-branch merge or paid service was changed.


## Pakistan Movement history and chronology — 27 December 2026

- [x] Added **15 original Pakistan Movement / Pakistan history MCQs**, increasing the overall bank from 250 to **265**.
- [x] Coverage includes the Aligarh Movement, Simla Deputation (1906), founding of the All-India Muslim League at Dhaka (1906), Morley–Minto reforms (1909), Lucknow Pact (1916), Khilafat Movement, Jinnah's Fourteen Points (1929), Iqbal's Allahabad Address (1930), Government of India Act (1935), 1937 provincial elections, Lahore Resolution (1940), Cripps Mission (1942), Cabinet Mission (1946), 3 June Plan (1947), and first Constituent Assembly session (10 August 1947).
- [x] Each question includes a topic, difficulty, explanation and official institutional source from the Embassy of Pakistan / Ministry of Information and Broadcasting or National Assembly archives.
- [x] Added independently curated answer-key and official-source regression checks for all 15 questions.
- [x] Updated bank quality expectations to **265 total MCQs**, **171 enriched questions**, and **41 questions with sources**.
- [x] Final integrated code-head workflow [52078881627](https://github.com/azazalishah-2026/ISSB/actions/runs/52078881627) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Next: expand Pakistan Movement into a structured topic sequence with causes, constitutional milestones, key personalities and chronological revision; audit legacy answer keys and metadata.
- [ ] Responsive browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge or paid service was changed.
## Pakistan Movement and early state formation expansion — 27 December 2026

- [x] Added 13 original MCQs covering the Nehru Report, Round Table Conferences, Muslim League reorganisation, 1945–46 election results, Delhi Convention, Interim Government, Indian Independence Act, first Constituent Assembly leadership, National Flag approval, the Fundamental Rights and Minorities Committee, first Governor-General, and Objectives Resolution.
- [x] Added topic, difficulty, explanation and institutional source references to all 13 questions.
- [x] Added curated answer-key and source regression checks for the complete batch.
- [x] Updated bank quality assertions to **278 total MCQs**, **184 enriched questions**, and **54 questions with source URLs**.
- [x] Corrected an initial CI count mismatch after the test output identified that the batch contained 13 questions rather than 12.
- [x] Final integrated code-head workflow [52079265839](https://github.com/azazalishah-2026/ISSB/actions/runs/52079265839) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Continue the full legacy answer-key audit and enrich the remaining untagged questions with verified topic/difficulty metadata.
- [ ] Responsive browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge or paid service was changed.
## Legacy practice-bank metadata and answer-key audit — 27 December 2026

- [x] Reviewed all 94 previously untagged legacy MCQs across verbal reasoning, non-verbal reasoning, General Knowledge, English, quantitative aptitude and science.
- [x] Added explicit topic and foundation/intermediate difficulty metadata to all 94 legacy questions without changing their question text or answer options.
- [x] Added curated regression checks for all 94 legacy answer keys, including arithmetic calculations, sequences, grammar, spatial reasoning, geography, basic science and general knowledge.
- [x] Strengthened the metadata invariant: all **278/278** MCQs must now carry a valid topic and difficulty; **54** questions retain direct source URLs.
- [x] Resolved an ambiguous test lookup where the phrase “renewable energy source” matched both the wind and solar questions; the final audit uses the full solar-question stem.
- [x] Final code-head workflow [52079524651](https://github.com/azazalishah-2026/ISSB/actions/runs/52079524651) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Continue independent subject-matter source review for older factual items; curated regression checks protect answer-key stability but do not replace external verification of every legacy fact.
- [ ] Responsive browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge or paid service was changed.
## Pakistan economy and general science expansion — 27 December 2026

- [x] Added 12 original Pakistan economy MCQs on national accounts/GDP, PBS, SBP, monetary policy, CPI, fiscal deficits, Economic Survey, FBR, trade balance, remittances, direct taxation and agriculture's economic role.
- [x] Added 12 original general science MCQs on SI units, current, power, energy, Newton's third law, density, frequency, resistance, pressure, the water cycle, DNA and sound propagation.
- [x] Added institutional references to all 24 new questions, including PBS, SBP, Ministry of Finance, FBR, NIST, NASA, USGS and the National Human Genome Research Institute.
- [x] Added curated answer-key and HTTPS source regression checks for all 24 questions; resolved overlapping legacy stems and corrected the sound-wave source mapping.
- [x] Updated bank assertions to **302 total MCQs**, **302 with topic/difficulty metadata**, and **79 with source URLs**.
- [x] Final integrated code-head workflow [52080883766](https://github.com/azazalishah-2026/ISSB/actions/runs/52080883766) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Continue Pakistan Studies and international affairs expansion, and independently verify legacy factual items against authoritative sources.
- [ ] Responsive browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge or paid service was changed.

## International affairs and strategic world geography — 27 December 2026

- [x] Added **13 original MCQs**, increasing the bank from 302 to **315** questions.
- [x] Coverage: the UN's six principal organs, General Assembly, Security Council responsibilities and composition, International Court of Justice, IMF, World Bank Group, WTO, Strait of Hormuz, Strait of Malacca, Bab el-Mandeb, Suez Canal and Panama Canal.
- [x] Added topic, difficulty, explanatory feedback and authoritative source URLs to every new question.
- [x] Added curated answer-key and source regression checks for all 13 questions; updated total, metadata and sourced-question assertions to **315**.
- [x] Final integrated code-head workflow [52081485126](https://github.com/azazalishah-2026/ISSB/actions/runs/52081485126) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Next content pass: deepen international relations and regional organisations with Pakistan-focused context, then review Knowledge Atlas coverage for overlap and gaps.
- [ ] Mobile/desktop browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge, paid service or CSS track change was made.

## Pakistan international relations and regional diplomacy expansion — 27 December 2026

- [x] Added **8 original Pakistan-focused MCQs**, increasing the overall question bank from 315 to **323**.
- [x] Topics include Pakistan's UN admission date, constitutional Article 40, foreign-policy principles, Pakistan-China diplomatic relations, CPEC's connectivity purpose, Gwadar's role, SAARC's unanimity rule and OIC Charter objectives.
- [x] Expanded the existing Knowledge Atlas regional-organisations topic with **12 additional facts** and **8 additional comparison questions**; no duplicate topic or parallel data registry was created.
- [x] Added official references from Pakistan's Ministry of Foreign Affairs, the CPEC Secretariat, the United Nations, the SAARC Charter and the OIC Charter.
- [x] Added curated answer-key checks for all 8 new practice questions and Knowledge Atlas regression checks for Pakistan-specific facts, source links, unique stems and valid options.
- [x] Updated bank assertions: **323 total**, **323 enriched**, **100 source-linked** MCQs.
- [x] Final integrated code-head workflow [52082187333](https://github.com/azazalishah-2026/ISSB/actions/runs/52082187333) passed `npm test`, `npm run typecheck` and `npm run build`.
- [ ] Next: audit the Knowledge Atlas and practice-bank topic map for duplicated coverage, missing ISSB-relevant international relations themes and source freshness.
- [ ] Mobile/desktop browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge, paid service or CSS track change was made.


## Knowledge Atlas structural audit — 27 December 2026

- [x] Read the active-branch Knowledge Atlas registry, its regression tests, the full MCQ bank and the roadmap before proposing content changes.
- [x] Inventory the 22 authored Knowledge Atlas topics: Pakistan affairs/history/civics/economy/geography, international relations and organisations, science, ICT, defence awareness, English/mathematics, world knowledge/history, environment, space and culture.
- [x] Structural inventory: 22 authored knowledge topics contain 420 fact entries and 201 Atlas practice-question entries; separate curriculum registry nodes are not counted as fact/topic cards.
- [x] Identified two exact duplicate question stems across the Atlas: the Afghanistan-capital question and the SAARC Secretariat-location question. These are recorded for contextual deduplication, not cosmetically reworded without checking the learning objective.
- [x] Identified 43 repeated fact-term labels across the Atlas. Many are deliberate cross-topic references (for example Tirich Mir, Indus River, UN and regional organisations); the next pass must distinguish useful reinforcement from redundant duplicate teaching.
- [x] Identified uneven source coverage: 12 of 22 topics currently have no topic-level source list. Priority is to add authoritative references to factual/civic/defence/science topics before expanding question volume; source links must be checked, not guessed.
- [x] Identified uneven practice depth: multiple topics have only 4–5 Atlas questions despite covering broad subjects. Expansion should follow a syllabus-to-topic map and use beginner-to-advanced sequencing rather than arbitrary count targets.
- [ ] Next audit pass: build an ISSB syllabus coverage matrix across verbal/non-verbal reasoning, English, quantitative aptitude, general knowledge, Pakistan Studies, everyday science, current affairs, interview/PIQ, psychological tests, group discussion/planning and outdoor/team tasks. Mark each as covered, partial or missing, and distinguish Atlas notes from dedicated practice-bank/course coverage.
- [ ] Review exact duplicate stems and overlapping fact entries with topic context; preserve intentional cross-links and avoid deleting unique explanations.
- [ ] Verify source URLs and factual claims in priority topics against primary/official sources; separately flag volatile facts for dated Current Affairs treatment.
- [ ] Improve topic progression and add targeted original questions only where a documented coverage gap exists; include answer-key/source regression tests.
- [ ] Responsive browser interaction testing remains pending. No production database, migration, deployment, main-branch merge, paid service, CSS track or learner data was changed.


### Curriculum evidence-status clarification — 27 December 2026

- [x] Inspected `src/data/curriculum.ts` alongside the Atlas inventory.
- [x] Recorded a semantic limitation: the current registry labels a Knowledge Atlas topic `source-checked` whenever it has at least one source URL. That is a presence-of-sources indicator, not proof that every fact, answer key or lesson has been independently verified. Treat the status as provisional until the registry can distinguish source presence from claim-level review.
- [ ] Future registry refinement: introduce explicit evidence states such as `sources-present`, `partially-reviewed` and `verified` (or equivalent), with per-topic/per-claim review evidence; do not silently upgrade existing topics to verified.
- [ ] Keep the ISSB/CSS shared-topic map under review; track coverage should reflect actual syllabus relevance rather than topic availability alone.


## ISSB syllabus coverage matrix — first pass (27 December 2026)

This is an internal preparation-coverage matrix derived from the academy's existing content inventory. It is **not** represented as a complete or official ISSB syllabus. Official call letters, candidate instructions and current ISSB publications take precedence.

| Preparation domain | Existing coverage | Assessment | Gap / next action |
|---|---|---|---|
| Verbal reasoning | Reasoning chapter; verbal practice bank; adaptive recommendations and mistake/revision workflows | **Broad coverage; depth audit pending** | Audit subskills individually (analogy, classification, series, coding, directions, relationships and logical statements); add timed mixed sets and explanations where missing. |
| Non-verbal reasoning | Reasoning chapter; non-verbal practice bank | **Partial-to-broad** | Audit figure rotation/reflection, pattern progression, classification, matrices and spatial relationships; add original visual items only where coverage is absent. |
| English language | English chapter; English MCQ bank; language/literature Atlas topic | **Partial** | Expand and separately track grammar, vocabulary, sentence correction, comprehension, cloze/context and practical written communication. Add difficulty progression and answer-key audits. |
| Quantitative aptitude | Mathematics chapter; Maths MCQ bank; English & mathematics Atlas topic | **Partial** | Build a subtopic map for arithmetic, fractions/decimals, percentages, ratio/proportion, averages, profit/loss, interest, time/work, speed/distance, algebra and geometry. Identify under-tested areas before adding questions. |
| General knowledge / world awareness | Countries/capitals, world geography, oceans/waterways, organisations, world history and related Atlas topics; GK bank | **Broad topic breadth; verification pending** | Improve cross-topic coverage and balanced mixed practice; source-check factual claims and flag changing information for dated current affairs. |
| Pakistan Studies / Pakistan Affairs | Pakistan affairs, history, civics, economy, regional geography and strategic geography topics; GK bank | **Broad topic breadth; uneven practice depth** | Map history, geography, constitutional structure, institutions, economy and national development to explicit learning objectives; expand only evidenced gaps. |
| Everyday science | Science chapter; science bank; science, environment and space Atlas topics | **Partial** | Separate physics, chemistry, biology, human-body basics, environment and scientific method; add foundational explanations and a wider original question set with answer-key checks. |
| ICT / digital literacy | Science and technology chapter; digital-literacy and space-technology Atlas topics | **Partial** | Add computer fundamentals, hardware/software, operating systems, memory/storage, networks, internet concepts, data safety and responsible digital use. |
| Current affairs | Current-affairs chapter and centre; freshness labels, archive search and sync controls | **Feature foundation exists; live feed not active** | Keep static facts separate from dated developments. Sync remains disabled until the migration, backup, non-production rehearsal and explicit production approval sequence is completed. |
| Psychological written practice | WAT, TAT and SRT banks; psychological-writing and story-writing chapters | **Partial** | Increase original prompt variety and practice guidance for relevance, clarity and realistic expression. Never teach memorised “ideal” answers or fabricated personality claims. |
| Interview / PIQ / self-awareness | Interview chapter; biodata worksheet; psychology/reflection and service-awareness content | **Partial** | Build a complete, privacy-conscious PIQ preparation checklist and genuine-experience reflection prompts; improve question coverage for education, interests, responsibilities, motivation and service awareness. |
| Communication / lecturette | Communication chapter and lecturette bank | **Partial** | Add structured speaking drills for concise openings, connected arguments, examples, conclusions, listening and respectful disagreement. |
| Group planning / teamwork | Group-planning chapter; GPE and command scenario banks; teamwork content | **Partial** | Add more varied, original scenarios with clear objectives, constraints, role allocation, prioritisation, communication and debrief rubrics. Assess collaboration, not dominance. |
| Leadership / personal qualities | Selection-area and leadership chapters; reflection and teamwork exercises | **Partial** | Convert broad qualities into observable reflection criteria and practical, age-appropriate group exercises; do not claim to predict official selection. |
| Service awareness / motivation | Service-awareness chapter and interview guidance | **Partial** | Expand high-level, public, non-operational understanding of the services, their roles, values and public responsibilities using authoritative sources. |
| Physical readiness / healthy routine | Healthy-routine chapter | **Introductory only** | Keep guidance general, age-appropriate and safety-focused. Do not prescribe strenuous plans or imply that an app can assess medical fitness or official eligibility. |

### Coverage rules for the next development passes

1. Treat **broad** as evidence that a subject exists, not proof that every subtopic is complete or fact-checked.
2. Mark a subtopic complete only when it has a clear learning objective, an explanation or lesson, suitable original practice, validated answer keys where applicable, and reliable sources for factual claims.
3. Keep the source of truth in existing registries and banks. Do not create duplicate topic registries or copy existing learner content into a second system.
4. Prioritise missing foundations first, then intermediate application, then mixed/timed practice.
5. Keep volatile facts in dated Current Affairs entries rather than embedding them as timeless static facts.
6. Preserve honest self-reflection. No fabricated PIQ, interview, WAT, TAT or SRT responses and no guaranteed-selection claims.

### Prioritised development queue

- [ ] **P1 — English and quantitative aptitude audit:** create explicit subtopic inventories, count current questions by skill and difficulty, identify empty/weak cells, then add original content with answer-key tests.
- [ ] **P2 — Science and ICT expansion:** map foundations across physics, chemistry, biology, environment and digital literacy; add source-backed explanations and balanced practice.
- [ ] **P3 — Psychological writing and interview/PIQ:** expand prompts and practical guidance while protecting honesty and candidate privacy.
- [ ] **P4 — Group planning and communication:** expand original scenarios and transparent skill-based review rubrics.
- [ ] **P5 — Factual/source verification:** check high-impact Pakistan Studies, civics, science and international-affairs claims against primary sources; correct any unsupported or ambiguous entries.
- [ ] **P6 — Browser and responsive testing:** verify mobile and desktop flows after the content work; no browser testing is claimed by this audit.

**Current release boundary:** ISSB remains the only active priority. CSS remains locked. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed by this matrix.


### P1 subtopic inventory — English and quantitative aptitude (27 December 2026)

A topic-label review of the active practice banks shows that both subjects already have meaningful foundations, but the coverage is not yet balanced enough to call comprehensive.

**English — observed coverage:** subject–verb agreement, articles, tense, synonyms/antonyms, prepositions, plural forms, punctuation, vocabulary, passive voice, comparison, parts of speech, conditionals, gerunds, reported speech and sentence structure.

**English — priority gaps to verify and fill:** reading comprehension with evidence-based answers; sentence correction/editing; cloze and context vocabulary; common error identification; broader tense/aspect coverage; conjunctions, modifiers and clauses; and mixed grammar application. Avoid adding near-identical one-line grammar questions merely to increase the bank count.

**Quantitative aptitude — observed coverage:** percentages, averages, speed/distance/time, ratios, unitary method, algebra, geometry, simple interest, fractions, LCM/divisibility, rates, statistics, work/time and probability.

**Quantitative aptitude — priority gaps to verify and fill:** decimals and fraction operations as standalone skills; profit/loss and discount; proportion and variation; compound interest where appropriate to the preparation level; age and mixture word problems; perimeter/area/volume; data interpretation from tables/charts; and multi-step applied problems. Existing topics such as percentages and geometry already have several items, so expansion should focus on weak skills rather than duplicate those areas.

**Implementation gate before adding a batch:**
- [ ] Build a machine-readable or test-backed subtopic inventory for each bank, including question count and difficulty distribution.
- [ ] Verify the runtime array counts against the bank regression-test totals before editing. The source inspection and test assertions must agree; do not change a count assertion simply to silence a mismatch.
- [ ] Identify duplicate stems and near-duplicate learning objectives across English and Maths.
- [ ] Add only the highest-priority missing subtopics, with original wording, four distinct options, correct answer, explanation, topic label and difficulty.
- [ ] Add independent answer-key checks for every new batch, then run the complete CI workflow.

**Current state:** no question-bank code was changed in this pass. The last recorded integrated code workflow for commit `a9c3107f2a2354db2fccddd6e2cabbe76c8e0ab6` reports `npm test`, typecheck and build steps as successful in GitHub Actions run [52082187333](https://github.com/azazalishah-2026/ISSB/actions/runs/52082187333). This does not replace a fresh CI run after future content changes.
## English practice-bank expansion — 27 December 2026

- [x] Reconciled the six runtime MCQ arrays against the regression-test inventory before editing: verbal 49, non-verbal 40, general knowledge 107, English 45, mathematics 46 and science 36 (**323 total**).
- [x] Added **10 original English MCQs**, taking English from **45 to 55** and the combined MCQ bank from **323 to 333**.
- [x] New coverage: two short-passage comprehension questions, sentence correction, contextual vocabulary/cloze, error identification, conjunctions, relative clauses, modifier placement, tense/aspect and mixed grammar application.
- [x] Added independent answer-key regression checks for all 10 new questions and required-topic checks for the new English subskills.
- [x] Preserved the 100 existing source-linked MCQs; the new language questions do not assert changing factual claims or invent source citations.
- [x] Corrected five existing English topic classifications where the label did not match the tested skill (including passive voice, punctuation, comparison, adverbs and reported speech).
- [x] Final integrated GitHub Actions run [52093362540](https://github.com/azazalishah-2026/ISSB/actions/runs/52093362540) passed `npm test`, `npm run typecheck` and `npm run build` on code commit `8d15fbc563eaa51d07dc7b21b78c74b2542acb5b`.
- [x] The first CI attempt exposed one exact duplicate English stem and one stale curated-test lookup; both were corrected before the final passing run. The global uniqueness regression test now passes.
- [ ] Follow-up quality pass: review near-duplicate learning objectives (including repeated introductory-comma and adjective-identification patterns), audit distractor quality and broaden reading-comprehension passage types.
- [ ] Mobile/desktop browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.
## Quantitative aptitude expansion — 27 December 2026

- [x] Audited the existing 46-question mathematics bank by actual runtime array contents and topic labels before adding material.
- [x] Added **10 original applied-mathematics MCQs**, taking Maths from **46 to 56** and the combined MCQ bank from **333 to 343**.
- [x] New coverage: decimal operations, fraction division, profit and loss, compound interest, age problems, mixture problems, cuboid volume, basic data interpretation and inverse work-rate application.
- [x] Added independently checked answer-key tests for all 10 questions and regression checks for the new topic labels.
- [x] Final integrated GitHub Actions run [52093513970](https://github.com/azazalishah-2026/ISSB/actions/runs/52093513970) passed `npm test`, `npm run typecheck` and `npm run build` on code commit `54ba761d799d70be860910295e3e114c6ee6ae64`.
- [x] Final bank inventory confirms **343 questions with 343 unique normalized stems** across the six MCQ banks.
- [ ] Follow-up: add graduated multi-step data interpretation and geometry practice, and audit existing repeated discount/percentage and work-rate question objectives before adding further volume.
- [ ] No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.
## Science and ICT coverage audit — 27 December 2026

- [x] Inspected the live practice-bank arrays, Knowledge Atlas topics, curriculum registry, topic-filter service and Practice Centre before proposing a new ICT bank.
- [x] Science practice currently contains **36 MCQs**. Coverage includes SI units, electricity, waves, energy, measurement, matter, Earth science, biology, chemistry and basic genetics; most individual subtopics have only one question.
- [x] Knowledge Atlas inventory: Everyday Science has **14 facts / 5 questions**; ICT & Digital Literacy has **12 / 5**; Space & Modern Technology has **10 / 5**; Environment & Climate has **10 / 5**.
- [x] These four Atlas topics currently have no topic-level source lists. Add checked primary/official references before marking their factual content verified.
- [x] Identified an architecture gap: ICT currently exists as Atlas notes only. The typed practice-bank `Kind`, bank map and Practice Centre expose a dedicated Science set but no dedicated ICT set. Do not mix ICT questions into Science or General Knowledge just to make them appear in the quiz.
- [x] P2 implementation: added a separate `ICT` MCQ bank and `ict` practice kind end-to-end (type registry, practice topic filtering, drill flow, Practice Centre card, server attempt allowlist, and adaptive recommendations). Existing learner records and schedules remain unchanged; the existing local Mistake Notebook and Spaced Revision workflows accept ICT topics through their shared topic model.
- [ ] Expand science foundations in balanced batches across physics, chemistry, biology, Earth/environment and scientific reasoning; add curated answer-key checks and source links where claims need them.
- [x] Added a five-reference topic-level source list to ICT & Digital Literacy (ODNI, IETF, CISA and NIST). Source presence does not mean every fact has been claim-by-claim verified.
- [ ] Add authoritative topic-level references for Everyday Science, Space & Modern Technology, and Environment & Climate; distinguish stable fundamentals from time-sensitive technology facts.
- [ ] Keep browser/responsive testing pending until the full P2 implementation is complete. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.
## Dedicated ICT practice integration — 27 December 2026

- [x] Added **13 original ICT MCQs** covering ICT fundamentals, hardware/software, CPU, RAM, operating systems, persistent storage, LANs, DNS, HTTP, HTTPS, phishing awareness, MFA and backups.
- [x] Nine of the new questions include reference links to primary or authoritative materials (ODNI Cyber Explore, IETF RFCs, CISA and NIST). All 13 include four distinct options, an answer key, an explanation, a topic and a difficulty level.
- [x] Registered `ict` in the shared `Kind` union and `KINDS` list, so the existing drill route validates the new type without a route or database migration.
- [x] Integrated ICT into the Practice Centre under a separate Technology category, the drill runner, topic list/filter, server-side `saveAttempt` allowlist and adaptive recommendation engine.
- [x] ICT weak-topic recommendations use the existing generic progress and spaced-revision mechanisms; the device-local Mistake Notebook remains available for any ICT topic without introducing another learner-data store.
- [x] Final bank inventory: verbal 49, non-verbal 40, general knowledge 107, English 55, mathematics 56, science 36 and ICT 13 (**356 MCQs total**). The 13 ICT questions include 9 source-linked questions, bringing the bank to **109 source-linked MCQs**.
- [x] Added regression tests for all 13 ICT answer keys, required topic labels, source presence, focused topic filtering, adaptive starter recommendations and bank registration.
- [x] Full GitHub Actions verification [52099116431](https://github.com/azazalishah-2026/ISSB/actions/runs/52099116431) passed `npm test`, `npm run typecheck` and `npm run build` on code commit `617ea2cb2df5f17f561f44209943f116299168ae`.
- [x] After adding the ICT Knowledge Atlas references, final GitHub Actions run [52099228921](https://github.com/azazalishah-2026/ISSB/actions/runs/52099228921) passed `npm test`, `npm run typecheck` and `npm run build` on code commit `b89e853a145bf3bbf0bb33bb3a5214bfa758d720`.
- [x] Added five topic-level ICT references to the Knowledge Atlas article and a regression test for the source list.
- [x] Completed a claim-by-claim source-mapping pass for all 12 ICT Atlas facts. Each fact now carries one or more direct reference URLs, and the regression test checks that every fact is linked to the topic source list with no unused references. This establishes traceability to sources, not an external peer-review or a blanket guarantee of correctness.
- [x] Added authoritative topic-level reference lists for Everyday Science, Space & Modern Technology, and Environment & Climate, with regression tests for expected reference hosts and HTTPS URLs.
- [x] Completed claim-by-claim source mapping for all 14 Science, 10 Space & Modern Technology and 10 Environment & Climate facts; regression tests enforce source-to-bibliography consistency.
- [ ] Mobile/desktop browser testing remains pending. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## ICT Knowledge Atlas claim-level source mapping — 27 December 2026

- [x] Rechecked all 12 ICT facts against authoritative or educational references and replaced the broad topic-only bibliography with claim-level source URLs.
- [x] Hardware and software definitions link to NIST glossary entries; operating-system facts link to NIST and OpenStax; CPU, RAM, storage, networking, internet and browser facts link to the relevant OpenStax introductory computing chapters; phishing, MFA and backups link to CISA guidance.
- [x] Added optional `sourceUrls` to Knowledge Atlas fact records, preserving compatibility with existing topics.
- [x] Strengthened `academy.test.ts`: exact ICT fact inventory, every fact must have at least one HTTPS source, each fact URL must exist in the topic bibliography, and every bibliography entry must support at least one fact.
- [ ] Review the wording and source coverage again during the next curriculum quality pass; claim-level links improve traceability but do not substitute for independent expert review.
- [x] Added claim-level source mapping for Science, Space & Modern Technology and Environment & Climate; see the 27 December 2026 review section below.
- [ ] Mobile/desktop browser testing remains pending. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## Science, Space and Environment reference-list expansion — 27 December 2026

- [x] Added 11 references to Everyday Science, spanning OpenStax Chemistry and Biology, OpenStax Physics, NIST constants, NOAA instruments and NASA Earth facts.
- [x] Added 9 references to Space & Modern Technology, spanning NASA solar-system/satellite/telescope material, GPS.gov, NIST AI/cloud/encryption definitions and FTC online-tracking guidance.
- [x] Added 11 references to Environment & Climate, spanning NOAA climate definitions, NASA greenhouse-effect material, IPCC, IPBES, FAO, U.S. Department of Energy, USGS and UNEP.
- [x] Added regression tests requiring the three topics to retain their source lists, HTTPS URLs and expected authoritative source hosts.
- [x] Full GitHub Actions run [52107365956](https://github.com/azazalishah-2026/ISSB/actions/runs/52107365956) passed `npm test`, `npm run typecheck` and `npm run build` on code commit `a341244d8aa75b1a45ee3c34c33b3f9e0d72cdbb`.
- [x] Completed claim-by-claim source mapping for all 14 Everyday Science facts, all 10 Space & Modern Technology facts, and all 10 Environment & Climate facts. Each fact now has one or more source URLs mapped to its topic bibliography.
- [x] Revisited ICT wording during the editorial pass and linked the Software fact to both NIST and the OpenStax computer-systems chapter.
- [ ] Mobile/desktop browser testing remains pending. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## Claim-level source mapping — Science, Space and Environment — 27 December 2026

- [x] Everyday Science: mapped all **14 facts** to OpenStax, NIST, NOAA, NASA and NHGRI references. Clarified standard gravity as the defined standard value (9.80665 m/s²) and stated the exact speed of light in vacuum (299,792,458 m/s), with the approximate value retained for recall.
- [x] Space & Modern Technology: mapped all **10 facts** to NASA, GPS.gov, NIST and FTC references. Refined GPS, AI, cloud computing, encryption and digital-footprint wording to align more closely with cited definitions.
- [x] Environment & Climate: mapped all **10 facts** to NOAA, NASA, IPCC, IPBES, FAO, U.S. Department of Energy, USGS and UNEP references. Clarified climate normals, greenhouse effect, biodiversity, deforestation, ecosystems and glacier descriptions.
- [x] Regression tests now require every fact in ICT, Science, Space and Environment to have one or more HTTPS source URLs, require each URL to appear in the topic bibliography, and reject unused topic references.
- [x] Full GitHub Actions run [52107852048](https://github.com/azazalishah-2026/ISSB/actions/runs/52107852048) passed `npm test`, `npm run typecheck` and `npm run build` on code commit `cb51efe1c21e30b458365aeb1f9f695fdfd0785b`.
- [x] Completed a targeted second editorial pass on ICT, Science and Environment wording; updated software, chemical formula explanations, mitochondria/ATP and renewable-energy examples. Broader claim-by-claim subject-matter review remains ongoing.
- [ ] Mobile/desktop browser testing remains pending. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## Knowledge Atlas second editorial pass — 27 December 2026

- [x] Reworded the ICT Software fact to remove an unnecessary and potentially confusing clause; it now describes software as programs and associated data that tell a computer how to perform tasks.
- [x] Added the OpenStax Computer Systems Organization reference to the ICT Software fact and bibliography.
- [x] Expanded the Science Carbon dioxide fact to explain the one-carbon/two-oxygen molecular composition.
- [x] Clarified common salt as sodium chloride, an ionic compound of sodium and chloride ions.
- [x] Refined the mitochondria fact to describe their role in ATP production during aerobic cellular respiration.
- [x] Expanded renewable-energy examples to include sunlight, wind, flowing water, geothermal heat and biomass.
- [x] Added regression assertions for these reviewed explanations and source linkage.
- [x] GitHub Actions run [52109853364](https://github.com/azazalishah-2026/ISSB/actions/runs/52109853364) passed `npm test`, `npm run typecheck` and `npm run build` on commit `66d3f9082959d56bab8221de91b9687fefa37fd5`.
- [ ] Full expert review of every Knowledge Atlas claim and every source page remains ongoing; this targeted editorial pass is not independent certification.
- [ ] Mobile and desktop browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## Knowledge Atlas practice drill expansion — 27 December 2026

- [x] Expanded ICT & Digital Literacy from 5 to **10** original practice questions.
- [x] Expanded Everyday Science from 5 to **10** original practice questions.
- [x] Expanded Space & Modern Technology from 5 to **10** original practice questions.
- [x] Expanded Environment & Climate from 5 to **10** original practice questions.
- [x] Added 20 questions covering operating systems, DNS, HTTPS/TLS, RAM versus persistent storage, multi-factor authentication, molecular composition, standard gravity, speed of light, blood and heart basics, Earth's orbit, telescopes, AI, cloud computing, encryption, greenhouse effect, climate normals, deforestation and ecosystems.
- [x] Added regression checks requiring ten questions per topic, unique stems, four distinct non-empty options, valid answer indexes and useful explanations; curated answer-key assertions cover representative new questions.
- [x] GitHub Actions run [52110029437](https://github.com/azazalishah-2026/ISSB/actions/runs/52110029437) passed `npm test`, `npm run typecheck` and `npm run build` on commit `a881dbbf8510411f65f8eccaeb771483e68944a7`.
- [x] Completed the next focused Knowledge Atlas batch for Pakistan Affairs, constitutional foundations, Pakistan Movement and international relations; the 356-question main practice bank remains unchanged. Further topic-depth expansion and independent answer-key review remain ongoing.
- [ ] Continue independent claim-level review of source wording and all answer keys. The new structural tests do not independently prove every answer across the full question inventory.
- [ ] Mobile and desktop browser testing remains pending. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## Pakistan Affairs, civics, Pakistan Movement and international relations drill expansion — 27 December 2026

- [x] Audited the four existing Knowledge Atlas topics before editing: Pakistan Affairs (13 questions), Pakistan civics (12), Pakistan history & Pakistan Movement (10), and International Relations & Diplomacy (12).
- [x] Added **20 original Atlas questions** without duplicating the separate 356-question main MCQ bank:
  - Pakistan Affairs: +5 (Indus drainage, Khunjerab Pass, Panjnad confluence, Potohar Plateau and the Indus river system).
  - Pakistan civics: +5 (Articles 9, 10A and 17, Council of Common Interests, and Election Commission responsibilities); added three constitutional fact notes and linked them to the official Constitution text.
  - Pakistan history & Pakistan Movement: +5 (Aligarh Movement, 1909 separate electorates, Jinnah's Fourteen Points, Cripps Mission and Cabinet Mission Plan).
  - International Relations & Diplomacy: +5 (treaties, soft power, General Assembly representation, geopolitics and multilateral diplomacy).
- [x] Added regression checks for exact topic counts (18, 17, 15 and 17), unique stems, four distinct options, valid answer indexes, explanation quality and curated answer keys.
- [x] GitHub Actions run [52110411945](https://github.com/azazalishah-2026/ISSB/actions/runs/52110411945) passed `npm ci --no-audit --no-fund`, `npm test`, `npm run typecheck` and `npm run build` on code/test commit `1a608b141b977316f533e69168b6ecfb096450c6`.
- [ ] Continue expanding other thin Atlas topics and independently review the full question answer keys; structural regression tests do not certify every existing answer.
- [ ] Mobile and desktop browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## English and Mathematics Knowledge Atlas expansion — 27 December 2026

- [x] Audited the existing Atlas topic and cross-checked the separate English and Mathematics practice banks to avoid repeating their existing question stems.
- [x] Expanded English & Mathematics from 5 to **15 Atlas questions** with 10 original additions: active voice, reading inference, prefixes, order of operations, highest common factor, square roots, unit conversion, arithmetic sequences and applied comprehension.
- [x] Added concise reference facts for voice, inference, order of operations, HCF, square roots, unit conversion and arithmetic sequences.
- [x] Added regression tests for exact count, unique stems, four distinct options, valid answer indexes, explanation quality and curated answer keys.
- [x] GitHub Actions run [52110782486](https://github.com/azazalishah-2026/ISSB/actions/runs/52110782486) confirmed `npm ci` and all 140 tests passed, but TypeScript flagged an implicit-any inference in the new curated-answer test; the test variable was given an explicit topic-question type in follow-up commit `307800e8c403f2f742fcf504b10899a743a068fc`.
- [x] Follow-up GitHub Actions run [52110887024](https://github.com/azazalishah-2026/ISSB/actions/runs/52110887024) passed `npm ci --no-audit --no-fund`, `npm test`, `npm run typecheck` and `npm run build` on corrected commit `307800e8c403f2f742fcf504b10899a743a068fc`.
- [ ] Confirm the complete CI result before treating this batch as fully verified.
- [ ] Continue with remaining thin Atlas topics and the independent full-bank answer-key review.
- [ ] Mobile and desktop browser testing remains pending. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## Islamiyat Knowledge Atlas expansion — 27 December 2026

- [x] Audited the existing Islamiyat Atlas topic and checked the separate practice-bank source for repeated question stems before editing.
- [x] Expanded Islamiyat from **4 to 12 original Atlas questions** (+8) and from 8 to **16 reference facts** (+8).
- [x] Added questions on the first revelation, Battle of Badr, Treaty of Hudaybiyyah, Conquest of Makkah, first caliph, qiblah, Hijri era and Surah Al-Fatihah.
- [x] Added fact-level source URLs and a topic bibliography using Cambridge University Press, Encyclopaedia Iranica, Oxford Academic and Qur'an text/reference pages. Source presence improves traceability but does not mean every theological interpretation has been independently adjudicated.
- [x] Added regression tests for exact counts, unique stems, four distinct options, valid answer indexes, explanation quality, fact-to-bibliography mapping and curated answer keys.
- [x] Confirmed no overlap for the newly added question stems against the separate `src/data/bank.ts` practice-bank file during the pre-edit check.
- [x] GitHub Actions run [52113949357](https://github.com/azazalishah-2026/ISSB/actions/runs/52113949357), run number 309, passed `npm ci --no-audit --no-fund`, `npm test`, `npm run typecheck` and `npm run build` on code/test commit `322a4ffa70a2c5bfd210c08dffdbdf6d69d60351`.
- [ ] Continue independent answer-key and source-page review; these structural tests do not certify every historical or religious claim in the full Atlas.
- [ ] Mobile and desktop browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## World Geography Knowledge Atlas expansion — 27 December 2026

- [x] Re-read the current Academy source, tests, practice-bank source and roadmap before editing.
- [x] Expanded World Geography from **5 to 15 original Atlas questions** (+10) and from 14 to **18 reference facts** (+4).
- [x] Added map literacy and physical geography coverage: latitude/longitude, Prime Meridian, Equator, watersheds, Sahara vs Antarctica, Andes, Nile, Amazon, and the Everest/Chimborazo measurement distinction.
- [x] Added fact-level source URLs and a bibliography using National Geographic educational references and NOAA's National Ocean Service.
- [x] Added regression checks for exact counts, fact-to-bibliography mapping, unique question stems, four distinct options, valid answer indexes, explanation quality and 10 curated answer keys.
- [x] GitHub Actions run [52117049342](https://github.com/azazalishah-2026/ISSB/actions/runs/52117049342), run number 311, passed `npm ci --no-audit --no-fund`, `npm test`, `npm run typecheck` and `npm run build` on commit `bd056f77b348bd48cc70062d10ab2105dca96e83`.
- [ ] Independent claim-by-claim source review remains pending; source mapping and structural tests are not a complete expert fact audit.
- [ ] Mobile and desktop browser testing remains pending.
- [ ] No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## Defence Services Awareness expansion — 27 December 2026

- [x] Re-read the existing Defence Services Awareness topic and confirmed it already had 10 facts and 5 questions; expanded the existing topic rather than creating a duplicate.
- [x] Expanded the topic to **18 facts and 15 original questions**, adding constitutional Articles 243–245, the Armed Forces oath, ISSB's selection purpose, broad service roles, integrity, humanitarian service and source-verification habits.
- [x] Added an official-source bibliography using the National Assembly's 2025 Constitution consolidation, the official ISSB selection-system page and official Pakistan Navy information. Nine added facts carry direct bibliography-linked source URLs.
- [x] Added regression checks for exact topic counts, source-to-bibliography consistency, unique stems, four distinct options, valid answer indexes, explanation quality, coverage terms and eight curated answer keys.
- [ ] GitHub Actions verification is pending because the monthly Actions minutes have been exhausted; run `npm test`, `npm run typecheck` and `npm run build` after the quota resets on 1 January 2027, or run them locally if a suitable Node.js environment is available.
- [ ] Independently review all answer keys and source pages; structural tests and source links are traceability checks, not external certification.
- [ ] Mobile and desktop browser testing remains pending. No production database, migration, deployment, main-branch merge, paid service, CSS implementation or learner data was changed.


## English Grammar expansion — 27 December 2026

- [x] Expanded the existing English & Mathematics Knowledge Atlas topic; no duplicate topic or parallel content store was created.
- [x] Added 6 grammar reference facts: present perfect, past continuous, articles, pronoun agreement, adjective/adverb distinction and conditional sentences.
- [x] Added 10 original grammar MCQs covering tense, articles, pronouns, adverbs, punctuation, conjunctions, reported speech, prepositions and conditionals. Combined English & Mathematics topic now has **25 questions**.
- [x] Added British Council LearnEnglish and Purdue OWL grammar references.
- [x] Updated regression coverage for the 25-question count, grammar fact coverage, unique stems, option validity and curated answer keys.
- [ ] Run full test suite, typecheck and production build; GitHub Actions quota was exhausted earlier, so verify whether a runner is available before treating this batch as validated.
- [ ] Review grammar explanations and source pages independently. No production database, migration, deployment, main-branch merge, CSS or learner data changes.


## Quantitative Aptitude expansion — 27 December 2026

- [x] Re-read the existing mathematics bank and its regression tests; retained the existing integrated `maths` practice kind rather than creating a disconnected aptitude bank.
- [x] Expanded the existing quantitative aptitude bank from 44 to **54 original MCQs** (+10).
- [x] Added HCF/divisibility, powers, applied percentage, time conversion, circumference, algebra with fractions, speed-unit conversion, complementary probability and successive discounts.
- [x] Added curated answer-key checks for all ten new questions; the shared MCQ tests continue to check four distinct options, valid answer indexes, explanations and metadata.
- [ ] GitHub Actions verification pending; check quota/runner availability before claiming tests, typecheck or build passed. Do not enable paid usage.
- [ ] Next: expand verbal and non-verbal reasoning in their existing integrated banks, then deepen English comprehension and sentence correction.
- [ ] No database migration, production database, deployment, main-branch merge, paid service, CSS implementation or learner data changed.


## Verbal and Non-Verbal Intelligence expansion — 27 December 2026

- [x] Expanded the integrated Verbal Intelligence bank from 39 to **49 MCQs** (+10).
- [x] Expanded the integrated Non-Verbal Intelligence bank from 30 to **40 MCQs** (+10).
- [x] Added reasoning coverage for series, coding, relationships, calendars, analogies, deduction, ranking, direction sense, rotations, mirror reasoning, paper folding, symmetry, grids and cube counting.
- [x] Added curated answer-key checks for all 20 additions.
- [ ] Re-run full CI and inspect all remaining failures; typecheck/build are not marked complete until verified.
- [ ] Next: raise English practice depth to its intended minimum and finish quantitative bank count/coverage alignment.
- [ ] No database, migration, production deployment, main-branch merge, paid service, CSS implementation or learner records changed.


## English and quantitative bank depth — 27 December 2026

- [x] Quantitative Aptitude bank expanded from 54 to **56 MCQs** (+2), adding unitary method and simultaneous equations.
- [x] English bank expanded from 43 to **55 MCQs** (+12), adding sentence correction, pronoun agreement, conditionals, punctuation, vocabulary, reported speech, adverbs, prepositions, modifiers and relative clauses.
- [x] Added curated answer-key regression checks for all 14 additions.
- [x] Corrected a non-verbal cube-counting option so the mathematically correct answer (54 face-centre cubes) is actually selectable.
- [ ] Latest full CI run and rerun remain to be checked; do not mark tests/typecheck/build successful until run reports success.


## Regression repair — syntax and answer-key review

- [x] Fixed missing commas between the previous final entries and the newly appended verbal, non-verbal, English and mathematics MCQ records.
- [x] Corrected the non-verbal cube-counting option set to include the mathematically correct value.
- [x] Aligned the semicolon regression lookup with the exact question stem.
- [ ] Await the newest GitHub Actions run; earlier attempts failed on TypeScript syntax before the test suite could fully execute.


## Test-suite alignment repair — 27 December 2026

- [x] Corrected Defence Services Awareness regression expectation to the verified 15-question topic count (18 facts remain).
- [x] Moved English grammar fact assertions into the English & Mathematics Atlas test; removed them from the unrelated international-relations topic test.
- [x] Aligned English & Mathematics Atlas expected question count with the expanded 25-question topic.
- [x] Updated shared MCQ bank regression totals to 400 after the verbal, non-verbal, English and quantitative additions.
- [x] Made the semicolon and 5×5×5 cube answer checks target their exact newly added questions.
- [ ] Re-run CI; confirm test, typecheck and build before marking complete.

- [x] Refined the 5×5×5 cube-counting regression lookup to target the exact question rather than an older 3×3×3 item.

- [x] Removed two duplicate English question stems by rewriting the added preposition and direct-address punctuation questions.
- [x] Corrected regression expectations for the 15-question Defence Services topic and 25-question English & Mathematics Atlas topic.
- [x] Kept grammar-fact assertions attached to the English & Mathematics topic.
- [x] Distinguished the newly added semicolon item from the older semicolon item in curated answer-key checks.


## Regression validation and English/timed practice expansion — 28 December 2026

- [x] Re-ran the previous full GitHub Actions regression pipeline: run [#344](https://github.com/azazalishah-2026/ISSB/actions/runs/52142799352) completed successfully; dependency install, all tests, TypeScript typecheck and production build passed.
- [x] Added two original reading-comprehension passages with six linked questions, explanations, difficulty levels and a dedicated passage display in the English drill. The English bank now contains 73 questions; the shared MCQ bank contains 406.
- [x] Added regression checks for passage count, passage uniqueness, structure and all six curated answer keys.
- [x] Added visible per-question countdowns for verbal reasoning (30 seconds), non-verbal reasoning (35 seconds) and English practice (30 seconds; 60 seconds for passage questions). Expired items can be continued and are recorded as unanswered.
- [x] Expanded the mixed mock to include timed verbal and non-verbal sections (four questions each), plus timed general knowledge and science questions; the existing WAT/SRT sections remain included.
- [x] Kept the additions inside the existing English/Intelligence drill flows, preserving the existing topic filters and saved-attempt kind.
- [x] Verified the corrected test expectations and timed-mock changes in GitHub Actions run [#347](https://github.com/azazalishah-2026/ISSB/actions/runs/52353642562): dependency install, full tests, TypeScript typecheck and production build all passed.
- [ ] Next ISSB priorities: advanced quantitative aptitude sets, larger mixed intelligence mocks, group discussion/lecturette learning guides and deeper source-reviewed interview curriculum.
- [ ] No production database, migration 0004, production sync, deployment, main-branch merge, CSS implementation, paid service or learner data was changed.


## Quantitative aptitude expansion — 29 December 2026

- [x] Added 12 original quantitative aptitude MCQs covering compound interest, profit/loss, averages, average speed, work-rate, map scale, mensuration, probability, simultaneous equations, successive percentages, age ratios and statistics.
- [x] Added independently checked answer-key regression assertions for all 12 new questions and checked the expanded Mathematics bank count (80).
- [x] Added timed Mathematics practice: 45 seconds for foundation/intermediate questions and 60 seconds for advanced questions.
- [x] Added three quantitative aptitude questions to each mixed mock, with difficulty-aware timing.
- [x] Corrected a placement issue found by CI: the 12 advanced questions had been appended to the Non-Verbal bank instead of Mathematics. Moved all 12 into `MATHS`, restoring the intended Non-Verbal count and bringing Mathematics to 80 questions.
- [ ] Next: build fuller timed mock variants and Group Discussion/Lecturette learning guides with practical evaluation rubrics.


## Communication preparation — Group Discussion and Lecturette — 29 December 2026

- [x] Added a dedicated Group Discussion guide with a six-step contribution method, constructive disagreement, listening, inclusion and practical behaviour guidance.
- [x] Added a Lecturette guide with a clear opening/body/conclusion structure and eight original practice topics with research angles, key points and closing ideas.
- [x] Added a local self-review checklist for relevance, clarity, listening, respect, evidence and team contribution; it is explicitly a reflection aid, not an official assessment score.
- [x] Linked the new guide from the Practice Centre; no new database tables or learner-record changes were introduced.
- [ ] Run the full test suite, TypeScript typecheck and production build; verify the new route and navigation before marking the module validated.
- [ ] Next: expand timed mock variants and add original interview curriculum with honest, experience-based answer practice.


## CI failure investigation and quantitative syntax repair — 29 December 2026

- [x] Inspected the failed CI runs associated with the quantitative correction and communication-guide roadmap commits.
- [x] Identified the blocking cause: a missing comma after the final simultaneous-equations record in `src/data/bank.ts`, which caused Node's TypeScript parser to fail before the bank-dependent test files could load.
- [x] Added the missing array-item separator in commit `96e83bdc784c128aa237d95f7db21dcd715338f1`.
- [ ] CI has not yet produced a run for the repair commit; tests, typecheck, build and route verification remain unconfirmed. The three earlier commits remain failed and must not be described as passing.
- [ ] Next: obtain a fresh CI run for the repaired branch, then build fuller timed mock variants and an original interview curriculum with honest, experience-based practice.

## Communication route registration repair — 29 December 2026

- [x] Inspected CI run #358: all 147 tests passed; TypeScript failed because `/communication` was missing from the generated TanStack route type registry.
- [x] Registered the communication route in `src/routeTree.gen.ts`, including full-path, route-ID, module augmentation and root-child entries.
- [ ] A fresh GitHub Actions run has not yet appeared for the route-registry repair; typecheck and build remain pending.
- [ ] Vercel preview status is pending; do not treat the route as deployed or browser-verified.
- [ ] Next: confirm the route-registry repair with CI, then continue the timed mock variants and original interview curriculum.

## Vercel preview and CI verification — 29 December 2026

- [x] Reviewed Vercel failure notifications in the primary Gmail account. The failures corresponded to earlier commits before the communication route registry repair.
- [x] Confirmed the latest preview deployment for commit `0ca950364b9f4473d54fd9a46395cb3c9da3b62d` is `READY`.
- [x] Inspected Vercel build events: install, Vite/TanStack build and deployment completed successfully.
- [x] GitHub Actions run #362 passed: `npm ci`, `npm test`, `npm run typecheck`, and `npm run build`.
- [x] Vercel status check for the latest commit is `success`.
- [ ] Browser-level route and interaction verification remains outstanding; Vercel build readiness alone does not prove every screen works at runtime.
- [ ] Next: add distinct timed mock formats (foundation, intermediate, advanced), then continue the interview curriculum.

## Timed mixed mock variants — 29 December 2026

- [x] Added Foundation, Intermediate and Advanced mixed-mock choices to the practice runner.
- [x] Varied section counts across verbal, non-verbal, general knowledge, science, quantitative aptitude, WAT and SRT; total lengths are 17, 22 and 29 tasks respectively.
- [x] Adjusted per-task time allowances by selected practice level and labelled the formats as academy-created practice, not official ISSB papers or scoring.
- [ ] Await fresh CI tests, TypeScript check, build and Vercel preview for commits `c407098` and `32d4e35`.
- [ ] Add regression coverage for each variant's section balance, task totals and timing before marking this work validated.
- [ ] Next: interview curriculum expansion with evidence-based self-reflection prompts.


## Timed mock CI repair and regression coverage — 29 December 2026

- [x] Inspected failed GitHub Actions run #366: all 147 existing tests passed; TypeScript failed because the new required `level` search field was missing from existing course, study, practice and progress links, and the validated route value needed the `MockLevel` union type.
- [x] Updated the drill route and all affected navigation links to pass the safe default `intermediate` level.
- [x] Extracted the three mock-level configurations into `src/data/mock-config.ts`, keeping section counts and timing multipliers in one testable source.
- [x] Added regression tests for each level's section balance, advertised task total (17/22/29), and timing progression; included the test in the standard `npm test` command.
- [x] GitHub Actions run [#379](https://github.com/azazalishah-2026/ISSB/actions/runs/52374097555) passed dependency install, all 350 tests (200 script tests + 150 TypeScript tests), TypeScript typecheck and production build on code commit `6149e69ca4c682f1e845f1b66793a595c9e22bb8`.
- [x] Vercel preview for code commit `6149e69ca4c682f1e845f1b66793a595c9e22bb8` reached `READY` at https://issb-master-academy-iwpxnqgjt-azazalishah168-5300.vercel.app.
- [ ] Browser-level interaction testing remains outstanding; build readiness is not runtime verification.
- [ ] Next after verification: expand the original interview curriculum and then continue the answer-key/source audit. No production database, migration, production deployment, main-branch merge, paid service or learner records were changed.


## Interview curriculum expansion — 29 December 2026

- [x] Expanded the original interview prompt bank from 12 to **25 prompts** across responsibility, disagreement, accountability, initiative, prioritisation, integrity, community contribution, learning, listening, adaptability, decision-making and personal values.
- [x] Kept guidance grounded in genuine experience, truthful uncertainty, fair reasoning and specific examples; the content does not provide fabricated personal stories or memorised scripts.
- [x] Added regression checks for the exact prompt count, uniqueness, instruction quality and essential interview themes.
- [x] Interview prompt-bank regression suite passed in GitHub Actions run [#384](https://github.com/azazalishah-2026/ISSB/actions/runs/52374371386); this confirms the prompt data and test suite, not the newly added guide interface.
- [x] Added a structured interview guide with topic groups, experience/judgement answer-planning frameworks and a local self-review rubric.
- [x] The interview-guide interface and three-mode communication page passed GitHub Actions run [#387](https://github.com/azazalishah-2026/ISSB/actions/runs/52374549517) and the Vercel preview reached `READY` for code commit `9dcdb38185a3d800d132107539652b229f31a3c5`.
- [ ] Browser-level interaction testing remains outstanding.
- [ ] Continue the full answer-key and source audit.


## English comprehension and reasoning audit — 29 December 2026

- [x] Added a third original reading passage on evidence-led timetable review, with foundation, intermediate and advanced questions.
- [x] Expanded English reading comprehension from 6 to **11 questions across 5 passages**: two shorter passages with one question each and three longer passages with three questions each. All passages now render in a dedicated reading panel.
- [x] Added regression checks for passage length, grouping, question uniqueness and difficulty coverage; updated the overall MCQ inventory expectation from 418 to 421.
- [x] Clarified a blood-relations item by explicitly stating that all three people are siblings; added an answer-key regression check.
- [x] GitHub Actions run [#405](https://github.com/azazalishah-2026/ISSB/actions/runs/52491899429) passed dependency install, all tests, TypeScript typecheck and production build on code commit `3b1507f51e50742967a50393327bd63fe3b4f14`.
- [x] Vercel preview for the latest branch code reached `READY` at https://issb-master-academy-8kw6rbqgg-azazalishah168-5300.vercel.app (deployment built from roadmap commit `c8d9af259b9f4bb77d8eb33f1aee54343ed05506`).
- [ ] Browser verification remains blocked by Vercel deployment protection in the isolated browser; the preview redirected to Vercel login, so no claim is made about live UI interaction.
- [ ] Continue the systematic answer-key review across verbal, non-verbal, English, mathematics, science, ICT and general knowledge; separately review source freshness for time-sensitive material.

- [x] Standardised one ambiguous English comparative item to **clearer** and added a regression assertion for its answer key.

- [x] Updated the pre-existing English-bank inventory assertions to account for the 76-item English bank and its 9 passage-backed questions; the broader reading-comprehension test also accounts for two short passage-in-question items.

- [x] Converted the two earlier short comprehension items into dedicated passage fields so all 11 reading questions display their source text separately from the question. Regression checks now cover five passages, including single-question and three-question sets.


## 14. Latest development log — 29 December 2026

### Verbal intelligence practice expansion

- Expanded the original verbal reasoning bank from 49 to 61 MCQs (+12 original items).
- Added practice in number-series rules, alphabetical ordering, letter-shift coding, syllogistic deduction, basic arithmetic, ranking, calendar reasoning, clock angles, analogies and logical ordering.
- Added explicit answer-key regression checks for representative new items and retained the global four-distinct-options validation.
- Expected combined MCQ bank total: 433, subject to the full CI verification run.
- Previous roadmap commit CI #407 passed: tests, type-check and production build.
- The preview for commit `d70d3a39377cd5c135adf250e35f2fb86e9dc229` reached Vercel READY. Browser-level learner-flow verification remains pending because deployment protection redirects the isolated browser to authentication.
- This content is original academy practice, not an official ISSB paper or a claim about official test composition.

### Next quality gates

1. Run the full CI suite against the new verbal batch; correct any test or type errors before marking it complete.
2. Continue auditing answer-key logic, distractor quality, topic/difficulty labels and explanations across the remaining banks.
3. Expand non-verbal reasoning with original, accessible visual items and validated SVG assets; then strengthen quantitative aptitude.
4. Keep production deployment, database migration, main-branch merge and CSS release locked behind their separate approval gates.

---

## 2026-12-29 — original non-verbal diagram batch

- [x] Added six original diagram-backed non-verbal reasoning items: shape progression, clockwise arrow cycle, increasing dot pattern, vertical-mirror reflection, clockwise corner path and quarter-turn arrow rotation.
- [x] Added a shared responsive SVG renderer in the practice runner with accessible image descriptions; the question bank stores a constrained visual key rather than arbitrary markup.
- [x] Added regression checks for all six visual keys, answer explanations, distinct options and updated bank totals (439 MCQs; verbal 71; non-verbal at least 56).
- [ ] Verify GitHub Actions test, typecheck and lint results for this batch.
- [ ] Verify the Vercel preview build for the latest commit and inspect the diagrams on a small Android viewport.
- [ ] Review the visual answer keys independently before marking this batch fully validated.

**Status:** Code and regression-test updates committed to `issb/dual-track-redesign`. This batch is implemented but not yet fully verified; no production deployment or database change was made.

## 2026-12-29 — Matrix and spatial reasoning expansion

- [x] Added three original, answer-explained non-verbal items: a 3×3 shape matrix, a cube-net folding question and an embedded-figure comparison.
- [x] Added dedicated SVG renderers with accessible labels for all three new visual types.
- [x] Added regression coverage for the three renderer mappings and updated question-bank totals.
- [x] Full CI passed on commit `73fe8844`: 354 tests passed (200 script tests + 154 data/application tests), typecheck passed and production build passed.
- [x] Matching Vercel preview reached READY for commit `73fe8844` (preview only). [ ] Inspect the diagrams on a small Android viewport.
- [ ] Continue with additional dice-orientation and multi-rule matrix items after the current validation gate.

**Current authored MCQ bank target:** 442 total (71 verbal, 59 non-verbal, 107 general knowledge, 76 English, 80 mathematics, 36 science, 13 ICT). This is a source-code count, not a claim that every item has been browser-tested. CI passed and the preview build is READY; Android viewport inspection remains open. Preview deployment only; no production deployment, database migration or learner-data change is part of this batch.

## 2026-12-29 — Dice orientation and multi-rule matrix batch

- [x] Added an original two-view dice-orientation problem with a worked opposite-face explanation.
- [x] Added an original 3×3 dot matrix combining row and column progression rules.
- [x] Added accessible SVG diagrams for both question types using constrained visual keys.
- [x] Added answer-key and renderer regression checks; corrected an awkward legacy explanation in a cube-counting item.
- [x] GitHub Actions run #430 passed on commit `3fb496d3`: 354 tests passed (200 script tests + 154 data/application tests), typecheck passed and production build passed.
- [x] Matching Vercel preview reached READY for commit `3fb496d3` (preview only).
- [ ] Complete Android small-screen inspection of the visual practice runner.

**Current authored MCQ bank target:** 444 total (71 verbal, 61 non-verbal, 107 general knowledge, 76 English, 80 mathematics, 36 science, 13 ICT). Automated tests, typecheck, build and preview build passed. Android small-screen inspection remains open; no production release, database migration, main-branch merge or learner-data change is included.


## 2026-12-29 — Quantitative aptitude expansion

- [x] Added eight original applied problems covering probability, combined work rates, train-speed conversion, Pythagorean geometry, weighted averages, successive percentage changes, ratios and linear equations.
- [x] Included step-by-step worked explanations and foundation/intermediate/advanced labels.
- [x] Added dedicated regression checks for all eight answer keys and explanations.
- [x] Updated bank-total assertions to reflect 452 authored MCQs (71 verbal, 61 non-verbal, 107 general knowledge, 76 English, 88 mathematics, 36 science, 13 ICT).
- [x] GitHub Actions run #433 passed on commit cfb54ba5: 355 tests passed (200 script tests + 155 data/application tests), typecheck passed and production build passed.
- [x] Vercel preview for the quantitative code commit 6ef1a851 reached READY (the later test-only commit does not change runtime code).
- [ ] Continue the answer-key audit across older quantitative items and expand data interpretation.

**Status:** Source and test changes committed; automated validation passed and the runtime preview is READY. Android viewport inspection remains open. Preview-only work; no production deployment, database migration, main-branch merge or learner-data change.


## 2026-12-29 — Quantitative data interpretation set

- [x] Added five original questions using one clearly stated four-month library data set.
- [x] Covered totals, highest-value comparison, percentage increase, mean and ratio simplification.
- [x] Added independent answer-key checks and explanation-length/topic assertions.
- [x] Updated bank totals to 457 MCQs, including 93 mathematics questions.
- [x] GitHub Actions run #437 passed on commit 790b6ef1: 356 tests passed (200 script tests + 156 data/application tests), typecheck passed and production build passed.
- [x] Matching Vercel preview reached READY for commit 790b6ef1 (preview only).

**Status:** Source and test changes committed; automated validation passed and preview is READY. Android viewport inspection remains open. Preview only; no production deployment, database migration, main-branch merge or learner-data change.


## 2026-12-29 — Multi-dataset quantitative interpretation

- [x] Added five original data-interpretation questions using attendance, weekly sales and transport-survey tables described directly in each question.
- [x] Covered percentage comparison, lowest attendance, totals, percentage change and fractions from categorical data.
- [x] Added curated answer-key and explanation regression checks; updated the shared MCQ inventory expectation to 462 and Mathematics to 98.
- [ ] Run GitHub Actions tests, TypeScript typecheck and production build; correct any issues before marking this batch validated.
- [ ] Verify the matching Vercel preview build. Android small-screen and browser interaction checks remain separate open tasks.

**Status:** Source, tests and roadmap updated on the ISSB development branch. Automated validation and preview readiness are pending. No production deployment, database migration, main-branch merge or learner-data change.


## 2026-12-29 — Quantitative syllabus breadth and answer-key audit

- [x] Audited the existing mathematics topic labels and retained coverage for arithmetic, fractions, decimals, percentages, ratios, averages, statistics, algebra, geometry, mensuration, rates, probability, finance mathematics and data interpretation.
- [x] Added seven original questions for set operations, coordinate geometry, linear inequalities, direct proportion, statistical range, right-triangle trigonometry and a second independent data set.
- [x] Added curated answer-key regression checks and a topic-coverage guard so future additions do not silently remove core aptitude areas.
- [x] Updated inventory assertions to 469 total MCQs and 105 mathematics MCQs.
- [x] GitHub Actions run #449 passed on commit 93817a03: 200 script tests and 159 data/application tests passed; typecheck and production build passed.
- [x] Matching Vercel preview reached READY for commit 93817a03 (preview only).
- [ ] Inspect the updated practice content and diagrams on a small Android viewport; browser interaction review remains open.

**Status:** Quantitative coverage expansion is validated in CI and its preview is READY. The curriculum is an academy preparation framework, not a claim that this is an official examination question list. No production deployment, database migration, main-branch merge or learner-data change.


## Next architecture priority — modular curriculum content

- [ ] Split the monolithic question bank into subject-level modules while preserving existing exports and drill behaviour.
- [ ] Introduce stable content identifiers and a shared topic/curriculum registry before large-scale further expansion.
- [ ] Add coverage checks that compare required learning outcomes against available lessons, examples and practice—not question counts alone.
- [ ] Keep ISSB and CSS track mappings distinct while reusing shared foundational subjects and content where appropriate.


## 2026-12-29 — Modular mathematics content foundation

- [x] Extracted the mathematics question bank into `src/data/maths-bank.ts`.
- [x] Centralized the shared MCQ schema in `src/data/question-types.ts`.
- [x] Preserved the existing `MATHS` and `Mcq` public exports from `src/data/bank.ts` for backward compatibility.
- [x] GitHub Actions run #456 passed: 200 script tests and 159 data/application tests; typecheck and production build passed.
- [ ] Verify the matching Vercel preview for commit `bc31fe74` reaches READY.
- [ ] Extract the remaining subject banks in small, independently tested steps.
- [ ] Add stable question IDs and a curriculum registry before the next major content expansion.

**Status:** Mathematics content is now independently maintainable without changing existing consumers. Automated validation passed; matching preview is still building. No production deployment, database migration, main-branch merge or learner-data change.

## 2026-12-29 — Verbal and non-verbal subject modularization

- [x] Extracted the verbal reasoning bank into `src/data/verbal-bank.ts` and preserved its public export.
- [x] GitHub Actions runs #458 and #459 passed for the verbal extraction commits.
- [x] Both matching Vercel previews reached READY; preview only.
- [x] Extracted the non-verbal reasoning bank into `src/data/nonverbal-bank.ts` and preserved its public export.
- [ ] Validate the non-verbal extraction through CI and its matching Vercel preview.
- [ ] Continue subject extraction and implement stable question IDs plus the track-aware curriculum registry.

**Status:** Verbal extraction is validated. Non-verbal extraction awaits automated verification. No production deployment, database migration, main-branch merge or learner-data change.

## 2026-12-29 — Subject-bank modularization and question identity

- [x] Extracted all seven MCQ banks into dedicated modules: mathematics, verbal, non-verbal, general knowledge, English, science and ICT.
- [x] Preserved the established public exports from `src/data/bank.ts`; existing drill and topic-practice consumers remain compatible.
- [x] Added a shared deterministic question-ID helper. IDs are subject-scoped and remain stable across option, explanation and ordering edits; changing a question stem intentionally creates a new identity.
- [x] Added regression checks for ID presence and uniqueness across every MCQ bank.
- [x] Persisted question IDs and per-question outcomes (correct, incorrect or timed out) in the existing practice-attempt detail field; no database schema change was required.
- [x] Extended the curriculum registry with a node for every distinct practice topic, including its subject, route and question count.
- [x] Kept CSS practice mappings locked; only explicitly shared knowledge topics remain mapped to both tracks.
- [x] Added registry tests for unique IDs, route metadata, track separation and complete practice-topic coverage.
- [x] GitHub Actions runs #461–#477 passed for subject extraction, curriculum tests, stable IDs and attempt outcome persistence.
- [x] GitHub Actions run #481 passed on commit `4db5e923`: tests, TypeScript typecheck and production build.
- [x] Vercel preview for commit `d353c4b2` reached READY (preview only); later changes in this batch are test-only.
- [ ] Run CI for the final practice-topic coverage test and verify its matching preview.
- [ ] Complete real-device Android viewport and learner-flow testing; isolated browser testing remains constrained by Vercel deployment protection.

**Status:** Subject content is modular, question identity is deterministic, and practice outcomes can be linked to stable IDs. Automated validation passed through #481; final coverage-test validation is pending. No production deployment, database migration, main-branch merge or learner-data change.

## 2026-12-29 — Final curriculum coverage verification

- [x] Added an explicit regression check ensuring every topic in each of the seven MCQ banks has a corresponding ISSB practice node in the curriculum registry.
- [x] Confirmed practice topic nodes carry non-zero question counts and route metadata; CSS practice remains gated.
- [x] GitHub Actions run #482 passed on commit `38d95179`: complete test suite, TypeScript typecheck and production build.
- [x] Matching Vercel preview reached READY for commit `38d95179` (preview only).
- [ ] Real-device Android small-screen inspection and end-to-end learner-flow testing remain outstanding.

**Status:** Modular subject banks, deterministic question IDs, attempt outcome identifiers and practice-topic registry coverage are validated by CI. This does not complete the wider ISSB release checklist or certify every legacy factual answer. No production deployment, database migration, main-branch merge or learner-data change.

## 2026-12-29 — Progressive 45-day ISSB pathway

- [x] Extended the study planner with a distinct 45-day pathway covering baseline, foundations, applied practice, communication, source-aware current affairs, timed assessment and transition to ongoing mastery.
- [x] Added the 45-day option to the learner interface and server-side plan validation.
- [x] Preserved the existing database schema and its 1–30 `day_number` constraint: logical days 31–45 are retained in versioned task keys and mapped to storage slots 1–15. The API restores the logical day when listing check-ins.
- [x] Added tests for 45 unique days, progressive sequencing, unique task keys and backward-compatible day mapping.
- [x] GitHub Actions run #493 passed: tests, TypeScript typecheck and production build.
- [x] Matching Vercel preview reached READY for commit `c7de84b0` (preview only).
- [ ] Verify saved check-ins end-to-end against a safe non-production database and test the plan on a small Android viewport.

**Status:** The 45-day pathway is implemented and build-validated without applying a database migration. Database-backed check-in verification and real-device testing remain open. No production database, migration, production deployment, main-branch merge or learner data was changed.


## 2026-12-29 — Official-source ISSB curriculum coverage audit

- [x] Rechecked the official ISSB Selection System and Candidate Guidelines pages on 29 December 2026.
- [x] Recorded the official position that selection activities are flexible and may be adjusted; the academy must not present coaching formats, mock timings or question counts as guaranteed official procedure.
- [x] Recorded official emphasis on clear thinking, composure, teamwork, participation, honesty, academic readiness, Urdu/English communication, sincere motivation and general knowledge.
- [x] Added `docs/ISSB-CURRICULUM-COVERAGE-AUDIT.md` with an area-by-area implementation snapshot, explicit gaps, quality gates and ordered next priorities.
- [x] Distinguished content presence from content verification; registry coverage alone is not treated as syllabus completion.
- [ ] Independently audit every existing MCQ answer key and explanation.
- [ ] Expand missing Urdu communication, reasoning, academic and knowledge subtopics.
- [ ] Complete non-production 45-day persistence testing and real Android learner-flow testing.

**Status:** The official-source baseline and honest coverage matrix are documented. This is an audit baseline, not a claim that all ISSB topics are complete or that the platform is release-ready. No production database, migration, production deployment, main-branch merge or learner data was changed. CSS remains locked.


## 2026-12-29 — Urdu and bilingual communication expansion

- [x] Expanded the existing ISSB communication course with four original lessons: clear Urdu expression, Urdu reading comprehension, meaning-preserving Urdu/English communication and respectful Urdu discussion.
- [x] Kept the guidance focused on authentic expression, evidence, listening and respectful participation rather than memorised scripts.
- [x] Added regression tests for all four lessons, required learning points and Urdu-script content.
- [x] GitHub Actions run #499 passed: dependency installation, complete test suite, TypeScript typecheck and production build.
- [ ] Matching Vercel preview is still building; confirm READY before marking preview validation complete.
- [ ] Add independently reviewed Urdu passage exercises and practice items in a later content batch.

**Status:** Urdu communication lessons and regression coverage are committed and CI-validated on the ISSB working branch. The matching preview build remains in progress. This does not complete the wider curriculum audit or release gate. No production deployment, database migration, main-branch merge or learner-data change was made.


## 2026-12-29 — English and general-knowledge answer-key audit expansion

- [x] Reviewed the full English bank structure: 76 questions, including 11 passage-based comprehension questions.
- [x] Spot-checked grammar, vocabulary, punctuation, modifier, tense, reported-speech and comprehension keys.
- [x] Reviewed all 107 general-knowledge stems and answer selections for basic internal consistency; this is a manual review, not a substitute for external source verification of every factual claim.
- [x] Confirmed the KP population question labels its figure as a 2023 census result and explicitly warns that it is not a current estimate.
- [x] Added regression checks for 11 additional English grammar/comprehension items and 19 general-knowledge facts, plus the dated census-source guard.
- [x] GitHub Actions run 52541931506 passed: full test suite, TypeScript typecheck and production build. The run completed with 166 tests and zero failures.
- [x] Matching Vercel preview reached READY for code/test commit `8d474664a2685549a3d9d1baba9f20a90b3d2241`.
- [ ] Continue primary-source verification for all 107 general-knowledge claims and all remaining English answer keys.

**Status:** Expanded answer-key spot-checks and regression tests are committed and CI-validated on the ISSB working branch. The matching preview is READY. The source-by-source fact audit and wider ISSB release gates remain open. No production deployment, production database change, migration or main-branch merge was made.


**CI correction note:** The first audit-test run exposed a test-selector wording mismatch (the expected question begins “Choose the word…”, while the selector omitted “Choose”). The underlying bank item was present and the new general-knowledge checks passed. The selector was corrected; rerun verification is pending.


## 2026-12-29 — Preview 500 investigation, PGlite packaging fix and Urdu/GK expansion

- [x] Investigated the reported HTTP 500 using Vercel deployment/runtime diagnostics. Historical error groups showed PGlite's `pglite.data` missing from the deployed function; the `DATABASE_URL` message also belonged to an older deployment, not the newest source revision.
- [x] Added a Vite build plugin to copy PGlite `.data` and `.wasm` runtime assets beside Nitro's bundled `_libs` files in the Vercel function output.
- [x] Added `scripts/check-pglite-runtime-assets.mjs` and wired it into CI after the production build, so missing assets fail verification rather than appearing only at runtime.
- [x] GitHub Actions run #514 passed: full test suite, TypeScript typecheck, production build and the new PGlite asset-output check. Build log confirmed 3 PGlite runtime assets copied and verified.
- [x] Matching Vercel preview reached READY for commit `ed72b48a799eafaccc2204d99ef11b537174b34b`.
- [x] Added one original Urdu reading passage with four comprehension prompts and explained answers; regression tests cover its presence and inference question.
- [x] Added reference metadata to 20 foundational General Knowledge questions and added a test requiring all 107 GK items to carry a traceable HTTPS source reference.
- [ ] Independently open and verify each of the 20 newly attached references against its exact question; metadata presence alone is not proof of source support.
- [ ] Complete source-by-source audit of the remaining 87 GK items and the remaining English answer keys.
- [ ] Re-test the newest READY preview's live server response and database bootstrap. Vercel's previous runtime error groups refer to an older deployment; no fresh runtime error evidence has yet confirmed the new preview works end-to-end.
- [ ] Complete safe non-production database persistence checks, mobile viewport inspection and learner-flow testing.

**Status:** The PGlite asset packaging defect is addressed by a verified build-output copy step, and the latest branch preview is READY. CI validates the asset files exist in the actual Vercel function output. This is not yet proof of successful live database initialization or end-to-end learner use; user-side retest and remaining release gates are still required. No production deployment, production database change, migration application, main-branch merge or learner-data change was made. CSS remains locked.


## 2026-12-29 — Vercel Preview database guard correction

- [x] Rechecked fresh runtime logs for the latest READY preview. The current deployment, not only an older deployment, was failing with `DATABASE_URL is required in production`.
- [x] Traced the guard to `src/lib/auth/server.ts`: Vercel Preview also sets `NODE_ENV=production`, so the existing production-only check incorrectly blocked the documented PGLite Preview fallback.
- [x] Added an explicit deployment-mode guard: Vercel Preview may use isolated PGLite when no `DATABASE_URL` is configured; Vercel Production and non-Vercel production still require PostgreSQL.
- [x] Added four regression cases covering Vercel Preview, Vercel Production, non-Vercel production and configured PostgreSQL.
- [x] GitHub Actions run #525 passed: all 167 tests, TypeScript typecheck, production build and PGlite runtime-asset check.
- [ ] Confirm a new Vercel Preview for the corrected commit reaches READY and inspect fresh runtime logs for successful server/database bootstrap.
- [ ] Verify the Preview's main route and authentication endpoints, then recheck the learner flow. PGlite is ephemeral in serverless Preview and must not be treated as durable learner storage.
- [ ] Production database configuration, production deployment, migrations and main-branch merge remain unchanged and require separate approval.

**Status:** The Preview database guard is corrected and CI-validated. Live Vercel runtime verification is still pending; do not treat the prior 500 as resolved until the corrected Preview starts successfully. CSS remains locked.


### Deployment verification constraint

- [x] Confirmed GitHub Actions run #525 passed after the Preview guard correction (167 tests, typecheck, production build and PGlite asset check).
- [ ] A new Preview deployment could not be created: Vercel returned HTTP 402 `payment_required`, stating the free-plan API deployment quota (more than 100 deployments) is exhausted and resets in 24 hours.
- [ ] Do not retry deployment creation until the quota resets or the account owner resolves the Vercel plan/quota requirement.
- [ ] The previous READY Preview still contains the old auth guard and remains broken; it must not be presented as the corrected build.


## 2026-12-29 — Foundational GK source mapping

- [x] Replaced the inaccessible/less suitable capital-list reference with the official Türkiye Ministry of Interior countries-and-capitals list for the seven world-capital questions using that source.
- [x] Replaced the Brazil capital reference with the Government of Brazil's Brasília profile.
- [x] Corrected the PBS KP census report URL for Peshawar and Tirich Mir.
- [x] Corrected the Constitution source label attached to the Article 50 Parliament question.
- [x] Added claim-source regression checks for the corrected mappings and HTTPS source presence in the first 20 GK items.
- [x] Added the detailed audit note in `docs/ISSB-CURRICULUM-COVERAGE-AUDIT.md`.
- [ ] Continue exact claim-to-source verification for the remaining 87 GK items; source presence is not equivalent to factual validation.
- [x] CI #530 exposed a test expectation mismatch for the Article 50 source label; the source was strengthened to the National Assembly of Pakistan's Parliament composition page and the regression assertion was corrected.
- [ ] New Vercel Preview deployment remains blocked by the daily deployment API quota; no live Preview or production deployment is claimed.


### GK source audit CI result

- [x] GitHub Actions run #534 passed on commit `6ec5cce48a0b420c825a6a9cc722f9cb26f6b2d3`.
- [x] 200 application tests passed and 172 data-bank tests passed; zero failures.
- [x] TypeScript typecheck passed.
- [x] Production build passed.
- [x] PGlite runtime asset check passed.
- [ ] Live Preview verification remains blocked until Vercel's deployment API quota resets; no deployment or production change was made.


## 2026-12-29 — Constitutional and Pakistan Movement GK source refresh

- [x] Updated constitutional question references to the current consolidated Pakistan Code text, including the Twenty-seventh Amendment 2025; removed stale "2024 edition" labels.
- [x] Rechecked Article 90, 91, 129, 140A, 153, 154, 160 and 175 against the consolidated official text. Article 175(2) wording remains valid; the current Article 175 also reflects the Federal Constitutional Court structure.
- [x] Improved Pakistan Movement references: Aligarh Movement uses the Pakistan Embassy historical overview; Simla Deputation, Muslim League founding, 1909 separate electorates, Lucknow Pact and Ali Brothers now cite the Pakistan High Commission in New Delhi historical overview.
- [x] Added regression tests for these source mappings and the answer keys.
- [x] GitHub Actions run #543 passed on commit `aa324bfca8b9be274b2ec0e3e194a6166cf0737b`: tests, typecheck, production build and PGlite runtime asset check all passed.
- [ ] Continue item-by-item source verification for the remaining GK questions, including later Pakistan Movement chronology and international affairs.
- [ ] Live Preview remains unverified because Vercel's daily deployment API quota blocker has not yet been cleared. No production deployment or database change was made.

## 2026-12-29 — Pakistan Movement chronology source regression coverage

- [x] Added focused regression checks for 13 historical chronology items spanning the Nehru Report, Round Table Conferences, Muslim League reorganisation, 1945–46 elections, Interim Government, Indian Independence Act, first Constituent Assembly and Objectives Resolution.
- [x] Each check asserts both the selected answer and an appropriate source domain, reducing the risk of unrelated references being attached to factual questions.
- [x] Documented the scope and limitations in `docs/ISSB-CURRICULUM-COVERAGE-AUDIT.md`.
- [ ] Await CI #561 for the latest answer-key/source regression checks; do not mark these checks CI-verified until the workflow passes.
- [ ] Continue source-to-claim review for the remaining GK items. The focused chronology checks do not complete the full 107-item GK audit.
- [ ] Vercel Preview and Android end-to-end verification remain blocked/outstanding. No production deployment, migration or production database change was made.

### 2026-12-29 — spaced-revision quality gate

- Expanded deterministic regression coverage for the existing spaced-revision engine: Again/Hard/Good/Easy interval rules, interval cap, due-item ordering, non-mutating sorting, invalid clock handling, case-insensitive topic de-duplication, and the 200-item bound.
- The existing learner-facing revision component already imports saved mistakes and repeated weak topics into the queue, reveals saved corrections, and stores schedules in per-user browser-local storage. This is local-device functionality, not cross-device account synchronisation.
- CI for the new tests is running; do not mark this batch complete until the run reports success.
- No production deployment, migration, database write, or learner-data change was made.

### 2026-12-29 — preview build and revision queue correction

- Vercel Preview deployment for commit `64e6827f654d6538d4c1f5e816b22e73f070c463` completed with `READY`: https://issb-master-academy-i5v4uxnr5-azazalishah168-5300.vercel.app
- Build output confirms the three PGlite runtime assets were copied into the serverless function. This verifies packaging/build success only; it does not prove live database initialization or end-to-end account persistence.
- Preview runtime logs were empty because no request had reached the deployment during the inspected window. The project has Preview SSO protection enabled; it was not disabled.
- Spaced Revision manual topic entry now uses the same tested case-insensitive de-duplication helper as automatic topic imports, preventing duplicate manual entries.
- CI #563 and #564 passed. The revision-entry correction is a newer commit and requires its own CI run before it is treated as verified.
- No production deployment, database migration, production data write, or secret change was made.

### 2026-12-29 — source mapping and revision queue checks

- Added a regression suite that checks the source URLs attached to key constitutional, economic, UN, international-organisation, Pakistan-China and maritime-geography questions against their expected primary-source domains.
- Reviewed the cited EIA reference: it explicitly supports the Strait of Malacca's Indian–Pacific Ocean link, Hormuz's Persian Gulf–Gulf of Oman connection, and the Bab el-Mandeb and Suez Canal connections. Static geography is separated from volatile trade-volume statistics.
- The new source tests verify the bank's source mapping; they do not independently validate every sentence on every linked page. The complete 107-question, claim-by-claim source audit remains open.
- Manual revision-topic entry now shares the tested de-duplication helper used by automatic topic imports.
- Preview build `64e6827` is READY; Preview SSO remains enabled. The next preview must be built from the latest tested commit before its link can represent these subsequent source and UI corrections.

## 2026-12-29 — Current-affairs activation safety correction

- [x] Changed migration 0004's first-install feature-control row to default **disabled**, with an explicit owner-activation message.
- [x] Added an isolated PGlite regression test proving a fresh database does not enable the current-affairs archive automatically.
- [x] Preserved conflict-ignore behaviour so a previously configured owner lock is not overwritten.
- [ ] CI verification for this change — pending.
- [ ] Database 0004 rehearsal against the full disposable PostgreSQL schema and migration history — pending.
- [ ] Production database backup, migration approval and owner activation — not performed; production remains unchanged.

**Safety rationale:** The UI says archive activation waits for reviewed database setup. The migration must match that promise and must not enable the feature on a fresh database before owner review.

## 2026-12-29 — Current Affairs feed-link hardening and activation docs

- [x] Restrict imported article links to exact reviewed publisher hostnames, allowing only the optional `www` normalization.
- [x] Reject credential-bearing URLs, non-standard ports and unreviewed publisher subdomains.
- [x] Add regression cases for hostile subdomain, embedded credentials and non-standard port links.
- [x] Align migration audit and setup documentation with the disabled fresh-install feature flag.
- [x] Put owner feature activation before enabling the production cron switch in the documented release sequence.
- [x] CI run #577 passed tests, TypeScript typecheck, production build and PGlite runtime-asset validation for the feed-link hardening commit.
- [ ] Final documentation-only CI run after the last wording/order edits — pending.
- [ ] Disposable PostgreSQL rehearsal, database-backed sync/lease tests, production backup/restore and live runtime/browser checks — pending.

## 2026-12-30 — Learner server-function authentication regression gate

- [x] Audited the Better Auth request path: server functions obtain their user ID from a verified Better Auth session through `authMiddleware`; client-supplied user IDs are not accepted as the identity authority.\n- [x] Closed a production session-stability gap: the server previously fell back to a process-local random signing secret even in production if `BETTER_AUTH_SECRET` was missing. Production now fails fast unless a stable server-only secret is configured; isolated Vercel Preview and development retain their existing fallback.\n- [x] Added environment regression cases for production, Preview, development, blank secrets and configured secrets.
- [x] Reviewed representative learner-data handlers for attempts, activity logs, PIQ, study plans/check-ins, course enrolments/progress and feedback. Their database reads and writes are scoped to the verified `context.userId`.
- [x] Reviewed privileged admin/owner handlers: they require the verified session plus server-side allowlisting before privileged reads or mutations.
- [x] Added `scripts/server-function-auth.test.mjs`: every exported private server function in `src/lib/issb/api.ts` must declare `authMiddleware`; a second check requires learner-owned handlers for attempts, activity, PIQ, plans, courses, course progress and feedback to bind `context.userId`. The only explicit public exception is the username-availability boolean, and its query is constrained to that one field.
- [ ] CI verification of the new regression tests is pending. Initial run #581 exposed an over-broad test assertion (it matched a neighbouring TypeScript type declaration, not a sensitive query); the assertion was narrowed and the test now also checks verified-user scoping for learner-data handlers. The corrected revision still needs a fresh passing CI run.
- [ ] Extend the same audit/test coverage to any server functions added outside `src/lib/issb/api.ts`, then add database-backed cross-account isolation tests on a disposable database.
- [ ] Production authentication, session revocation, PostgreSQL persistence, deployment runtime and Android learner-flow tests remain unverified in this session. No production database, account, secret, deployment or learner record was changed.

**Status:** Source-level authentication and user-scope review completed for the main ISSB server-function module; the new automated guard is committed but must pass CI before it is marked verified. This is not a full penetration test or proof of production isolation.

## 2026-12-30 — Authentication hardening and responsive navigation follow-up

- [x] Corrected the username-availability regression assertion after CI #581 showed it was matching a neighbouring type declaration rather than the query itself.
- [x] Confirmed the corrected source-level authentication checks cover 30 exported ISSB server functions: all private functions require `authMiddleware`; learner-data handlers bind `context.userId`.
- [x] Added a production guard requiring a stable `BETTER_AUTH_SECRET`; isolated Preview and development retain their intended fallback. Production environment-variable inventory confirms a `BETTER_AUTH_SECRET` entry exists, but its value was not retrieved or exposed.
- [x] GitHub Actions CI #593 passed on commit `fdb1b9c1189cd1398b616975c94c97d36d168b1a`: `npm test`, `npm run typecheck`, `npm run build`, and `npm run check:pglite-assets` all passed.
- [x] Frontend shell follow-up: mobile navigation now closes automatically after route changes; its toggle exposes the current expanded state and controlled navigation region to assistive technology. Active desktop and bottom-navigation links now also expose `aria-current="page"`.
- [ ] CI for the mobile-navigation and active-link accessibility commits is pending.
- [ ] Full browser and Android viewport checks remain pending. The current preview deployment is SSO protected, so an unauthenticated isolated browser cannot verify learner screens.
- [ ] Production promotion remains separate from preview deployment. Current Affairs migration 0004, production DB rehearsal/backup, live learner-flow checks and feature-flag owner activation remain release gates.

**Frontend status:** The existing app already has a dark responsive academy shell, desktop sidebar, mobile bottom navigation, home dashboard, practice catalogue, course/knowledge/plan/progress/account screens. This follow-up fixes mobile menu behaviour and accessibility; a broader page-by-page visual QA and polish pass is still open.


## 2026-12-30 — Dashboard resilience follow-up

- [x] Confirmed the active branch head and the latest navigation-accessibility CI run. CI #597 passed all steps: dependency install, tests, TypeScript typecheck, production build and PGlite runtime-asset verification.
- [x] Confirmed the latest Vercel Preview for commit `fabb91b900ee7d58cd943083eff271c28146a1b5` reached READY. Preview SSO remains enabled; authenticated browser and Android checks are still outstanding.
- [x] Improved the dashboard's account-summary loading failure state. A failed attempts/courses/study-plan request now produces a clear, non-destructive error message and a retry action instead of silently showing empty/zero metrics.
- [ ] Run CI for dashboard resilience commit `928748895251984b85b4fa61892459515746a3b5`; do not mark the change verified until all CI steps pass.
- [ ] Continue dashboard and route-by-route responsive QA, including authenticated, signed-out, loading, empty and failure states.
- [ ] Production migration 0004 rehearsal, backup/restore, owner feature activation, live database/authentication flow and Android viewport checks remain release gates. No production deployment or database mutation was performed.


## 2026-12-30 — Study-plan loading resilience

- [x] Dashboard resilience commit `928748895251984b85b4fa61892459515746a3b5`: CI #598 passed (tests, typecheck, production build and PGlite asset check).
- [x] Preview for dashboard commit reached Vercel READY: `dpl_D2Kn3HRzNDLZ5rEqTLJpNMADHnqA`. Runtime log query returned no records in the checked 30-minute window; this is not proof of a successful authenticated learner session.
- [x] Study-plan page now shows an explicit loading state, guards async completion after unmount, and offers reload when initial plan/check-in loading fails instead of silently presenting an empty plan.
- [ ] Run CI and inspect preview for study-plan resilience commit `6e0ca1745f024a423cef15c8ea58f6faa5753950`.
- [ ] Verify save/restart and per-task check-in error recovery through an authenticated browser session; protected preview prevents independent visual QA until an authorized session is available.
- [ ] Production migration 0004 rehearsal, backup/restore, owner feature activation, live DB/auth flow and Android viewport QA remain release gates. No production deployment or database mutation was performed.


## 2026-12-30 — Visual non-verbal reasoning course expansion

- [x] Reviewed the 11+ Non-verbal Reasoning Lite learning flow as a product reference: topic-by-topic learning, visual examples, explanations, focused retries and mixed mock practice. Its proprietary questions, screenshots and artwork are not reused.
- [x] Expanded the existing ISSB Reasoning Lab course with original lessons for visual scanning, shape sequences, figure matrices, rotation, reflection, mirror images, paper folding, odd-figure classification and spatial/cube reasoning.
- [x] Added original responsive SVG walkthroughs directly inside course lessons, followed by a direct link to the matching non-verbal practice set. This turns the course into a learn → inspect example → practise → review loop instead of theory-only notes.
- [x] Added a regression test requiring the key non-verbal lesson coverage and visual examples.
- [ ] CI, preview deployment and authenticated mobile/browser QA are pending; do not mark the new learner flow as verified until those checks pass.
- [ ] Next: add guided worked-example steps and a dedicated topic mastery/retry view using the existing question IDs and saved attempt data, then expand the original non-verbal question pool with independently checked visual assets and answer explanations.
- [ ] Production release gates remain unchanged: migration 0004 rehearsal, backup/restore, owner activation, production learner-flow checks and Android viewport QA. No production database or learner data was changed.
