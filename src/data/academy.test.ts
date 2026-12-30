import test from "node:test";
import assert from "node:assert/strict";
import { COURSE_CURRICULA, KNOWLEDGE_TOPICS } from "./academy.ts";
import { CHAPTERS } from "./manual.ts";
import { ENGLISH, GK, ICT, KINDS, MATHS, NONVERBAL, SCIENCE, SRT, TAT, VERBAL, WAT } from "./bank.ts";
import { CURRICULUM_NODES, curriculumForTrack, curriculumNodeById } from "./curriculum.ts";
import { getPracticeTopics } from "../lib/issb/topic-practice.ts";
import { buildPlanDays, logicalPlanDayNumber, storedPlanDayNumber } from "./plans.ts";
import { buildAdaptiveRecommendations } from "./adaptive-learning.ts";
import { createMistakeNote, parseMistakeNotes, serializeMistakeNotes } from "./mistake-notebook.ts";
import { addRevisionTopics, createRevisionItem, dueRevisionItems, parseRevisionItems, scheduleRevision, serializeRevisionItems, upcomingRevisionCount } from "./spaced-revision.ts";

test("all eight academy courses have a complete original six-lesson outline", () => {
  assert.equal(COURSE_CURRICULA.length, 8);
  const slugs = COURSE_CURRICULA.map((course) => course.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const course of COURSE_CURRICULA) {
    assert.ok(course.outcomes.length >= 3, course.slug);
    assert.ok(course.lessons.length >= 6, course.slug);
    const keys = course.lessons.map((lesson) => lesson.key);
    assert.equal(new Set(keys).size, keys.length, course.slug);
    for (const lesson of course.lessons) {
      assert.ok(lesson.title.trim().length > 3);
      assert.ok(lesson.summary.trim().length > 5);
      assert.ok(lesson.points.length >= 3);
      if (lesson.practiceKind) assert.ok((KINDS as readonly string[]).includes(lesson.practiceKind), lesson.practiceKind);
    }
  }
});

test("ISSB communication course includes Urdu expression, comprehension and bilingual discussion", () => {
  const course = COURSE_CURRICULA.find((item) => item.slug === "communication-and-teamwork");
  assert.ok(course);
  const lessons = new Map(course.lessons.map((lesson) => [lesson.key, lesson]));
  for (const key of ["urdu-expression", "urdu-comprehension", "bilingual-communication", "urdu-discussion"]) {
    const lesson = lessons.get(key);
    assert.ok(lesson, `missing Urdu communication lesson: ${key}`);
    assert.ok(lesson.title.length > 5);
    assert.ok(lesson.summary.length > 10);
    assert.ok(lesson.points.length >= 4);
    assert.ok(lesson.points.every((point) => point.trim().length > 10));
  }
  const passage = lessons.get("urdu-passage-practice-01");
  assert.ok(passage, "original Urdu passage exercise should exist");
  assert.ok(passage.points.some((point) => point.includes("عبارت:")));
  assert.ok(passage.points.some((point) => point.includes("جوابات:")));
  assert.ok(passage.points.some((point) => point.includes("کیا عبارت ثابت کرتی ہے")));
  const urduContent = ["urdu-expression", "urdu-comprehension", "bilingual-communication", "urdu-discussion"]
    .map((key) => lessons.get(key)!.points.join(" "))
    .join(" ");
  assert.match(urduContent, /[\u0600-\u06FF]/, "Urdu lessons should include readable Urdu-script guidance");
  assert.ok(urduContent.includes("اپنے الفاظ") || urduContent.includes("فطری انداز"));
});

test("knowledge atlas contains distinct topic cards with facts and practice questions", () => {
  assert.ok(KNOWLEDGE_TOPICS.length >= 12);
  const slugs = KNOWLEDGE_TOPICS.map((topic) => topic.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const topic of KNOWLEDGE_TOPICS) {
    assert.ok(topic.facts.length >= 5, topic.slug);
    assert.ok(topic.questions.length >= 3, topic.slug);
    for (const question of topic.questions) {
      assert.equal(question.options.length, 4);
      assert.ok(question.answer >= 0 && question.answer <= 3);
      assert.ok(question.explanation.length > 10);
    }
  }
});


