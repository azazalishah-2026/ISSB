import test from "node:test";
import assert from "node:assert/strict";
import { buildLearnerDataExport } from "./data-export.ts";

test("learner export is versioned and includes account learning records", () => {
  const result = buildLearnerDataExport({
    generatedAt: "2027-01-01T00:00:00.000Z",
    profile: { email: "learner@example.test", username: "learner_1", fullName: "Learner", city: null, service: "Army" },
    attempts: [{ id: 1, kind: "english", score: 80, total: 10, detail: "topic:grammar", createdAt: "2026-12-31" }],
    activity: [{ id: 2, activityType: "walk", durationMinutes: 20, note: "", createdAt: "2026-12-31" }],
    piq: { payload: "{\"education\":\"Science\"}" },
    plan: { code: "14-day", title: "14-day guided plan", startDate: "2026-12-20", days: 14 },
    planCheckins: [{ dayNumber: 1, taskKey: "english-basics", completed: true }],
    courses: [],
    courseProgress: {},
    feedback: [{ id: 3, category: "idea", message: "Add a lesson", status: "open", created_at: "2026-12-30" }],
    localLearning: { mistakeNotebook: [{ id: "m1" }], spacedRevision: [], biodataPractice: { education: "School" } },
    unavailableSections: ["course progress: course-a", "course progress: course-a"],
  });
  assert.equal(result.format, "issb-learner-data-export");
  assert.equal(result.version, 1);
  assert.equal(result.practice.attempts.length, 1);
  assert.equal(result.personalReflection.payload, "{\"education\":\"Science\"}");
  assert.deepEqual(result.studyPlan.checkins[0], { dayNumber: 1, taskKey: "english-basics", completed: true });
  assert.deepEqual(result.unavailableSections, ["course progress: course-a"]);
  assert.ok(result.limitations.some((item) => item.includes("passwords")));
});

test("learner export discloses when bounded API result sets may be truncated", () => {
  const result = buildLearnerDataExport({
    generatedAt: "2027-01-01T00:00:00.000Z",
    profile: { email: null, username: null, fullName: null, city: null, service: null },
    attempts: Array.from({ length: 100 }, (_, id) => ({ id, kind: "english", score: 50, total: 10, detail: "", createdAt: "" })),
    activity: Array.from({ length: 40 }, (_, id) => ({ id, activityType: "other", durationMinutes: 0, note: "", createdAt: "" })),
    piq: { payload: "" }, plan: null, planCheckins: [], courses: [], courseProgress: {}, feedback: [],
    localLearning: { mistakeNotebook: null, spacedRevision: null, biodataPractice: null }, unavailableSections: [],
  });
  assert.equal(result.practice.mayBeTruncated, true);
  assert.equal(result.activity.mayBeTruncated, true);
  assert.equal(result.feedback.mayBeTruncated, false);
});
