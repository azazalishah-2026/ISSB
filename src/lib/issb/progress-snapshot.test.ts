import test from "node:test";
import assert from "node:assert/strict";
import { loadProgressSnapshot } from "./progress-snapshot.ts";

const emptyLoaders = {
  attempts: async () => [],
  activity: async () => [],
  piq: async () => ({ payload: "" }),
  plan: async () => null,
  courses: async () => [],
};

test("progress snapshot returns all sections when every source succeeds", async () => {
  const snapshot = await loadProgressSnapshot(emptyLoaders);
  assert.deepEqual(snapshot, {
    attempts: [], activity: [], piq: { payload: "" }, plan: null, courses: [], errors: [],
  });
});

test("one unavailable section does not discard successful progress sections", async () => {
  const snapshot = await loadProgressSnapshot({
    ...emptyLoaders,
    attempts: async () => { throw new Error("temporary database issue"); },
    activity: async () => [{ id: 1, activityType: "walk", durationMinutes: 20, note: "", createdAt: "2026-12-31" }],
    piq: async () => ({ payload: "saved reflection" }),
  });
  assert.equal(snapshot.attempts.length, 0);
  assert.equal(snapshot.activity.length, 1);
  assert.equal(snapshot.piq.payload, "saved reflection");
  assert.deepEqual(snapshot.errors, ["practice attempts"]);
  assert.equal(snapshot.plan, null);
});

test("multiple failures are isolated and identified by section", async () => {
  const snapshot = await loadProgressSnapshot({
    ...emptyLoaders,
    activity: async () => { throw new Error("offline"); },
    courses: async () => { throw new Error("timeout"); },
  });
  assert.deepEqual(snapshot.errors, ["activity log", "courses"]);
  assert.deepEqual(snapshot.attempts, []);
  assert.deepEqual(snapshot.courses, []);
});
