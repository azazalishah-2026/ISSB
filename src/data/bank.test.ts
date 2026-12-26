import test from "node:test";
import assert from "node:assert/strict";
import {
  COMMAND,
  ENGLISH,
  GPE,
  GK,
  INTERVIEW,
  LECTURETTE,
  MATHS,
  NONVERBAL,
  SCIENCE,
  VERBAL,
  type Mcq,
} from "./bank.ts";

const multipleChoiceBanks: [string, Mcq[]][] = [
  ["verbal", VERBAL],
  ["nonverbal", NONVERBAL],
  ["general knowledge", GK],
  ["English", ENGLISH],
  ["mathematics", MATHS],
  ["science", SCIENCE],
];

test("every MCQ has four distinct options and a valid explained answer", () => {
  for (const [bankName, questions] of multipleChoiceBanks) {
    assert.ok(questions.length > 0, bankName);
    for (const [index, question] of questions.entries()) {
      const label = `${bankName} question ${index + 1}`;
      assert.ok(question.q.trim().length > 8, label);
      assert.equal(question.options.length, 4, label);
      assert.ok(question.options.every((option) => option.trim().length > 0), label);
      assert.equal(new Set(question.options).size, 4, `${label}: duplicate options`);
      assert.ok(Number.isInteger(question.answer), label);
      assert.ok(question.answer >= 0 && question.answer < question.options.length, label);
      assert.ok(question.why.trim().length > 10, label);
    }
  }
});

test("scenario and interview prompts contain usable instructions", () => {
  for (const [name, items] of [
    ["group planning", GPE],
    ["command", COMMAND],
    ["interview", INTERVIEW],
    ["lecturette", LECTURETTE],
  ] as const) {
    assert.ok(items.length > 0, name);
    for (const [index, item] of items.entries()) {
      const label = `${name} prompt ${index + 1}`;
      assert.ok(item.title.trim().length > 2, label);
      assert.ok(item.prompt.trim().length > 10, label);
      assert.ok(item.teach.trim().length > 15, label);
    }
  }
});
