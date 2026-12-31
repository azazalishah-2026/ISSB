# ISSB Master Content Blueprint
**Status:** Research and content architecture baseline  
**Prepared:** 2026-12-26  
**Target:** ISSB-first academy; CSS remains locked until its independent release gate passes.  
**Principle:** Broad coverage, original teaching material, progressive mastery, honest self-development, and source traceability. This is an independent preparation resource—not an official ISSB product and not a selection predictor.

## 1. Research baseline and gaps

Repository audit on `main` found:
- `src/data/academy.ts`: world-knowledge topic/fact/question structures.
- `src/data/bank.ts`: starter verbal and non-verbal MCQs plus WAT/TAT/SRT and interview prompt types.
- `src/data/manual.ts`: concise foundational chapters for ISSB, reasoning, English, mathematics, knowledge and science.
- `src/data/pakistan-history.ts`: chronological Pakistan history notes.
- `src/data/plans.ts`: 7/14/30-day plans built from a repeating seven-day task rotation.
- Existing app routes/features include courses, practice, WAT/TAT/SRT/SCT, interview prompts, knowledge atlas, current affairs, progress and offline local search.

**Audit conclusion:** the app has a useful starter foundation, not yet an exhaustive curriculum. A 30-day label currently does not mean 30 unique days of progressive lessons. Content needs a curriculum graph, much deeper banks, difficulty metadata, original visual assets, revision scheduling, and full mock coverage.

## 2. Authority and source policy

### ISSB
Use the current official ISSB website as the primary authority for selection-system descriptions, candidate guidance, eligibility, schedule and joining instructions:
- https://www.issb.gov.pk/
- https://www.issb.gov.pk/selection-system
- https://www.issb.gov.pk/guidelines
- https://www.issb.gov.pk/eligibility
- https://www.issb.gov.pk/issb-schedule
- https://www.issb.gov.pk/documents/Joining-Instructions.pdf
- Official ISPR educational documentary: https://www.youtube.com/watch?v=1v4qgQkLyf8

Official guidance emphasizes clear thinking, calmness, teamwork, participation, honesty, academic ability, communication and sincere motivation. The official board says activities are flexible and may be adjusted to service requirements. Therefore, never present private coaching timetables, question counts, rumours or remembered sequences as guaranteed official procedure. Train the underlying skills and follow the candidate's current call letter.

### CSS (research only; learner access stays locked)
- FPSC CSS syllabus page: https://www.fpsc.gov.pk/Syllabuses?section=CSS+Syllabi
- FPSC CSS rules page: https://www.fpsc.gov.pk/MPTandMAIN?section=CSS+Rules
- FPSC previous papers: https://www.fpsc.gov.pk/Schedule?section=Previous+Question+Papers%2FCSS
- FPSC official site: https://www.fpsc.gov.pk/

CSS rules, eligibility, annual notices, syllabus and dates must be versioned by examination year. Do not hard-code a future year's process from an old notice.

### Global academic references
Use primary/authoritative educational sources for facts and concepts:
- UN system and international organisations: https://www.un.org/ and agency websites.
- World Bank data and development indicators: https://data.worldbank.org/
- IMF data and publications: https://www.imf.org/
- WHO health and public-health explainers: https://www.who.int/
- UNESCO education, science and culture: https://www.unesco.org/
- NASA Earth and space science: https://science.nasa.gov/
- NOAA climate/ocean science: https://www.noaa.gov/
- Britannica and reputable university open-learning material for stable background context.
- Oxford, Cambridge and other university career services for general verbal/numerical/abstract/spatial assessment skill taxonomies—not as claims about confidential ISSB test content.

### Source quality labels
Every content item should carry: `sourceType` (official / primary-data / academic / secondary-reference / original), `sourceUrl`, `checkedAt`, `validFrom`, `validUntil` where applicable, `confidence`, and a note if the claim is disputed or time-sensitive. Store event date separately from article publication date.

## 3. ISSB curriculum map — no artificial topic ceiling

