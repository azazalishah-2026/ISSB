# Feature Completion Matrix

**Baseline:** 2026-12-30, branch `issb/dual-track-redesign`.  
Status labels describe implementation presence, not release certification.

| Area | Current status | Evidence / gap |
|---|---|---|
| React/TanStack app shell | Implemented | Responsive shell, routes and navigation exist; full visual QA remains open. |
| ISSB knowledge centre | Partial | Original lessons/topics and official source registry; coverage and per-claim audit incomplete. |
| Verbal/non-verbal practice | Partial | Subject banks, IDs, explanations, difficulty and timed drills; advanced illustrated bank and mastery UI incomplete. |
| English/mathematics/GK/science/ICT | Partial | English gained 25, Maths 25, Verbal 15, Science 15 and ICT 15 original MCQs (MCQ total 564: English 101, Maths 130, Verbal 86, Science 51, ICT 28); full curriculum and claim-by-claim factual audit incomplete. |
| Psychology preparation | Partial | WAT/TAT/SRT/SCT prompts and authentic reflection guidance; complete practice history/evaluation incomplete. |
| Interview/communication | Partial | Interview guide, group discussion and lecturette material; interactive mock interview and voice not implemented. |
| Study plan/revision | Partial | 7/14/30/45-day pathways, check-ins, spaced revision and mistake notebook; full mastery recommendations incomplete. |
| Biodata/PIQ | Partial | Private local worksheet and server-saved PIQ notes; account-switch isolation, load-failure overwrite protection, scoped PIQ clear and versioned learner JSON export implemented. Account-wide deletion remains gated by FK/auth retention review; not an official form. |
| Courses/enrolments | Partial | Course catalogue, lessons, self-enrolment and lesson progress; full admin CMS and access expiry not implemented. |
| Student analytics | Partial | Attempts, topic performance, bounded missed-question retry, progress and revision summaries; account-switch isolation across Progress, Courses, Study Plan, Feedback and Account; learner JSON export added. Richer learning analytics and authenticated browser QA remain incomplete. |
| Admin | Partial | Owner/admin allowlists, accounts, courses, section flags, feedback and audit log; full Super Admin/CMS/settings incomplete. |
| Current Affairs | Partial / locked | Source-linked archive and feed pipeline; migration 0004 not production-applied, feature disabled pending owner activation. |
| Authentication | Partial | Better Auth email/password and verified middleware; username availability is authenticated and duplicate-save races map through the database unique index; phone registration, account recovery UX and logout-all-devices incomplete. |
| Database request isolation | Partial / first wave migrated | 20 centralized learner handlers use identity-bound PostgreSQL/PGlite transactions and PGlite reset/concurrency tests; provider-backed PostgreSQL isolation, auth/admin role separation and RLS policies remain incomplete. |
| Offline learning | Partial | PWA and deterministic local retrieval; not generative AI and not all resources offline. |
| CSS | Locked / research baseline | Separate track metadata and FPSC source map; no released CSS learner workspace or complete courses. |
| PMS/Police/FIA/ASF/FPSC/PPSC/KPPSC | Not started | No complete examination-specific catalogue or learner flows. |
| Media Hub and PDF centre | Not started | No complete CMS, private PDF reader, page progress or offline document cache. |
| Alerts and application tracker | Not started | No verified deadline data model, notifications or full application journey. |
| AI tutor/RAG/mock interview | Partial | Optional xAI writing coach with three reviews/day; no general RAG tutor or interview simulation. |
| Full release QA | Not complete | CI is green; authenticated browser, Android, provider-backed DB and production verification remain open. |

## Provisional completion estimate
- **ISSB functional implementation: approximately 33% of the full requested Academy scope.**
- **CSS: approximately 5% (architecture and official-source research only; learner track locked).**
- These are planning estimates, not test pass rates or official readiness scores. Many existing modules are partial and cannot be counted as complete. Recalculate when each row has explicit acceptance tests and verified user journeys.