test("Defence Services Awareness is expanded, constitutionally sourced and structurally valid", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "defence-services-awareness");
  assert.ok(topic);
  assert.equal(topic.facts.length, 18);
  assert.equal(topic.questions.length, 15);
  assert.ok(topic.sources && topic.sources.length >= 4);
  const sourceUrls = new Set(topic.sources.map((source) => source.url));
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  for (const fact of topic.facts.filter((item) => item.sourceUrls)) {
    assert.ok(fact.sourceUrls!.length > 0, `empty source list for ${fact.term}`);
    for (const url of fact.sourceUrls!) assert.ok(sourceUrls.has(url), `unlisted source for ${fact.term}: ${url}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "Defence awareness question stems should be unique");
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
  const curatedAnswers: Record<string, number> = {
    "Which constitutional article sets out the command framework for Pakistan's Armed Forces?": 2,
    "Which constitutional article describes the functions of the Armed Forces?": 1,
    "Which article requires every member of the Armed Forces to take the prescribed oath?": 0,
    "What is the central purpose of ISSB's selection system?": 1,
    "Which service's public role includes protecting maritime interests and supporting coastal communities?": 1,
    "Under Article 245, the Armed Forces may act in aid of civil power when:": 1,
    "Which source should be preferred for the latest ISSB selection instructions?": 2,
    "Which activity is an example of humanitarian public service?": 1,
  };
  for (const [stem, answer] of Object.entries(curatedAnswers)) {
    const question: (typeof topic.questions)[number] | undefined = topic.questions.find((item) => item.question === stem);
    assert.ok(question, `missing curated question: ${stem}`);
    assert.equal(question.answer, answer, `incorrect curated answer: ${stem}`);
  }
  const factText = topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ").toLowerCase();
  for (const term of ["article 243", "article 244", "article 245", "issb", "maritime", "integrity"]) {
    assert.ok(factText.includes(term), `missing defence-awareness coverage: ${term}`);
  }
});

test("World Geography Atlas topic is expanded, source-mapped and structurally valid", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "world-geography");
  assert.ok(topic);
  assert.equal(topic.facts.length, 18);
  assert.equal(topic.questions.length, 15);
  assert.ok(topic.sources && topic.sources.length >= 10);
  const sourceUrls = new Set(topic.sources.map((source) => source.url));
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  for (const fact of topic.facts) {
    assert.ok(fact.sourceUrls && fact.sourceUrls.length > 0, `missing source for ${fact.term}`);
    for (const url of fact.sourceUrls) assert.ok(sourceUrls.has(url), `unlisted source for ${fact.term}: ${url}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "World Geography question stems should be unique");
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
  const curatedAnswers: Record<string, number> = {
    "Which continent contains the world's largest hot desert?": 1,
    "Which is the largest desert overall, including cold deserts?": 2,
    "Which mountain range is the longest continental range?": 1,
    "Which river has the greatest discharge volume?": 2,
    "The Nile River empties into which sea?": 3,
    "Latitude measures distance north or south of the:": 1,
    "Longitude is measured east or west from which reference line?": 2,
    "Which line divides Earth into the Northern and Southern Hemispheres?": 1,
    "Which mountain summit is farthest from Earth's centre?": 2,
    "What is a watershed?": 1,
  };
  for (const [stem, answer] of Object.entries(curatedAnswers)) {
    const question: (typeof topic.questions)[number] | undefined = topic.questions.find((item) => item.question === stem);
    assert.ok(question, `missing curated question: ${stem}`);
    assert.equal(question.answer, answer, `incorrect curated answer: ${stem}`);
  }
});

test("Islamiyat topic is expanded, source-mapped and structurally valid", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "islamiyat");
  assert.ok(topic);
  assert.equal(topic.facts.length, 16);
  assert.equal(topic.questions.length, 12);
  assert.ok(topic.sources && topic.sources.length >= 10);
  const sourceUrls = new Set(topic.sources.map((source) => source.url));
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  for (const fact of topic.facts) {
    assert.ok(fact.sourceUrls && fact.sourceUrls.length > 0, `missing source for ${fact.term}`);
    for (const url of fact.sourceUrls) assert.ok(sourceUrls.has(url), `unlisted source for ${fact.term}: ${url}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "Islamiyat question stems should be unique");
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
  const curatedAnswers: Record<string, number> = {
    "How many surahs are in the Qur'an?": 2,
    "The first five revealed verses are associated with which surah?": 1,
    "The Battle of Badr is commonly dated to which year CE?": 2,
    "The Treaty of Hudaybiyyah was concluded in:": 2,
    "The Conquest of Makkah took place in:": 2,
    "Who became the first caliph after Prophet Muhammad?": 3,
    "According to Qur'an 2:144, the direction of prayer is towards the:": 0,
    "The Hijri calendar era is counted from which event?": 1,
    "How many verses are commonly counted in Surah Al-Fatihah?": 2,
  };
  for (const [stem, answer] of Object.entries(curatedAnswers)) {
    const question: (typeof topic.questions)[number] | undefined = topic.questions.find((item) => item.question === stem);
    assert.ok(question, `missing curated question: ${stem}`);
    assert.equal(question.answer, answer, `incorrect curated answer: ${stem}`);
  }
});

test("Pakistan history topic provides a sourced chronology and valid original questions", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "pakistan-history-foundations");
  assert.ok(topic);
  assert.ok(topic.facts.length >= 25);
  assert.ok(topic.questions.length >= 10);
  assert.ok(topic.sources && topic.sources.length >= 4);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  const factText = topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ").toLowerCase();
  for (const term of ["aligarh movement", "muslim league", "lucknow pact", "fourteen points", "allahabad address", "lahore resolution", "3 june plan", "objectives resolution", "1956", "1962", "1970 general election", "bangladesh", "constitution of 1973", "eighteenth amendment"]) {
    assert.ok(factText.includes(term), `missing ${term}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length);
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
});