### A. Candidate journey and board literacy
1. What ISSB is; its role in the Army, Navy and Air Force commissioning pathway.
2. Difference between service recruitment, initial selection/screening and ISSB assessment; confirm entry-specific sequence from current official instructions.
3. Official selection dimensions and why a single quiz score cannot represent a whole candidate.
4. Eligibility awareness, call letters, reporting, documents, conduct, centre instructions and candidate responsibilities.
5. Common misinformation, outdated schedules, unofficial claims, unfair means and false self-presentation.
6. Candidate preparation calendar and a personal readiness checklist.

### B. Verbal intelligence and language reasoning
Build distinct lessons and banks for:
- Number series: arithmetic, geometric, squares, cubes, primes, Fibonacci-like, alternating, mixed operations, missing terms, wrong term.
- Letter/alphabet series, reverse alphabet, position values, skipped letters, alternating sequences.
- Word analogies: function, part-whole, category, cause-effect, tool-user, degree, synonym/antonym.
- Number and letter coding/decoding; substitution, shifts, symbol mapping and rule discovery.
- Classification and odd-one-out: words, numbers, letters, categories and relationships.
- Vocabulary: synonyms, antonyms, roots, prefixes, suffixes, context clues, commonly confused words, collocations and usage.
- Grammar and sentence correction: parts of speech, tenses, agreement, articles, prepositions, pronouns, modifiers, clauses, conditionals, voice, narration, punctuation.
- Sentence completion, paragraph completion, cloze passages and contextual meaning.
- Reading comprehension: main idea, inference, tone, fact/opinion, evidence, argument, assumption and conclusion.
- Verbal logic: syllogisms, statements/conclusions, assumptions, cause/effect, ordering, ranking, family relations, direction sense and calendar/time reasoning.
- English and Urdu expression: clear short answers, vocabulary in context, comprehension and translation-awareness drills.
- Timed mixed sets with accuracy/speed diagnostics.

### C. Non-verbal, abstract and spatial reasoning
All question plates must be original and legible on a phone. Each item needs alt text, accessible text description, answer, rule explanation, difficulty and asset provenance.
- Figure series and missing-figure matrices (2x2, 3x3).
- Shape/line/angle/side-count progression.
- Rotation, reflection, mirror and water-image concepts.
- Position, movement, direction, orientation and overlay.
- Shading, fill, size, count, symmetry and transformation rules.
- Figure analogy and figure classification.
- Odd figure out and embedded/hidden figures.
- Paper folding/cutting and hole-punch reasoning as static paper puzzles.
- Cube nets, painted cubes, dice orientation and visible-face reasoning.
- 2D/3D spatial visualization, views, matching shapes and mental rotation.
- Dot placement, line counting, intersection counting and visual counting.
- Multiple-rule matrices and distractor analysis.
- Beginner → intermediate → advanced → challenge sets; never reuse a plate with only cosmetic colour changes.

### D. Quantitative and numerical aptitude
- Arithmetic fluency; integers, fractions, decimals, factors, multiples, primes, HCF/LCM.
- Ratio, proportion, unitary method, percentages, profit/loss/discount, averages and simple interest.
- Time, speed, distance, work/rate, pipes/cisterns at school-maths level.
- Age, mixture, partnership and basic word problems.
- Algebraic expressions, linear equations, inequalities and sequences.
- Geometry: lines, angles, triangles, quadrilaterals, circles, perimeter, area and volume.
- Mensuration, unit conversions, estimation and approximation.
- Tables, charts, graphs, data interpretation and basic probability/statistics.
- Mental arithmetic, estimation checks and timed problem-solving.
- Every lesson includes concept → worked example → guided practice → independent set → timed set → mistake review.

### E. Mechanical and everyday scientific reasoning
Teach safe, classroom-level principles only:
- Simple machines as physics concepts: levers, pulleys, wheels/axles, inclined planes and gears.
- Force, motion, friction, balance, pressure, density, heat, light, sound and electricity.
- Everyday mechanisms and cause/effect diagrams.
- Basic measurement, units, diagrams and scientific observation.
- No operational, tactical, weapon, hazardous-equipment or dangerous activity instructions.

