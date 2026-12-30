import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import test from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(join(root, "src/lib/issb/api.ts"), "utf8");

// This is the only intentionally public server function: it exposes a
// username-availability boolean for the registration/profile flow, not profile
// contents or learner records. Keep the exception explicit and reviewable.
const publicServerFunctions = new Set(["checkUsernameAvailable"]);

function serverFunctionBlocks(text) {
  const matches = [...text.matchAll(/^export const (\w+) = createServerFn\(/gm)];
  return matches.map((match, index) => {
    const start = match.index ?? 0;
    const end = matches[index + 1]?.index ?? text.length;
    return { name: match[1], body: text.slice(start, end) };
  });
}

test("every private ISSB server function requires verified authentication middleware", () => {
  const functions = serverFunctionBlocks(source);
  assert.ok(functions.length > 0, "expected to find exported createServerFn handlers");

  const missing = functions
    .filter(({ name, body }) => !publicServerFunctions.has(name) && !/\.middleware\(\[authMiddleware\]\)/.test(body))
    .map(({ name }) => name);

  assert.deepEqual(
    missing,
    [],
    `Private server functions missing authMiddleware: ${missing.join(", ")}`,
  );
});

test("the public username availability exception remains non-sensitive", () => {
  const entry = serverFunctionBlocks(source).find(({ name }) => name === "checkUsernameAvailable");
  assert.ok(entry, "public username availability handler must exist");
  assert.match(entry.body, /select user_id from profiles where lower\(username\) = lower\(\$\{username\}\) limit 1/i);
  assert.doesNotMatch(entry.body, /select\\s+\\*/i);
  assert.match(entry.body, /available: rows.length === 0/);
});

test("learner-owned records are explicitly scoped to the verified session user", () => {
  const functions = new Map(serverFunctionBlocks(source).map(({ name, body }) => [name, body]));
  const learnerDataFunctions = [
    "saveAttempt", "listAttempts", "savePhysical", "listPhysical",
    "savePiq", "getPiq", "getStudyPlan", "saveStudyPlan",
    "listPlanCheckins", "setPlanCheckin", "listCourses", "enrollCourse",
    "listCourseProgress", "setCourseLessonProgress", "submitFeedback",
    "listMyFeedback",
  ];

  for (const name of learnerDataFunctions) {
    const body = functions.get(name);
    assert.ok(body, `expected learner data handler ${name}`);
    assert.match(
      body,
      /\$\{context\.userId\}/,
      `${name} must bind the verified session user ID in its database operation`,
    );
  }
});