test("international relations topic covers core concepts and sourced organisations", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "international-relations-foundations");
  assert.ok(topic);
  assert.ok(topic.facts.length >= 28);
  assert.ok(topic.questions.length >= 12);
  assert.ok(topic.sources && topic.sources.length >= 10);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  const factText = topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ").toLowerCase();
  for (const term of ["foreign policy", "diplomacy", "bilateral", "multilateral", "sovereignty", "peaceful settlement", "united nations", "security council", "international court of justice", "oic", "saarc", "sco", "pakistan joined the united nations"]) {
    assert.ok(factText.includes(term), `missing ${term}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length);
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
});

test("Pakistan regional geography topic covers neighbours, passes and regional waterways", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "pakistan-regional-geography");
  assert.ok(topic);
  assert.ok(topic.facts.length >= 25);
  assert.ok(topic.questions.length >= 12);
  assert.ok(topic.sources && topic.sources.length >= 5);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  const factText = topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ").toLowerCase();
  for (const term of ["afghanistan", "china", "iran", "india", "arabian sea", "wakhan corridor", "khunjerab pass", "khyber pass", "bolan pass", "karakoram highway", "tirich mir", "indus river", "kabul river", "chitral river", "lowari pass", "shandur pass", "potohar plateau", "thar desert", "makran coast", "indus delta", "mangrove", "k2", "nanga parbat", "panjkora", "glacier", "gwadar", "karachi"]) {
    assert.ok(factText.includes(term), `missing ${term}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "regional geography question stems should be unique");
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
});

test("World History and International Organisations topics are source-linked and structurally sound", () => {
  for (const slug of ["world-history", "organisations"]) {
    const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === slug);
    assert.ok(topic, slug);
    assert.ok(topic.facts.length >= (slug === "organisations" ? 35 : 10), slug);
    assert.ok(topic.questions.length >= (slug === "organisations" ? 20 : 5), slug);
    assert.ok(topic.sources && topic.sources.length >= 4, slug);
    assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")), slug);
    const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
    assert.equal(new Set(normalized).size, normalized.length, `${slug} question stems should be unique`);
    for (const question of topic.questions) {
      assert.equal(question.options.length, 4, slug);
      assert.equal(new Set(question.options).size, 4, slug);
      assert.ok(question.answer >= 0 && question.answer <= 3, slug);
      assert.ok(question.explanation.length > 10, slug);
    }
  }
});

test("Pakistan economy, agriculture and energy atlas is source-linked and structurally valid", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "pakistan-economy-agriculture-energy");
  assert.ok(topic);
  assert.ok(topic.facts.length >= 30);
  assert.ok(topic.questions.length >= 10);
  assert.ok(topic.sources && topic.sources.length >= 5);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  const factText = topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ").toLowerCase();
  for (const term of ["gross domestic product", "inflation", "fiscal deficit", "remittances", "kharif", "rabi", "irrigation", "livestock", "food security", "integrated agricultural census", "generation", "transmission", "distribution", "circular debt", "thar coal", "mineral resources"]) {
    assert.ok(factText.includes(term), `missing ${term}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "Pakistan economy question stems should be unique");
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
});

test("Pakistan affairs content covers geography, rivers and Khyber Pakhtunkhwa with sources", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "pakistan-affairs");
  assert.ok(topic);
  assert.ok(topic.facts.length >= 28);
  assert.ok(topic.questions.length >= 12);
  assert.ok(topic.sources && topic.sources.length >= 4);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  const factText = topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ").toLowerCase();
  for (const term of ["article 1", "indus river", "kabul river", "panjnad", "tirich mir", "trans-indus", "cholistan", "potohar"]) {
    assert.ok(factText.includes(term), `missing ${term}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "Pakistan affairs question stems should be unique");
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
});

test("Pakistan civics content is source-linked and covers core constitutional articles", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "pakistan-civics");
  assert.ok(topic);
  assert.ok(topic.facts.length >= 18);
  assert.ok(topic.questions.length >= 10);
  assert.ok(topic.sources && topic.sources.length > 0);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  const factText = topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ").toLowerCase();
  for (const article of ["article 19a", "article 25a", "article 25", "article 59", "article 73", "article 91", "article 140a"]) {
    assert.ok(factText.includes(article), `missing ${article}`);
  }
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
});