### F. Psychological-test literacy and authentic self-reflection
Practice formats as reflective writing—not as a way to game, fake or imitate a personality profile:
- Word Association Test (WAT): understand prompt, concise spontaneous writing, clarity, reflection and time awareness.
- Thematic Apperception / picture-story writing (TAT): describe visible context, coherent story, realistic problem-solving and conclusion; no memorized scripts.
- Sentence Completion Test (SCT): complete naturally and consistently in English/Urdu where relevant.
- Situation Reaction Test (SRT): identify facts, priorities, responsible choices, help-seeking and consequences; avoid unsafe advice.
- Self-description: self-view, family/teachers/friends' likely views, strengths, areas to improve, habits and goals.
- Personal information questionnaire (PIQ): accuracy, consistency, education, family context, activities and interests.
- Reflection journal: real examples, lessons learned, accountability and growth.
- Ethical scenarios, emotional awareness, decision-making and responsibility.
- Feedback rubric measures clarity, relevance, coherence and authenticity; it must not label a candidate's personality or predict recommendation.

### G. Group communication and leadership development
- Listening, turn-taking, respectful disagreement, summarising and building on others' ideas.
- Group discussion: issue framing, balanced arguments, evidence, counterpoints and conclusion.
- Lecturette/public speaking: opening, structure, transitions, examples, conclusion, timing and delivery.
- Team planning: define objective, list constraints, compare options, communicate a shared plan and review outcomes.
- Cooperative problem-solving, delegation, role clarity, conflict resolution and constructive feedback.
- Leadership reflection based on school, sport, community and group-project examples.
- Safe, supervised participation only; app exercises should be tabletop, verbal or simulated scenarios, not dangerous obstacle replication or tactical instruction.

### H. Interview preparation — broad and deeply layered
- Personal profile: name, hometown, family, education, academic choices, achievements and genuine interests.
- Motivation: why service, informed understanding of responsibilities, realistic expectations and alternative plans.
- Strengths, development areas, setbacks, mistakes, responsibility, teamwork and conflict examples.
- Hobbies: demonstrate genuine knowledge and actual experience, not invented claims.
- Pakistan: geography, history, constitution, governance, economy, society, culture and current national issues.
- World: geography, history, international relations, major institutions, economics, science, environment and global issues.
- Service awareness: broad public role, service ethos and official public information; avoid sensitive operational details.
- Ethical dilemmas, scenario questions, follow-up questions and evidence-based reasoning.
- Urdu and English mock interviews, concise-answer practice, clarification requests and respectful disagreement.
- Answer review rubric: directness, factual accuracy, authenticity, structure, composure and ability to explain follow-ups.
- No scripted "perfect answers", fabricated achievements or claims that any question is guaranteed to appear.

### I. Pakistan knowledge atlas
- Physical geography: provinces/territories, districts, regions, mountains, plateaus, plains, deserts, rivers, dams, lakes, passes, coast and climate zones.
- Khyber Pakhtunkhwa and regional geography, including Chitral's geography and cultural context as a local knowledge module.
- History: ancient civilisations, Muslim rule, colonial era, Pakistan Movement, independence and constitutional/political milestones.
- Constitution and governance: institutions, federalism, Parliament, executive, judiciary, elections, fundamental rights and local government.
- Economy: agriculture, industry, trade, energy, taxation, inflation, budgets, remittances and development indicators.
- Society: languages, literature, culture, heritage, education, public health and demographics.
- National institutions and public bodies, with roles sourced from official websites.
- Important personalities and contributions; distinguish established fact from interpretation.
- National days, symbols, awards, sports and cultural heritage.
- Current affairs with dates, sources, context and multiple viewpoints.

