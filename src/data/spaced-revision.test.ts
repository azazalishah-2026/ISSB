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


test("revision ratings produce bounded, progressively scheduled intervals", () => {
  const item = createRevisionItem({ id: "schedule", topic: "Ratios", now: "2026-12-27T00:00:00.000Z" })!;
  const again = scheduleRevision(item, "again", "2026-12-27T00:00:00.000Z");
  const hard = scheduleRevision(item, "hard", "2026-12-27T00:00:00.000Z");
  const good = scheduleRevision(item, "good", "2026-12-27T00:00:00.000Z");
  const easy = scheduleRevision(item, "easy", "2026-12-27T00:00:00.000Z");
  assert.equal(again.intervalDays, 1);
  assert.equal(hard.intervalDays, 2);
  assert.equal(good.intervalDays, 3);
  assert.equal(easy.intervalDays, 7);
  assert.equal(again.repetitions, 0);
  assert.equal(good.repetitions, 1);
  assert.equal(scheduleRevision({ ...item, intervalDays: 5000 }, "easy").intervalDays, 3650);
});

test("due queue is sorted without mutating saved items and rejects invalid clock values", async () => {
  const { dueRevisionItems, upcomingRevisionCount } = await import("./spaced-revision.ts");
  const late = { ...createRevisionItem({ id: "late", topic: "Late", now: "2026-12-27T00:00:00.000Z" })!, dueAt: "2026-12-30T00:00:00.000Z" };
  const early = { ...late, id: "early", dueAt: "2026-12-28T00:00:00.000Z" };
  const items = [late, early];
  assert.deepEqual(dueRevisionItems(items, "2026-12-29T00:00:00.000Z").map((item) => item.id), ["early"]);
  assert.deepEqual(items.map((item) => item.id), ["late", "early"]);
  assert.equal(upcomingRevisionCount(items, "invalid"), 0);
  assert.deepEqual(dueRevisionItems(items, "invalid"), []);
});

test("topic imports are case-insensitive, bounded and preserve existing entries", async () => {
  const { addRevisionTopics } = await import("./spaced-revision.ts");
  const existing = createRevisionItem({ id: "existing", topic: "World Geography", now: "2026-12-27T00:00:00.000Z" })!;
  const merged = addRevisionTopics([existing], ["world geography", "English grammar", "English grammar", "   "], "2026-12-27T00:00:00.000Z");
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, "existing");
  assert.equal(merged[1].topic, "English grammar");
  const full = Array.from({ length: 200 }, (_, index) => createRevisionItem({ id: `full-${index}`, topic: `Topic ${index}`, now: "2026-12-27T00:00:00.000Z" })!);
  assert.equal(addRevisionTopics(full, ["Overflow"], "2026-12-27T00:00:00.000Z").length, 200);
});
