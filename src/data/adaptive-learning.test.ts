import test from "node:test";
import assert from "node:assert/strict";
import { buildAdaptiveRecommendations } from "./adaptive-learning.ts";

test("recommends a focused topic after repeated low scores", () => {
  const rows = [
    { kind: "english", score: 40, detail: "topic:Articles\\nReview articles" },
    { kind: "english", score: 60, detail: "topic:Articles\\nReview articles" },
  ];
  const result = buildAdaptiveRecommendations(rows, 10);
  const topic = result.find((item) => item.topic === "Articles");
  assert.ok(topic);
  assert.equal(topic.averageScore, 50);
  assert.match(topic.href, /topic=Articles/);
});

test("keeps legacy attempts and ignores malformed topic metadata", () => {
  const result = buildAdaptiveRecommendations([
    { kind: "verbal", score: 80 },
    { kind: "english", score: 150, detail: "topic:Articles" },
    { kind: "english", score: 20, detail: "topic:\\n" },
  ], 10);
  assert.ok(result.some((item) => item.kind === "verbal" && !item.topic));
  assert.ok(!result.some((item) => item.topic));
});
