import test from "node:test";
import assert from "node:assert/strict";
import { COURSE_CURRICULA, KNOWLEDGE_TOPICS } from "./academy.ts";
import { CHAPTERS } from "./manual.ts";
import { ENGLISH, GK, KINDS, MATHS, NONVERBAL, SCIENCE, SRT, TAT, VERBAL, WAT } from "./bank.ts";
import { CURRICULUM_NODES, curriculumForTrack, curriculumNodeById } from "./curriculum.ts";
import { buildPlanDays } from "./plans.ts";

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
});


test("expandable curriculum registry maps existing content without duplicate identifiers", () => {
  assert.equal(CURRICULUM_NODES.length, COURSE_CURRICULA.length + KNOWLEDGE_TOPICS.length + CHAPTERS.length + 1);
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
  assert.equal(seven.length, 7);
  assert.equal(fourteen.length, 14);
  assert.equal(thirty.length, 30);
  assert.deepEqual(seven, fourteen.slice(0, 7));
  assert.deepEqual(fourteen, thirty.slice(0, 14));
  assert.equal(new Set(thirty.map((day) => day.title)).size, 30);
  const keys = thirty.flatMap((day) => day.tasks.map((item) => item.key));
  assert.equal(new Set(keys).size, keys.length);
  assert.ok(thirty.every((day) => day.tasks.length >= 2 && day.tasks.every((item) => item.minutes > 0 && item.href.startsWith("/"))));
});