test("study library and practice banks have sufficient English-language coverage", () => {
  assert.ok(CHAPTERS.length >= 16);
  assert.ok(WAT.length >= 20);
  assert.ok(TAT.length >= 8);
  assert.ok(SRT.length >= 15);
  assert.ok(VERBAL.length >= 15);
  assert.ok(NONVERBAL.length >= 10);
  assert.ok(GK.length >= 15);
  assert.ok(ENGLISH.length >= 12);
  assert.ok(MATHS.length >= 12);
  assert.ok(SCIENCE.length >= 10);
  assert.equal(ICT.length, 28);
  assert.ok((KINDS as readonly string[]).includes("ict"));
});


test("expandable curriculum registry maps existing content without duplicate identifiers", () => {
  const practiceTopicCount = (["verbal", "nonverbal", "gk", "english", "maths", "science", "ict"] as const).reduce((total, kind) => total + getPracticeTopics(kind).length, 0);
  assert.equal(CURRICULUM_NODES.length, COURSE_CURRICULA.length + KNOWLEDGE_TOPICS.length + CHAPTERS.length + 1 + practiceTopicCount);
  const ids = CURRICULUM_NODES.map((node) => node.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(curriculumForTrack("issb").length > 0);
  assert.ok(curriculumForTrack("css").length > 0);
  assert.ok(curriculumForTrack("css").every((node) => node.tracks.includes("css")));
  assert.ok(curriculumNodeById("knowledge:pakistan-affairs"));
  assert.ok(curriculumNodeById("history:pakistan-history-major-events"));
  assert.ok(CURRICULUM_NODES.every((node) => node.status === "needs-review" || node.sourceCount > 0));
});

test("study plans progress through distinct phases without repeating a seven-day rotation", () => {
  const seven = buildPlanDays("7-day");
  const fourteen = buildPlanDays("14-day");
  const thirty = buildPlanDays("30-day");
  const fortyFive = buildPlanDays("45-day");
  assert.equal(seven.length, 7);
  assert.equal(fourteen.length, 14);
  assert.equal(thirty.length, 30);
  assert.equal(fortyFive.length, 45);
  assert.deepEqual(seven, fourteen.slice(0, 7));
  assert.deepEqual(fourteen, thirty.slice(0, 14));
  assert.deepEqual(thirty, fortyFive.slice(0, 30));
  assert.equal(new Set(thirty.map((day) => day.title)).size, 30);
  assert.equal(new Set(fortyFive.map((day) => day.title)).size, 45);
  assert.match(fortyFive[44]!.title, /ongoing mastery/i);
  assert.equal(storedPlanDayNumber(30), 30);
  assert.equal(storedPlanDayNumber(31), 1);
  assert.equal(storedPlanDayNumber(45), 15);
  assert.equal(logicalPlanDayNumber("progressive-v2-day-45-task-2", 15), 45);
  assert.equal(logicalPlanDayNumber("progressive-v2-day-12-task-1", 12), 12);
  assert.equal(logicalPlanDayNumber("legacy-task-key", 7), 7);
  const keys = fortyFive.flatMap((day) => day.tasks.map((item) => item.key));
  assert.equal(new Set(keys).size, keys.length);
  assert.ok(fortyFive.every((day) => day.tasks.length >= 2 && day.tasks.every((item) => item.minutes > 0 && item.href.startsWith("/"))));
});

test("adaptive recommendations prioritize repeated weak areas and ignore invalid attempts", () => {
  const recommendations = buildAdaptiveRecommendations([
    { kind: "maths", score: 45 }, { kind: "maths", score: 55 },
    { kind: "verbal", score: 90 }, { kind: "unknown-kind", score: 1 },
    { kind: "science", score: 120 },
  ], 10);
  assert.equal(recommendations[0]?.kind, "maths");
  assert.equal(recommendations[0]?.averageScore, 50);
  assert.equal(recommendations[0]?.attempts, 2);
  assert.ok(recommendations.some((item) => item.kind === "nonverbal" && item.averageScore === null));
  assert.ok(!recommendations.some((item) => item.kind === "unknown-kind"));
  assert.ok(recommendations.some((item) => item.kind === "science" && item.averageScore === null));
});

test("one low score is not labelled a weak area without repeated evidence", () => {
  const recommendations = buildAdaptiveRecommendations([{ kind: "english", score: 30 }]);
  const english = recommendations.find((item) => item.kind === "english");
  assert.ok(english);
  assert.equal(english.averageScore, 30);
  assert.ok(!english.reason.includes("Revisit the explanation"));
});


test("mistake notebook accepts valid entries and trims user text", () => {
  const note = createMistakeNote({
    id: "note-1", topic: "  Maths  ", prompt: "  Ratio question  ",
    correction: "  Compare both quantities using the same unit.  ", createdAt: "2026-12-26T10:00:00.000Z",
  });
  assert.ok(note);
  assert.equal(note.topic, "Maths");
  assert.equal(note.prompt, "Ratio question");
  assert.equal(note.reviewed, false);
});

test("mistake notebook rejects incomplete entries and safely parses malformed storage", () => {
  assert.equal(createMistakeNote({
    id: "note-2", topic: "", prompt: "Question", correction: "Correction", createdAt: "2026-12-26T10:00:00.000Z",
  }), null);
  assert.deepEqual(parseMistakeNotes("not-json"), []);
  assert.deepEqual(parseMistakeNotes(JSON.stringify({ topic: "not an array" })), []);
});

test("mistake notebook serialization keeps only valid entries", () => {
  const note = createMistakeNote({
    id: "note-3", topic: "English", prompt: "Grammar point", correction: "Check subject-verb agreement.",
    createdAt: "2026-12-26T10:00:00.000Z",
  });
  assert.ok(note);
  const restored = parseMistakeNotes(serializeMistakeNotes([note, { invalid: true } as never]));
  assert.deepEqual(restored, [note]);
});


test("spaced revision creates clean topics and rejects empty input", () => {
  const item = createRevisionItem({ id: "rev-1", topic: "  Pakistan geography  ", now: "2026-12-27T10:00:00.000Z" });
  assert.ok(item);
  assert.equal(item.topic, "Pakistan geography");
  assert.equal(item.intervalDays, 0);
  assert.equal(createRevisionItem({ id: "rev-2", topic: " " }), null);
});

test("spaced revision schedules Again, Hard, Good and Easy at increasing intervals", () => {
  const item = createRevisionItem({ id: "rev-3", topic: "English grammar", now: "2026-12-27T10:00:00.000Z" });
  assert.ok(item);
  const again = scheduleRevision(item, "again", "2026-12-27T10:00:00.000Z");
  const hard = scheduleRevision(item, "hard", "2026-12-27T10:00:00.000Z");
  const good = scheduleRevision(item, "good", "2026-12-27T10:00:00.000Z");
  const easy = scheduleRevision(item, "easy", "2026-12-27T10:00:00.000Z");
  assert.equal(again.intervalDays, 1);
  assert.equal(again.repetitions, 0);
  assert.equal(hard.intervalDays, 2);
  assert.equal(good.intervalDays, 3);
  assert.equal(easy.intervalDays, 7);
  assert.equal(scheduleRevision(good, "good", "2026-12-30T10:00:00.000Z").intervalDays, 6);
});

test("spaced revision separates due and upcoming topics and safely parses storage", () => {
  const first = createRevisionItem({ id: "rev-4", topic: "History", now: "2026-12-27T10:00:00.000Z" });
  assert.ok(first);
  const scheduled = scheduleRevision(first, "good", "2026-12-27T10:00:00.000Z");
  assert.deepEqual(dueRevisionItems([scheduled], "2026-12-28T10:00:00.000Z"), []);
  assert.equal(upcomingRevisionCount([scheduled], "2026-12-28T10:00:00.000Z"), 1);
  assert.deepEqual(parseRevisionItems("invalid-json"), []);
  assert.deepEqual(parseRevisionItems(serializeRevisionItems([scheduled])), [scheduled]);
});

test("spaced revision imports weak topics and mistake topics without duplicating existing entries", () => {
  const existing = createRevisionItem({ id: "existing", topic: "Mathematics", now: "2026-12-27T10:00:00.000Z" });
  assert.ok(existing);
  const merged = addRevisionTopics([existing], ["mathematics", "English", "English", "", "  "], "2026-12-27T10:00:00.000Z");
  assert.deepEqual(merged.map((item) => item.topic), ["Mathematics", "English"]);
});


test("regional organisations and strategic geography comparison is sourced and structurally valid", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "regional-organisations-and-geography-comparison");
  assert.ok(topic);
  assert.ok(topic.facts.length >= 32);
  assert.ok(topic.questions.length >= 20);
  assert.ok(topic.sources && topic.sources.length >= 12);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  const factText = topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ").toLowerCase();
  for (const term of ["saarc", "dhaka declaration", "sco", "chinese and russian", "oic", "rabat", "asean", "bangkok declaration", "nato", "article 5", "eco", "wakhan corridor", "khunjerab pass", "khyber pass", "bolan pass", "strait of hormuz", "strait of malacca", "suez canal", "article 40", "economic diplomacy", "gwadar", "30 september 1947", "21 may 1951", "cpec", "unanimity"]) {
    assert.ok(factText.includes(term), `missing ${term}`);
  }
  const normalized = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length);
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
});

