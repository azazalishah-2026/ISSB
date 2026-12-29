import test from "node:test";
import assert from "node:assert/strict";
import {
  CURRICULUM_NODES,
  curriculumForTrack,
  curriculumNodeById,
  knowledgeTopicBySlug,
} from "./curriculum.ts";
import { getPracticeTopics } from "../lib/issb/topic-practice.ts";

test("curriculum registry has unique stable node IDs and complete navigation metadata", () => {
  const ids = CURRICULUM_NODES.map((node) => node.id);
  assert.ok(ids.length > 0);
  assert.equal(new Set(ids).size, ids.length, "curriculum node IDs must be unique");

  for (const node of CURRICULUM_NODES) {
    assert.ok(node.id.trim().length > 3, node.id);
    assert.ok(node.title.trim().length > 1, node.id);
    assert.ok(node.sourceSlug.trim().length > 1, node.id);
    assert.ok(node.route.startsWith("/"), node.id);
    assert.ok(node.tracks.length > 0, node.id);
    assert.ok(node.tracks.every((track) => track === "issb" || track === "css"), node.id);
    assert.ok(node.sourceCount >= 0, node.id);
    assert.ok(node.status === "needs-review" || node.status === "source-checked", node.id);
    assert.equal(curriculumNodeById(node.id)?.id, node.id);
  }
});

test("ISSB and CSS curriculum mappings remain distinct while sharing foundational knowledge", () => {
  const issb = curriculumForTrack("issb");
  const css = curriculumForTrack("css");
  assert.ok(issb.length > 0);
  assert.ok(css.length > 0);
  assert.ok(issb.some((node) => node.sourceKind === "course"), "ISSB should include ISSB courses");
  assert.ok(!css.some((node) => node.sourceKind === "course"), "CSS must not inherit ISSB-only courses");
  assert.ok(css.some((node) => node.sourceKind === "knowledge"), "CSS should include shared knowledge topics");
  assert.ok(css.every((node) => node.tracks.includes("css")));
  const practice = CURRICULUM_NODES.filter((node) => node.sourceKind === "practice");
  assert.ok(practice.length > 0, "practice topics should be represented in the curriculum");
  assert.ok(practice.every((node) => node.sourceCount > 0 && node.route === "/practice"));
  assert.ok(practice.every((node) => node.tracks.length === 1 && node.tracks[0] === "issb"), "CSS practice mapping stays locked until its release gate");
  for (const kind of ["verbal", "nonverbal", "gk", "english", "maths", "science", "ict"] as const) {
    for (const topic of getPracticeTopics(kind)) {
      assert.ok(practice.some((node) => node.sourceSlug === `${kind}:${topic}`), `missing curriculum practice node: ${kind}:${topic}`);
    }
  }


  assert.ok(issb.every((node) => node.tracks.includes("issb")));
});

test("knowledge topic lookup resolves registry-backed knowledge slugs", () => {
  const nodes = CURRICULUM_NODES.filter((node) => node.sourceKind === "knowledge");
  assert.ok(nodes.length > 0);
  for (const node of nodes) {
    const topic = knowledgeTopicBySlug(node.sourceSlug);
    assert.ok(topic, node.sourceSlug);
    assert.equal(topic.slug, node.sourceSlug);
  }
});