### J. World knowledge atlas
- All countries and territories with careful status labels, capitals, currencies, languages and regional groupings.
- Continents, oceans, seas, gulfs, straits, canals, rivers, lakes, mountain ranges, deserts and climate zones.
- World history: ancient, medieval, early modern, industrial, colonial, decolonisation and contemporary periods.
- Political systems, constitutions, diplomacy, international law basics and geopolitics at an educational level.
- UN system, specialised agencies, regional organisations, development banks and international courts.
- Global economy: trade, finance, development, poverty, inequality, energy and supply chains.
- Science and technology: physics, chemistry, biology, astronomy, computing, AI literacy, cybersecurity awareness and space exploration.
- Environment: climate systems, biodiversity, water, oceans, pollution, disasters and sustainable development.
- Health and society: public-health literacy, demographics, education, migration and human development.
- World religions and cultures taught neutrally and respectfully; comparative knowledge without stereotyping.
- International sports, literature, art, inventions, discoveries and Nobel/major awards.
- Map-based quizzes, timeline learning, country profiles and cross-topic connections.

### K. Current affairs and issue analysis
- Pakistan, South Asia, Asia-Pacific, Middle East, Europe, Africa, Americas and global multilateral developments.
- Politics, diplomacy, economy, science, technology, climate, health, education, sports and culture.
- Daily brief + weekly review + monthly digest + issue dossiers.
- Each item stores event date, publication date, publisher, source URL, last checked date, neutral summary, key facts, context, stakeholders and open questions.
- Separate verified facts, attributed claims, analysis and opinion.
- Never present an outdated office holder, statistic or event as current. Provide stale-data warnings and archive snapshots.

### L. Communication, character and academic foundations
- English grammar, vocabulary, reading, writing, listening and speaking.
- Urdu expression, comprehension and structured discussion.
- Mathematics foundations, everyday science and digital/media literacy.
- Critical thinking, source evaluation, misinformation detection and logical fallacies.
- Time management, study habits, note-taking, memory/retrieval practice and reflective learning.
- Ethical reasoning, civic responsibility, teamwork, self-management and respectful conduct.

## 4. Progressive mastery architecture

Use a 45-day core pathway as the default, followed by an open-ended mastery loop. A learner may need more than 45 days; do not artificially cap content or mark a topic complete merely because a calendar day passed.

| Stage | Days | Focus | Release gate |
|---|---:|---|---|
| 0 | Entry diagnostic | Baseline across verbal, visual, numerical, English, knowledge and communication | Personalized strengths/gaps report |
| 1 | 1–7 | Foundations, instructions, core concepts and easy examples | Foundational checks passed |
| 2 | 8–14 | Full topic coverage at easy/intermediate level | Topic quizzes and explanations reviewed |
| 3 | 15–21 | Intermediate/advanced reasoning, academics and writing | Accuracy and explanation quality threshold |
| 4 | 22–28 | Mixed timed practice, communication and interview foundations | Timed section tests |
| 5 | 29–35 | Advanced mixed sets, difficult variants and weak-area repair | Two stable mock performances |
| 6 | 36–42 | Full-length multi-domain mocks, review and retesting | All critical domains meet mastery threshold |
| 7 | 43–45 | Final revision, personal readiness, source/date checks and exam-day checklist | Readiness report, not selection prediction |
| Ongoing | After day 45 | New questions, spaced repetition, current affairs and mastery challenges | No fixed content ceiling |

### Adaptive mastery rules
- Start with a diagnostic; route each skill to the right starting level.
- Teach before testing: explanation, worked example, guided practice, independent practice.
- Suggested topic mastery: at least 85% on a fresh set, followed by a delayed retest; advanced mastery: at least 90% across multiple fresh sets. These are app learning thresholds, not official ISSB cut-offs.
- Re-test mistakes with new items, not the same memorised question.
- Schedule spaced review (e.g. next day, 3 days, 7 days, 14 days and 30 days).
- Use question exposure controls so a learner does not exhaust the bank in four days.
- Track accuracy, response time, hint use, confidence calibration, topic coverage and repeated error types.
- Unlock harder material based on demonstrated skill, while allowing review of all previously taught lessons.
- Every course ends with a cumulative test; the academy ends with multi-domain mocks and a transparent gap report.

## 5. Content scale and quality requirements