test("Pakistan international relations coverage is source-backed and validates key concepts", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "regional-organisations-and-geography-comparison");
  assert.ok(topic);
  const factText = topic.facts.map((fact) => fact.term + " " + fact.detail).join(" ").toLowerCase();
  for (const term of ["article 40", "30 september 1947", "21 may 1951", "cpec", "gwadar", "economic diplomacy", "unanimity", "oic charter"]) {
    assert.ok(factText.includes(term), "missing Pakistan international relations fact: " + term);
  }
  assert.ok(topic.facts.length >= 22);
  assert.ok(topic.sources && topic.sources.length >= 2);
  const stems = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(stems).size, stems.length);
  for (const question of topic.questions) {
    assert.equal(question.options.length, 4);
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.answer >= 0 && question.answer <= 3);
    assert.ok(question.explanation.length > 10);
  }
  assert.ok(topic.sources?.some((source) => source.url.includes("mofa.gov.pk/foreign-policy")));
  assert.ok(topic.sources?.some((source) => source.url.includes("cpec.gov.pk")));
  assert.ok(topic.sources?.some((source) => source.url.includes("un.org/en/about-us/member-states")));
});

test("ICT Atlas facts have claim-level source links mapped to the topic reference list", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "digital-literacy");
  assert.ok(topic);
  assert.equal(topic.facts.length, 12);
  assert.ok(topic.questions.length >= 5);
  assert.ok(topic.sources && topic.sources.length >= 10);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));

  const expectedTerms = [
    "Hardware", "Software", "Operating system", "RAM", "Storage", "CPU",
    "Computer network", "Internet", "Browser", "Phishing",
    "Multi-factor authentication", "Backup",
  ];
  assert.deepEqual(topic.facts.map((fact) => fact.term), expectedTerms);
  assert.match(topic.facts.find((fact) => fact.term === "Software")?.detail ?? "", /tell a computer how to perform tasks/);
  assert.ok(topic.facts.find((fact) => fact.term === "Software")?.sourceUrls?.some((url) => url.includes("5-1-computer-systems-organization")));

  for (const fact of topic.facts) {
    assert.ok(fact.sourceUrls && fact.sourceUrls.length > 0, `missing claim-level source: ${fact.term}`);
    for (const sourceUrl of fact.sourceUrls) {
      assert.ok(sourceUrl.startsWith("https://"), `non-HTTPS source for ${fact.term}`);
      assert.ok(topic.sources.some((source) => source.url === sourceUrl), `source not listed for ${fact.term}: ${sourceUrl}`);
    }
  }
  for (const source of topic.sources) {
    assert.ok(topic.facts.some((fact) => fact.sourceUrls?.includes(source.url)), `unused ICT reference: ${source.url}`);
  }
  for (const host of ["openstax.org", "csrc.nist.gov", "cisa.gov"]) {
    assert.ok(topic.sources.some((source) => source.url.includes(host)), `missing ICT source host: ${host}`);
  }
});


