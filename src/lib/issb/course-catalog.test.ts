import test from "node:test";
import assert from "node:assert/strict";
import { COURSE_CATALOG_ERROR, COURSE_ENROLLMENT_ERROR, getCourseEnrollmentError, loadCourseCatalog } from "./course-catalog.ts";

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
  const failed = await loadCourseCatalog(async () => { throw new Error("postgres://private-host/password"); });
  assert.deepEqual(failed, { courses: [], error: COURSE_CATALOG_ERROR });
  assert.equal(failed.error.includes("private-host"), false);
});

test("catalog failure uses the same safe message for non-Error failures", async () => {
  const result = await loadCourseCatalog(async () => { throw "offline"; });
  assert.deepEqual(result, { courses: [], error: COURSE_CATALOG_ERROR });
});

test("enrollment exposes only the known owner-assignment rule", () => {
  assert.equal(getCourseEnrollmentError(new Error("This course requires an owner assignment.")), "This course requires an owner assignment.");
  assert.equal(getCourseEnrollmentError(new Error("SQLSTATE 08006: internal database endpoint")), COURSE_ENROLLMENT_ERROR);
  assert.equal(getCourseEnrollmentError("unexpected failure"), COURSE_ENROLLMENT_ERROR);
});
