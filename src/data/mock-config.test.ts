import test from "node:test";
import assert from "node:assert/strict";
import { getMockConfig } from "./mock-config.ts";

test("mixed mock levels have the intended section balance and totals", () => {
  assert.deepEqual(getMockConfig("foundation"), {
    verbal: 3, nonverbal: 3, gk: 2, science: 2, maths: 2, wat: 3, srt: 2,
    timeMultiplier: 1.25, totalTasks: 17,
  });
  assert.deepEqual(getMockConfig("intermediate"), {
    verbal: 4, nonverbal: 4, gk: 3, science: 2, maths: 3, wat: 4, srt: 2,
    timeMultiplier: 1, totalTasks: 22,
  });
  assert.deepEqual(getMockConfig("advanced"), {
    verbal: 5, nonverbal: 5, gk: 4, science: 3, maths: 4, wat: 5, srt: 3,
    timeMultiplier: 0.85, totalTasks: 29,
  });
});

test("mixed mock section counts add up to each advertised task total", () => {
  for (const level of ["foundation", "intermediate", "advanced"] as const) {
    const config = getMockConfig(level);
    const total = config.verbal + config.nonverbal + config.gk + config.science + config.maths + config.wat + config.srt;
    assert.equal(total, config.totalTasks, level);
  }
});

test("difficulty timing multipliers progress from more time to tighter time", () => {
  assert.ok(getMockConfig("foundation").timeMultiplier > getMockConfig("intermediate").timeMultiplier);
  assert.ok(getMockConfig("intermediate").timeMultiplier > getMockConfig("advanced").timeMultiplier);
});
