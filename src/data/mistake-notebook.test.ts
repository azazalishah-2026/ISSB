import test from "node:test";
import assert from "node:assert/strict";
import { createMistakeNote, filterMistakeNotes } from "./mistake-notebook.ts";
const notes = [
  createMistakeNote({ id: "a", topic: "Articles", prompt: "Q1", correction: "C1", createdAt: "2026-12-27T00:00:00.000Z" })!,
  { ...createMistakeNote({ id: "b", topic: "Articles", prompt: "Q2", correction: "C2", createdAt: "2026-12-26T00:00:00.000Z" })!, reviewed: true },
  createMistakeNote({ id: "c", topic: "Ratios", prompt: "Q3", correction: "C3", createdAt: "2026-12-25T00:00:00.000Z" })!,
];
test("filters topics case-insensitively", () => assert.deepEqual(filterMistakeNotes(notes, "articles").map((n) => n.id), ["a", "b"]));
test("filters review state without mutating saved notes", () => {
  assert.deepEqual(filterMistakeNotes(notes, "", "needs-review").map((n) => n.id), ["a", "c"]);
  assert.deepEqual(filterMistakeNotes(notes, "", "reviewed").map((n) => n.id), ["b"]);
  assert.equal(notes.length, 3);
});
test("combines filters and safely returns no match for unknown topics", () => {
  assert.deepEqual(filterMistakeNotes(notes, "Articles", "reviewed").map((n) => n.id), ["b"]);
  assert.deepEqual(filterMistakeNotes(notes, "Unknown"), []);
});