test("Everyday Science facts have claim-level sources mapped to the topic bibliography", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "science");
  assert.ok(topic);
  assert.equal(topic.facts.length, 14);
  assert.match(topic.facts.find((fact) => fact.term === "Carbon dioxide")?.detail ?? "", /one carbon atom and two oxygen atoms/);
  assert.match(topic.facts.find((fact) => fact.term === "Common salt")?.detail ?? "", /ionic compound/);
  assert.match(topic.facts.find((fact) => fact.term === "Mitochondria")?.detail ?? "", /ATP/);
  assert.ok(topic.sources && topic.sources.length >= 10);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  for (const fact of topic.facts) {
    assert.ok(fact.sourceUrls && fact.sourceUrls.length > 0, `missing Science claim source: ${fact.term}`);
    for (const sourceUrl of fact.sourceUrls) {
      assert.ok(topic.sources.some((source) => source.url === sourceUrl), `Science source not listed for ${fact.term}: ${sourceUrl}`);
    }
  }
  for (const source of topic.sources) {
    assert.ok(topic.facts.some((fact) => fact.sourceUrls?.includes(source.url)), `unused Science reference: ${source.url}`);
  }
  for (const host of ["openstax.org", "physics.nist.gov", "noaa.gov", "science.nasa.gov", "genome.gov"]) {
    assert.ok(topic.sources.some((source) => source.url.includes(host)), `missing Science source host: ${host}`);
  }
});

test("Space and Modern Technology facts have claim-level sources mapped to the topic bibliography", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "space-technology");
  assert.ok(topic);
  assert.equal(topic.facts.length, 10);
  assert.ok(topic.sources && topic.sources.length >= 9);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  for (const fact of topic.facts) {
    assert.ok(fact.sourceUrls && fact.sourceUrls.length > 0, `missing Space & Technology claim source: ${fact.term}`);
    for (const sourceUrl of fact.sourceUrls) {
      assert.ok(topic.sources.some((source) => source.url === sourceUrl), `Space & Technology source not listed for ${fact.term}: ${sourceUrl}`);
    }
  }
  for (const source of topic.sources) {
    assert.ok(topic.facts.some((fact) => fact.sourceUrls?.includes(source.url)), `unused Space & Technology reference: ${source.url}`);
  }
  for (const host of ["science.nasa.gov", "spaceplace.nasa.gov", "gps.gov", "csrc.nist.gov", "consumer.ftc.gov"]) {
    assert.ok(topic.sources.some((source) => source.url.includes(host)), `missing Space & Technology source host: ${host}`);
  }
});