Do not publish a small fixed bank and call it complete. Build content in audited batches:
- Every curriculum node has beginner, intermediate, advanced and challenge material where appropriate.
- Each MCQ includes one unambiguous correct answer, plausible distractors, a worked explanation, topic tags, difficulty, estimated time and source/provenance.
- Every visual question includes a unique original SVG or raster plate, alt text, accessible text description, correct answer, rule explanation and rendering test.
- Every lesson includes learning objectives, prerequisites, explanation, examples, common misconceptions, guided exercise, independent practice and review.
- Every mock samples a balanced blueprint and avoids duplicate questions within the same attempt.
- Add editorial review for factual accuracy, ambiguity, bias, accessibility, cultural sensitivity and copyright.
- Keep official process facts separate from preparation advice and community-reported patterns.
- Do not copy paid books, proprietary apps, commercial question banks or their illustrations. Use references to identify coverage gaps; write original lessons and questions.
- Add a provenance record for all external facts and generated visual assets.

## 6. CSS shared-core boundary (not learner-accessible yet)

Create a future shared knowledge layer, but keep CSS routes, courses, question banks and enrolment controls locked until the ISSB release gate passes and CSS is separately approved.

Shared foundations that can later be mapped to CSS:
- English language, grammar, vocabulary, comprehension, writing and speaking.
- Pakistan history, geography, constitution and Pakistan affairs.
- World geography, history, international organisations and global affairs.
- General science, quantitative reasoning, critical thinking and current affairs.
- Research literacy, essay structure, argumentation and source evaluation.

CSS-only modules must remain separate and versioned:
- FPSC eligibility, MPT, application, written examination, compulsory papers, optional subject groups, medical, psychological assessment, viva voce, merit and allocation.
- English Essay and Precis/Composition advanced writing.
- General Science & Ability, Current Affairs, Pakistan Affairs, Islamic Studies/Comparative Study of Major Religions.
- Every optional subject and its paper-specific syllabus, with subject-specific lesson banks and past-paper analysis.
- Annual rules, notices, dates, eligibility and syllabus snapshots.

Do not duplicate shared facts: store a canonical knowledge item once, then map it to ISSB and future CSS syllabus nodes with different depth, assessment style and learning objectives. Shared content may be visible inside ISSB only when tagged for ISSB; no CSS learner navigation or CSS course access before its release gate.

## 7. App implementation sequence after blueprint approval
1. Inventory every existing course, lesson, question, route and knowledge topic; tag coverage as keep / improve / replace / missing.
2. Introduce a typed content schema with stable IDs, topic tags, difficulty, prerequisites, source/provenance and version.
3. Build the curriculum map and progressive 45-day pathway with spaced review and adaptive routing.
4. Expand verbal, numerical and non-verbal banks in small tested batches; add original visual plates.
5. Expand WAT/TAT/SRT/SCT and interview practice as authentic reflection and communication tools.
6. Expand Pakistan/world knowledge and source-dated current affairs.
7. Add full mocks, diagnostics, progress analytics and content-quality checks.
8. Redesign learner navigation around a clear journey: Learn → Guided Practice → Timed Practice → Review → Mock → Mastery.
9. Validate mobile accessibility, performance, test coverage and preservation of existing learner data.
10. Only after ISSB passes its release checklist, prepare the separately gated CSS track.

## 8. Release gates
- No broken routes or course enrolments; existing accounts, progress and attempts preserved.
- No duplicate or ambiguous question IDs; all answer keys validated by tests.
- All factual content has appropriate sources and dates.
- No copied commercial content or unlicensed illustrations.
- Original non-verbal images render clearly on mobile and have accessible descriptions.
- Adaptive progression, spaced repetition and mock scoring pass automated tests.
- Current-affairs freshness and source attribution are visible.
- CSS remains inaccessible to learners until its own curriculum and release checklist are complete.
- No AI/API spend, paid subscription, billing or production database migration without explicit approval.
- The app clearly states it is independent preparation and cannot guarantee official selection or examination outcomes.
