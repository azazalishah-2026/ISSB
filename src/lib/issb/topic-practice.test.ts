import test from "node:test";
import assert from "node:assert/strict";
import { getPracticeQuestionCount, getPracticeTopics, getTopicFilteredQuestions, getQuestionsByIds } from "./topic-practice.ts";

test("topic lists are unique, sorted and limited to available question banks", () => {
  const topics = getPracticeTopics("english");
  assert.ok(topics.length > 0);
  assert.deepEqual(topics, [...new Set(topics)].sort((a, b) => a.localeCompare(b)));
  assert.deepEqual(getPracticeTopics("wat"), []);
});

test("selected topics return only matching questions", () => {
  const topic = getPracticeTopics("verbal")[0]!;
  const questions = getTopicFilteredQuestions("verbal", topic);
  assert.ok(questions && questions.length > 0);
  assert.ok(questions.every((question) => question.topic === topic));
});

test("missing and unknown topic filters fail safely", () => {
  assert.equal(getTopicFilteredQuestions("english"), undefined);
  assert.deepEqual(getTopicFilteredQuestions("english", "not-a-real-topic"), []);
  assert.deepEqual(getTopicFilteredQuestions("wat", "not-a-real-topic"), []);
});

test("ICT topic lists and focused drills use only the dedicated ICT bank", async () => {
  const { ICT } = await import("../../data/bank.ts");
  const topics = getPracticeTopics("ict");
  assert.ok(topics.length >= 5);
  assert.deepEqual(topics, [...new Set(topics)].sort((a, b) => a.localeCompare(b)));
  const questions = getTopicFilteredQuestions("ict", "Cyber safety");
  assert.ok(questions && questions.length >= 2);
  assert.ok(questions.every((question) => question.topic === "Cyber safety"));
  assert.equal(questions.length, ICT.filter((question) => question.topic === "Cyber safety").length);
  assert.deepEqual(getTopicFilteredQuestions("ict", "not-a-real-topic"), []);
});


test("question counts reflect the selected bank and topic without leaking across subjects", () => {
  const englishCount = getPracticeQuestionCount("english");
  assert.ok(englishCount > 0);
  assert.equal(englishCount, getTopicFilteredQuestions("english")?.length ?? englishCount);
  const cyberSafetyCount = getPracticeQuestionCount("ict", "Cyber safety");
  assert.ok(cyberSafetyCount >= 2);
  assert.equal(cyberSafetyCount, getTopicFilteredQuestions("ict", "Cyber safety")?.length);
  assert.equal(getPracticeQuestionCount("ict", "not-a-real-topic"), 0);
  assert.equal(getPracticeQuestionCount("wat"), 0);
});

test("question ID retry lookup is restricted to the requested subject and bounded IDs", async () => {
  const { VERBAL, NONVERBAL } = await import("../../data/bank.ts");
  const target = VERBAL[0]!;
  assert.ok(target.id);
  assert.deepEqual(getQuestionsByIds("verbal", [target.id!, "invalid", target.id!]), [target]);
  assert.deepEqual(getQuestionsByIds("nonverbal", [target.id!]), []);
  assert.deepEqual(getQuestionsByIds("wat", [target.id!]), []);
  assert.ok(NONVERBAL.length > 0);
});