test("Environment and Climate facts have claim-level sources mapped to the topic bibliography", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "environment-climate");
  assert.ok(topic);
  assert.equal(topic.facts.length, 10);
  assert.match(topic.facts.find((fact) => fact.term === "Renewable energy")?.detail ?? "", /geothermal heat and biomass/);
  assert.ok(topic.sources && topic.sources.length >= 10);
  assert.ok(topic.sources.every((source) => source.label.length > 10 && source.url.startsWith("https://")));
  for (const fact of topic.facts) {
    assert.ok(fact.sourceUrls && fact.sourceUrls.length > 0, `missing Environment claim source: ${fact.term}`);
    for (const sourceUrl of fact.sourceUrls) {
      assert.ok(topic.sources.some((source) => source.url === sourceUrl), `Environment source not listed for ${fact.term}: ${sourceUrl}`);
    }
  }
  for (const source of topic.sources) {
    assert.ok(topic.facts.some((fact) => fact.sourceUrls?.includes(source.url)), `unused Environment reference: ${source.url}`);
  }
  for (const host of ["noaa.gov", "science.nasa.gov", "ipcc.ch", "ipbes.net", "fao.org", "usgs.gov", "unep.org"]) {
    assert.ok(topic.sources.some((source) => source.url.includes(host)), `missing Environment source host: ${host}`);
  }
});


test("ICT, Science, Space and Environment Atlas drills each contain ten unique, valid questions", () => {
  const expectedTopics = ["digital-literacy", "science", "space-technology", "environment-climate"];
  for (const slug of expectedTopics) {
    const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === slug);
    assert.ok(topic, `missing topic: ${slug}`);
    assert.equal(topic.questions.length, 10, `${slug} should contain ten practice questions`);
    const stems = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
    assert.equal(new Set(stems).size, stems.length, `${slug} has duplicate question stems`);
    for (const [index, question] of topic.questions.entries()) {
      const label = `${slug} question ${index + 1}`;
      assert.equal(question.options.length, 4, label);
      assert.ok(question.options.every((option) => option.trim().length > 0), label);
      assert.equal(new Set(question.options).size, 4, `${label}: duplicate options`);
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4, label);
      assert.ok(question.explanation.trim().length > 15, label);
    }
  }

  const expectedAnswers: [string, string, string][] = [
    ["digital-literacy", "What is the main purpose of DNS?", "Translating domain names into information used to locate internet services"],
    ["digital-literacy", "Which option is an example of multi-factor authentication?", "A password and a fingerprint"],
    ["science", "A carbon dioxide molecule contains:", "One carbon atom and two oxygen atoms"],
    ["science", "How many chambers does the human heart have?", "Four"],
    ["space-technology", "Earth completes one orbit around the Sun in approximately:", "365.25 days"],
    ["space-technology", "Cloud computing provides:", "On-demand access over a network to shared computing resources"],
    ["environment-climate", "Climate averages are commonly assessed over a period of about:", "30 years"],
    ["environment-climate", "Deforestation means:", "Converting forest land to another land use"],
  ];
  for (const [slug, stem, answer] of expectedAnswers) {
    const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === slug);
    const question = topic?.questions.find((item) => item.question === stem);
    assert.ok(question, `missing curated question: ${stem}`);
    assert.equal(question.options[question.answer], answer, stem);
  }
});

