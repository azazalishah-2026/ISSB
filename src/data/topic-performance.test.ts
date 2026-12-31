import test from "node:test";
import assert from "node:assert/strict";
import { buildTopicPerformance, getIncorrectQuestionIds } from "./topic-performance.ts";
import type { Attempt } from "@/lib/issb/api";

const attempt = (id: number, score: number, detail: string, kind = "verbal"): Attempt => ({
  id, kind, score, total: 2, detail, createdAt: "2026-12-31T00:00:00Z",
});

test("builds topic averages and retains only latest outcomes per question", () => {
  const rows = [
    attempt(3, 50, "topic:Analogies\\nquestion_results:verbal:abc:incorrect,verbal:def:correct"),
    attempt(2, 60, "topic:Analogies\\nquestion_results:verbal:abc:correct"),
    attempt(1, 80, "topic:Directions\\nquestion_results:verbal:xyz:timeout"),
  ];
  const result = buildTopicPerformance(rows);
  assert.deepEqual(result.map(({ topic, attempts, averageScore, latestScore, incorrectQuestionIds }) => ({
    topic, attempts, averageScore, latestScore, incorrectQuestionIds,
  })), [
    { topic: "Analogies", attempts: 2, averageScore: 55, latestScore: 50, incorrectQuestionIds: ["verbal:abc"] },
    { topic: "Directions", attempts: 1, averageScore: 80, latestScore: 80, incorrectQuestionIds: ["verbal:xyz"] },
  ]);
});

test("retry queue excludes questions answered correctly most recently", () => {
  const rows = [
    attempt(3, 50, "topic:Analogies\\nquestion_results:verbal:abc:incorrect,verbal:def:timeout"),
    attempt(2, 90, "topic:Analogies\\nquestion_results:verbal:abc:correct"),
  ];
  assert.deepEqual(getIncorrectQuestionIds(rows, "verbal", "Analogies"), ["verbal:abc", "verbal:def"]);
});

test("ignores malformed details, unknown outcomes and other topics", () => {
  const rows = [
    attempt(2, 40, "topic:Analogies\\nquestion_results:bad:incorrect,verbal:abc:unknown"),
    attempt(1, 20, "topic:Ratios\\nquestion_results:verbal:def:incorrect"),
  ];
  assert.deepEqual(buildTopicPerformance(rows).map((item) => item.topic), ["Analogies", "Ratios"]);
  assert.deepEqual(getIncorrectQuestionIds(rows, "verbal", "Analogies"), []);
});
