# ISSB Curriculum Coverage Audit — 29 December 2026

**Purpose:** Convert the broad ISSB content blueprint into an evidence-led coverage register. This is an internal product audit, not an official ISSB syllabus or a prediction of confidential assessment content.

## 1. Official-source baseline checked

The following official ISSB pages were reviewed on 29 December 2026:

| Source | Verified guidance relevant to the academy |
|---|---|
| [ISSB Selection System](https://www.issb.gov.pk/selection-system) | ISSB describes a flexible selection process using individual and group assessment methods. Activities may be adjusted to service requirements. Do not publish a guaranteed fixed sequence or universal timetable. |
| [ISSB Candidate Guidelines](https://issb.gov.pk/guidelines) | Highlights clear thinking, calmness, teamwork, participation, honesty, academic ability, self-confidence, leadership, communication in Urdu and English, sincere motivation and general knowledge. It explicitly warns against false projection, unfair means and rigid private coaching. |
| [Official Joining Instructions PDF](https://www.issb.gov.pk/documents/Joining-Instructions.pdf) | Provides candidate reporting, document and conduct guidance. The PDF contains dated/entry-dependent instructions; learners must follow their current call letter and current official instructions rather than treating this copy as universally current. |
| [ISSB official home](https://www.issb.gov.pk/) | Primary starting point for official notices and selection information. |

**Interpretation rule:** The academy teaches broad academic foundations, reasoning, communication, self-reflection and informed candidate literacy. It must not claim that its question formats, mock timing, activity sequence, rubrics or question counts are official ISSB content. The official board says its activity design is flexible.

## 2. Current repository coverage snapshot

The branch currently contains:
- Seven modular MCQ banks: verbal, non-verbal, general knowledge, English, mathematics, science and ICT.
- Stable subject-scoped question IDs and per-question attempt outcomes.
- A curriculum registry that maps all distinct topics in those seven banks to ISSB practice nodes.
- Course lessons, study-library chapters, Knowledge Atlas topics, Pakistan-history notes, communication/interview guides and a 45-day study pathway.
- A source-aware Current Affairs Centre whose archive synchronisation remains gated pending safe database review.

This confirms that the learning areas exist in the product. It does **not** mean every subtopic in the content blueprint is fully taught, independently fact-checked or complete.

## 3. Coverage matrix

Status meanings:
- **Present — partial:** a relevant module or practice content exists, but depth, breadth or independent review remains.
- **Present — review required:** a learner-facing foundation exists; content needs answer-key/source audit.
- **Gap / expansion required:** the blueprint names more coverage than the current learner content demonstrates.
- **Operational gate:** content exists but current official instructions or safe integration testing are still required.

| Curriculum area | Existing implementation evidence | Audit status | Next work required |
|---|---|---|---|
| ISSB process and candidate literacy | `issb-foundations` course; `overview`, `selection-areas` and `service-awareness` library chapters | Present — review required | Recheck every statement against current official pages; label entry-specific and time-sensitive instructions; link directly to official sources. |
| Verbal reasoning | Verbal bank, reasoning course/library chapter, stable IDs and mistake outcomes | Present — partial | Expand and separately tag series, analogies, classification, coding, vocabulary, verbal logic, ordering, directions, inference and timed review. |
| Non-verbal and spatial reasoning | Original visual MCQs and accessible SVG renderers | Present — partial | Add broader original matrices, figure analogies/classification, embedded figures, paper-folding concepts, cube nets, spatial views and multi-rule sets; verify mobile legibility and alt descriptions. |
| Quantitative aptitude | Mathematics bank, worked foundational notes and data-interpretation questions | Present — partial | Expand arithmetic fluency, fractions/decimals, HCF/LCM, percentage applications, algebra, geometry, mensuration, probability, statistics and multi-step interpretation. |
| English language | English bank, comprehension passages and English study chapter | Present — review required | Audit every key; expand grammar subskills, vocabulary in context, cloze, sentence correction, paragraph completion, inference, tone and evidence-based comprehension. |
| Urdu communication and expression | Official guidance identifies Urdu and English communication | Gap / expansion required | Add original Urdu comprehension, clear-expression and discussion exercises with appropriate language review. |
| Everyday science and ICT | Dedicated science and ICT banks; science/technology library chapter | Present — partial | Deepen physics, chemistry, biology, environment, measurement, computing fundamentals, networks and digital/media literacy with authoritative references. |
| WAT, TAT, SCT, SRT and self-reflection | Original prompts and reflective guidance in the question bank and library | Present — review required | Improve prompt variety and reflection guidance; never provide model personality scripts, fabricated examples or personality predictions. |
| Group communication and leadership | Communication guide, discussion topics, group-planning and leadership chapters | Present — partial | Add more structured listening, turn-taking, evidence, respectful disagreement, summarising, planning and feedback exercises; use a learning rubric only. |
| Interview and personal profile awareness | Interview prompt bank and interview/PIQ chapters | Present — partial | Expand follow-up practice, service awareness and Urdu/English expression; keep personal details private and answers authentic. |
| Pakistan knowledge | Knowledge Atlas, Pakistan history, civics, economy and regional geography topics | Present — partial | Expand provincial/regional geography, constitutional institutions, governance, economy, society and sourced historical context; independently check all answer keys. |
| World knowledge | Countries/capitals, geography, waterways, organisations, world history, science and other atlas topics | Present — partial | Broaden country/territory coverage, capitals with special status, currencies, regional bodies, maps and cross-topic context; date volatile facts. |
| Current affairs and source literacy | Current Affairs Centre, source-aware item structure and reference links | Operational gate | Audit source quality and event/publication dates; add freshness labels and archive tests; keep automated archive sync disabled until non-production rehearsal and explicit production approval. |
| Candidate reporting and document readiness | Joining-instruction reference material and candidate checklist foundations | Operational gate | Do not hard-code old PDF requirements as current. Build a checklist from the learner's own current call letter and link to the official source. |
| Study planning and adaptive revision | 7/14/30/45-day plans, stable question IDs and recorded outcomes | Present — partial | Test saved 45-day check-ins on a disposable database; complete due-revision scheduling and weak-topic recommendations. |
| Mobile accessibility and complete learner flow | Responsive application components and preview builds | Operational gate | Real Android device and small-screen testing, keyboard/accessibility review and end-to-end learner-flow testing remain outstanding. |

## 4. Required content quality gates

A topic is not considered complete merely because it appears in the curriculum registry. Before marking a topic reviewed, require:

1. A clear learning objective and prerequisite level.
2. An original explanation with at least one worked example where applicable.
3. Practice questions at appropriate difficulty levels.
4. An independently checked answer key and explanation for every question.
5. A revision prompt or retrieval-practice link.
6. Source metadata for factual claims: publisher, URL, checked date and volatility/freshness note.
7. A learner-facing route and a verified working action.
8. Mobile-readable presentation and accessible text alternatives for diagrams.
9. A clear distinction between official guidance, general academic practice and academy-authored mock material.

## 5. Priority order

1. Independently audit existing MCQ answer keys and explanations, beginning with factual and quantitative items.
2. Complete a detailed subtopic matrix for verbal, non-verbal, mathematics, English, science and ICT.
3. Expand Urdu communication and authentic self-reflection resources.
4. Improve Pakistan/world knowledge source traceability and volatile-fact freshness.
5. Test saved 45-day progress and revision outcomes against a disposable non-production database.
6. Complete real-device Android, accessibility and end-to-end learner-flow testing.
7. Review the Current Affairs migration and archive-sync security separately; no production migration or sync activation without explicit approval.

## 6. Release integrity

- This audit does not certify the academy as an official ISSB syllabus.
- A practice-bank count is not proof of syllabus completeness.
- A passing CI run or READY preview is not proof of real-device usability.
- No production database, learner data, migration, deployment or main-branch merge is authorised by this audit.
- CSS remains locked until the separate ISSB release gate is met.


## 6. General Knowledge source audit — 29 December 2026

### Foundational set (first 20 questions)

The first 20 GK items were reviewed for whether the attached reference is relevant to the claim, not merely whether a URL exists. Corrections made:

- World-capital items now point to the Türkiye Ministry of Interior's official country-and-capital list rather than the previously used MFA PDF that could not be independently opened during this audit.
- Brazil's capital item now points to the Government of Brazil's Brasília profile.
- Khyber Pakhtunkhwa capital and Tirich Mir items now use the verified PBS Provincial Census Report 2023 file path ending in `Provincial-Census-Report-2023-KP.pdf`.
- The Article 50 Parliament item now has a neutral Constitution-wide source label; the previous label incorrectly said Article 9 even though the question asks about Article 50.
- Remaining foundational references were checked against the claim category: NOAA for ocean facts, FAO for Pakistan's coastline, Suez Canal Authority for the canal, Pakistan MOFA for Islamabad, Government of Pakistan for provincial geography, UN for the Charter, WHO for its mandate, World Bank for GDP terminology and U.S. EIA for wind energy.

**Regression protection:** `src/data/bank.test.ts` now checks the corrected government/primary-source mappings and confirms the first 20 GK items retain HTTPS references. These checks protect the mapping and source presence; they do not replace future periodic link availability and content rechecks.

### Remaining audit

- The other 87 GK items still require item-by-item source-to-claim verification, including historical dates, constitutional wording, economics, international organisations and geography.
- A dated source must be identified as historical/edition-specific where the underlying fact can change.
- A URL that merely loads, or a source bibliography that exists, is not sufficient evidence that it supports the exact answer.


### Constitutional GK items — current-text refresh

A further review found that the prior Constitution references were labelled as a 2024 edition, which is not suitable for a 2026 learner-facing reference after the Constitution (Twenty-seventh Amendment) Act, 2025.

- Updated the Article 50 item and the constitutional GK items to the current consolidated Pakistan Code PDF, whose contents include the Twenty-seventh Amendment 2025.
- Rechecked the wording relevant to Articles 90, 91, 129, 140A, 153, 154, 160 and 175 against the consolidated text. In particular, Article 175(2) still states that court jurisdiction must be conferred by the Constitution or by/under law, while Article 175 now also reflects the Federal Constitutional Court structure introduced by the 2025 amendment.
- The Article 50 source label no longer points to Article 9 or to an outdated edition.
- Regression checks now require the consolidated Pakistan Code source for the sampled constitutional items and the current-amendment label.

This source refresh improves legal currency but is not legal advice. Constitutional facts must be rechecked when future amendments are enacted.


### Pakistan Movement history items — focused source mapping

- The Aligarh Movement question retains the Pakistan Embassy's historical overview, which explicitly describes Sir Syed Ahmad Khan's educational reform and the movement associated with his work.
- The Simla Deputation, Muslim League founding, 1909 separate-electorate reform, Lucknow Pact and Ali Brothers items now cite the Pakistan High Commission in New Delhi's historical overview, which covers those topics directly.
- Regression checks confirm these five question stems retain the focused High Commission source.
- This review validates the source-to-topic mapping for these questions; it does not yet constitute a full independent audit of every detail in the remaining Pakistan Movement timeline.


### Constitutional source alignment — Article 40

A further source-to-claim check found that the Article 40 question was linked to the Ministry of Foreign Affairs' general foreign-policy page. That page is useful context but is not the primary text for a question asking what the Constitution's Article 40 says. The item now points to the consolidated Pakistan Code Constitution text (including the Twenty-seventh Amendment 2025), and the regression test requires that same constitutional source. This corrects the reference mapping; the answer wording should still be revisited if the Constitution is amended again.


### Pakistan taxation source alignment — direct-tax example

The question identifying personal income tax as a direct tax previously linked only to the FBR homepage. Replaced it with the FBR Revenue Division Yearbook 2024–25, which explicitly categorises direct taxes and identifies income tax as a component. Added a regression check for this source mapping. The yearbook is a dated fiscal-year source and is labelled accordingly; the underlying tax classification should be checked against current law if the question is revised to test statutory detail.


### Indian Independence Act date — primary legal source alignment

- Reworded the 1947 Act question to ask when it received Royal Assent, rather than the less precise phrase “passed by Parliament”.
- Replaced the secondary chronology reference with the UK legislation database's original enacted text, which dates the Act to 18 July 1947.
- Updated the regression test to require the exact revised question and allow the legislation.gov.uk primary source.
- This validates the date and terminology against the enacted Act; it does not complete the remaining Pakistan Movement chronology audit.


### 1937 provincial elections — balanced historical wording and sources

- Reworded the question to focus on documented Congress–Muslim League disagreements over coalition arrangements and provincial ministries, avoiding a loaded or single-cause framing.
- Replaced broad Pakistan-history links with the Library of Congress country study and a Cambridge University Press historical study on Congress–League relations in 1937–39.
- Added regression checks for the neutral stem, answer, balanced explanation and both focused sources.
- The item presents the disagreement as one contributing factor in later mobilisation, not a complete explanation of the Pakistan Movement.

### Pakistan Movement chronology — focused source regression coverage

A focused regression suite now checks that the 1928–1949 chronology items keep topic-matched references: the Nehru Report item points to the National Institute of Historical and Cultural Research; Round Table Conference and Muslim League reorganisation items point to the Pakistan High Commission historical account; the Second Round Table Conference item points to the National Assembly Gazette; election and convention details use the Embassy of Pakistan historical account; the Indian Independence Act date uses the original UK legislation record; and the 1947 Constituent Assembly and Objectives Resolution items use National Assembly material.

These checks validate that the intended source domains remain attached to the relevant questions. They do not establish that every historical interpretation is uncontested, nor do they replace a full source-text review of all GK items.