test("Pakistan Affairs, civics, Pakistan Movement and international relations Atlas drills are expanded and validated", () => {
  const expected = [
    ["pakistan-affairs", 18],
    ["pakistan-civics", 17],
    ["pakistan-history-foundations", 15],
    ["international-relations-foundations", 17],
  ] as const;
  for (const [slug, count] of expected) {
    const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === slug);
    assert.ok(topic, `missing topic: ${slug}`);
    assert.equal(topic.questions.length, count, `${slug} question count`);
    const stems = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
    assert.equal(new Set(stems).size, stems.length, `${slug} duplicate stems`);
    for (const [index, question] of topic.questions.entries()) {
      assert.equal(question.options.length, 4, `${slug} question ${index + 1}`);
      assert.ok(question.options.every((option) => option.trim().length > 0), `${slug} empty option`);
      assert.equal(new Set(question.options).size, 4, `${slug} duplicate options`);
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4, `${slug} invalid answer`);
      assert.ok(question.explanation.trim().length > 15, `${slug} weak explanation`);
    }
  }

  const curated: [string, string, string][] = [
    ["pakistan-affairs", "The Indus River ultimately drains into which sea?", "Arabian Sea"],
    ["pakistan-affairs", "The Panjnad River joins the Indus near:", "Mithankot"],
    ["pakistan-civics", "Which constitutional article guarantees the right to a fair trial and due process?", "Article 10A"],
    ["pakistan-civics", "Article 9 of the Constitution protects a person's:", "Life and liberty"],
    ["pakistan-civics", "Which article recognises citizens' right to form associations or unions?", "Article 17"],
    ["pakistan-history-foundations", "The Aligarh Movement is most closely associated with:", "Sir Syed Ahmad Khan"],
    ["pakistan-history-foundations", "In which year did Muhammad Ali Jinnah present his Fourteen Points?", "1929"],
    ["pakistan-history-foundations", "The Cabinet Mission Plan was presented in:", "1946"],
    ["international-relations-foundations", "A written agreement between states governed by international law is generally called a:", "Treaty"],
    ["international-relations-foundations", "Which UN organ includes representatives of all UN Member States?", "General Assembly"],
    ["international-relations-foundations", "Which term describes the influence of geography, location and resources on international relations?", "Geopolitics"],
  ];
  for (const [slug, stem, answer] of curated) {
    const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === slug);
    const question = topic?.questions.find((item) => item.question === stem);
    assert.ok(question, `missing curated question: ${stem}`);
    assert.equal(question.options[question.answer], answer, stem);
  }

  const civics = KNOWLEDGE_TOPICS.find((item) => item.slug === "pakistan-civics");
  assert.ok(civics);
  for (const term of ["Article 9", "Article 10A", "Article 17"]) {
    assert.ok(civics.facts.some((fact) => fact.term === term), `missing constitutional fact: ${term}`);
  }
  for (const term of ["Article 9", "Article 10A", "Article 17"]) {
    const fact = civics.facts.find((item) => item.term === term);
    assert.ok(fact?.sourceUrls?.some((url) => url === civics.sources?.[0]?.url), `missing official Constitution source for ${term}`);
  }
});

test("English and mathematics Atlas topic expands with non-duplicated foundational drills", () => {
  const topic = KNOWLEDGE_TOPICS.find((item) => item.slug === "english-maths");
  assert.ok(topic);
  assert.equal(topic.questions.length, 25);
  const grammarTerms = topic.facts.map((fact) => fact.term.toLowerCase());
  for (const term of ["present perfect", "past continuous", "articles", "pronoun agreement", "adjective and adverb", "conditional sentences"]) {
    assert.ok(grammarTerms.includes(term), "missing English grammar fact: " + term);
  }
  const stems = topic.questions.map((question) => question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(stems).size, stems.length);
  for (const [index, question] of topic.questions.entries()) {
    assert.equal(question.options.length, 4, `question ${index + 1} options`);
    assert.equal(new Set(question.options).size, 4, `question ${index + 1} distinct options`);
    assert.ok(question.options.every((option) => option.trim().length > 0));
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4);
    assert.ok(question.explanation.trim().length > 15);
  }
  const curated: [string, string][] = [
    ["Evaluate using the standard order of operations: 18 − 2 × 5.", "8"],
    ["What is the highest common factor of 24 and 36?", "12"],
    ["What is the principal square root of 196?", "14"],
    ["Convert 2.5 kilometres into metres.", "2,500 m"],
    ["What is the next term in the arithmetic sequence 4, 9, 14, 19, ...?", "24"],
    ["Choose the sentence in the active voice.", "Amina prepared the report."],
    ["Choose the sentence that correctly uses the present perfect.", "She has completed the assignment."],
    ["Choose the correct past continuous sentence.", "They were waiting for the bus."],
    ["Select the correct article: 'She is ___ honest student.'", "an"],
    ["In the sentence 'The careful driver responded calmly,' which word is an adverb?", "calmly"],
    ["Choose the correct conjunction: 'I revised carefully, ___ I wanted to improve my result.'", "because"],
    ["Choose the correct preposition: 'The students are interested ___ science.'", "in"],
  ];
  for (const [stem, answer] of curated) {
    const question: (typeof topic.questions)[number] | undefined = topic.questions.find((item) => item.question === stem);
    assert.ok(question, `missing curated question: ${stem}`);
    assert.equal(question.options[question.answer], answer, stem);
  }
});


test("reasoning lab teaches non-verbal question types with original visual walkthroughs", () => {
  const course = COURSE_CURRICULA.find((item) => item.slug === "reasoning-lab");
  assert.ok(course);
  const visualLessons = course.lessons.filter((lesson) => lesson.visual);
  assert.ok(visualLessons.length >= 7, "non-verbal lessons should include multiple guided visuals");
  const keys = new Set(course.lessons.map((lesson) => lesson.key));
  for (const key of ["visual-scan", "shape-series", "figure-matrices", "rotation-reflection", "mirror-images", "paper-folding", "odd-figure", "spatial-cubes"]) {
    assert.ok(keys.has(key), `missing non-verbal lesson: ${key}`);
  }
  for (const lesson of visualLessons) {
    assert.equal(lesson.practiceKind, "nonverbal", lesson.key);
    assert.ok(lesson.points.length >= 4, lesson.key);
  }
});
