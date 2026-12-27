import test from "node:test";
import assert from "node:assert/strict";
import { addRevisionMistakes, createRevisionItem, parseRevisionItems, scheduleRevision, serializeRevisionItems } from "./spaced-revision.ts";

const mistakes = [
  { id: "mistake-1", topic: "English — articles", prompt: "Choose the correct article.", correction: "Use an before a vowel sound." },
  { id: "mistake-2", topic: "English — articles", prompt: "Correct the sentence.", correction: "Use the definite article for a specific noun." },
];

test("imports each mistake as an individual card, including prompt and correction", () => {
  const imported = addRevisionMistakes([], mistakes, "2026-12-27T00:00:00.000Z");
  assert.equal(imported.length, 2);
  assert.notEqual(imported[0].id, imported[1].id);
  assert.equal(imported[0].sourceMistakeId, "mistake-1");
  assert.equal(imported[0].prompt, mistakes[0].prompt);
  assert.equal(imported[0].correction, mistakes[0].correction);
});

test("re-import is idempotent and preserves an existing review schedule", () => {
  const first = addRevisionMistakes([], mistakes, "2026-12-27T00:00:00.000Z");
  const reviewed = first.map((item) => item.sourceMistakeId === "mistake-1"
    ? scheduleRevision(item, "good", "2026-12-27T00:00:00.000Z")
    : item);
  const again = addRevisionMistakes(reviewed, mistakes, "2026-12-28T00:00:00.000Z");
  assert.equal(again.length, 2);
  assert.equal(again.find((item) => item.sourceMistakeId === "mistake-1")?.dueAt, reviewed[0].dueAt);
});

test("legacy revision entries remain valid and bounded malformed mistake cards are rejected", () => {
  const legacy = createRevisionItem({ id: "legacy", topic: "Pakistan geography", now: "2026-12-27T00:00:00.000Z" })!;
  const imported = addRevisionMistakes([legacy], [{ id: "bad", topic: "Topic", prompt: "", correction: "Answer" }], "2026-12-27T00:00:00.000Z");
  assert.equal(imported.length, 1);
  const restored = parseRevisionItems(serializeRevisionItems(imported));
  assert.deepEqual(restored, imported);
});
