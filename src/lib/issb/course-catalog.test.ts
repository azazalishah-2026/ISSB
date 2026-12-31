import test from "node:test";
import assert from "node:assert/strict";
import { loadCourseCatalog } from "./course-catalog.ts";

const sample = {
  id: 1, slug: "issb-foundations", title: "ISSB Foundations", description: "Core preparation",
  level: "Foundation", selfEnroll: true, enrolled: false, assignedBy: null,
};

test("course catalog returns published courses when loading succeeds", async () => {
  const result = await loadCourseCatalog(async () => [sample]);
  assert.deepEqual(result, { courses: [sample], error: "" });
});

test("course catalog distinguishes a real empty catalog from a load failure", async () => {
  const empty = await loadCourseCatalog(async () => []);
  assert.deepEqual(empty, { courses: [], error: "" });
  const failed = await loadCourseCatalog(async () => { throw new Error("Temporary database issue"); });
  assert.deepEqual(failed, { courses: [], error: "Temporary database issue" });
});

test("course catalog provides a safe message for non-Error failures", async () => {
  const result = await loadCourseCatalog(async () => { throw "offline"; });
  assert.deepEqual(result, { courses: [], error: "Courses could not be loaded. Please retry." });
});
