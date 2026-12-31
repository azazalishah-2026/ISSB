# CSS Track Roadmap — Pakistan Aspirants Academy

**Status:** Planning baseline only; learner-facing CSS track remains locked until the ISSB release gate passes.  
**Last source review:** 2026-12-30  
**Primary authority:** Federal Public Service Commission (FPSC).

## 1. Official structure baseline

The FPSC CSS syllabus page currently links the revised scheme titled **CSS Competitive Examination — CE-2016 and onwards**. The main written examination is 1,200 marks:
- Compulsory subjects: 600 marks across six papers.
- Optional subjects: 600 marks selected under the official group restrictions.
- Each paper's detailed outline must be stored against its official syllabus version, not inferred from a subject title.

Compulsory subject registry:
1. English Essay — 100
2. English (Precis and Composition) — 100
3. General Science & Ability — 100
4. Current Affairs — 100
5. Pakistan Affairs — 100
6. Islamic Studies OR Comparative Study of Major Religions (for non-Muslim candidates) — 100

Optional subjects must be selected using the official group and marks constraints in the FPSC scheme. Do not implement a free-form subject picker that permits invalid combinations.

## 2. Versioning and official-source governance

- Keep a versioned exam record such as `CE-2027`, separate from the underlying syllabus revision.
- Store official advertisement, rules, syllabus, MPT notice, date sheet and corrigenda as separate dated source records.
- Eligibility, application deadlines, fee, age cut-off, exam city, paper schedule and admission-card dates are volatile fields. Never hard-code them into lesson content.
- Each volatile record must include `publishedAt`, `effectiveFrom`, `effectiveTo` where known, `sourceUrl`, `sourceTitle`, `verifiedAt` and a review status.
- If official sources conflict or a notice is superseded, display the newest applicable official notice and retain the older record as superseded.
- Past papers should link to FPSC-hosted originals where available. Do not reproduce commercial books, coaching notes or copyrighted question banks.

## 3. Planned learner modules (after ISSB gate)

### Compulsory preparation
- English Essay: topic research workspace, thesis/outline builder, argument map, timed writing and rubric-based feedback.
- Precis & Composition: précis practice, comprehension, grammar, sentence correction, vocabulary in context and translation where the syllabus requires it.
- General Science & Ability: topic lessons, quantitative reasoning, diagrams, concept checks and mixed practice.
- Current Affairs: dated Pakistan/world issue briefs, background context, stakeholder map, evidence, competing viewpoints and answer-writing prompts.
- Pakistan Affairs: chronological timeline, constitutional/political development, geography, economy, foreign relations and analytical questions.
- Islamic Studies / Comparative Study: distinct syllabus paths and respectful, academically sourced learning material.

### Optional subjects
- Group-aware subject selection validator.
- Syllabus topic checklist per paper and year.
- Topic notes, source library, MCQ/short-answer/long-answer practice where appropriate.
- Past-paper mapping by topic and year.
- Progress tracking independent from ISSB.

### Writing and examination tools
- Timed paper simulator with paper-specific duration and marks.
- Essay/long-answer rubric: relevance, thesis, structure, evidence, analysis, clarity and language.
- Precis checker focused on meaning retention, concision and grammar; avoid claiming examiner-equivalent scoring.
- Answer planner and self-review checklist.
- Personal mistake notebook, revision schedule and progress analytics.
- Download/offline support only for content with suitable rights and explicit availability metadata.

## 4. Data model direction

Proposed logical entities (not yet implemented):
- `exam_tracks`: ISSB/CSS identity and lifecycle.
- `exam_cycles`: CE year and applicable rules/notice bundle.
- `syllabus_versions`: authority, title, publication date and source URL.
- `subjects`, `subject_groups`, `subject_group_constraints`.
- `syllabus_topics`: versioned hierarchical topic outline.
- `past_papers`: year, subject, paper, source URL and availability.
- `writing_submissions`: private learner-owned drafts and review metadata.
- `practice_attempts`: separate from ISSB attempts while reusing shared account identity.
- `official_notices`: date-sensitive notices with supersession links.

Any database changes must be additive, reviewed and covered by cross-track isolation tests. Do not add CSS tables or production migrations during the current ISSB P0 migration gate.

## 5. Implementation sequence

1. Complete ISSB migration/security release gate and authenticated/mobile QA.
2. Build a shared exam-track shell without mixing ISSB and CSS progress.
3. Import and validate the official compulsory syllabus structure.
4. Implement optional-group constraints and invalid-combination tests.
5. Add English writing and GSA foundations.
6. Add Pakistan Affairs and Current Affairs with dated official/source-backed records.
7. Add remaining compulsory subject content.
8. Add optional subjects in measured batches with syllabus and past-paper mapping.
9. Add timed papers, writing workspace, analytics and offline rights checks.
10. Verify each CE cycle against the latest FPSC rules and notices before publishing.

## 6. Official references

- FPSC CSS syllabi index: https://www.fpsc.gov.pk/Syllabuses?section=CSS+Syllabi
- Revised CSS scheme and syllabus PDF: https://www.fpsc.gov.pk/assets/media/2024-10-22-01-45-26-Syllabus_for_CE-2016_and_onwards.pdf
- FPSC CSS previous question papers: https://fpsc.gov.pk/Schedule?section=Previous+Question+Papers%2FCSS
- CSS CE-2027 advertisement/notice: https://fpsc.gov.pk/uploads/content/1794127244067_CSS_2027_Advertisement.pdf

**Current completion estimate:** approximately 5% of the full CSS track scope (architecture and roadmap only). This is not a test-pass score or release-readiness measure.
