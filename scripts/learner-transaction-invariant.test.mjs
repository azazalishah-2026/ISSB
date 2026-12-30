import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const api = await readFile(new URL("../src/lib/issb/api.ts", import.meta.url), "utf8");
const db = await readFile(new URL("../src/lib/db.ts", import.meta.url), "utf8");
const transaction = await readFile(new URL("../src/lib/db-transaction.ts", import.meta.url), "utf8");
const migration0003 = await readFile(new URL("../migrations/0003_academy_accounts_courses.sql", import.meta.url), "utf8");

const learnerHandlers = [
  "getMe",
  "saveProfile",
  "saveAttempt",
  "listAttempts",
  "savePhysical",
  "listPhysical",
  "savePiq",
  "getPiq",
  "getStudyPlan",
  "saveStudyPlan",
  "listPlanCheckins",
  "setPlanCheckin",
  "listCourses",
  "enrollCourse",
  "listCourseProgress",
  "setCourseLessonProgress",
  "submitFeedback",
  "listMyFeedback",
  "getFeatureControls",
  "reviewWithCoach",
];

function exportedBlock(source, name) {
  const marker = `export const ${name} =`;
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, `missing exported handler ${name}`);
  const nextConst = source.indexOf("\nexport const ", start + marker.length);
  const nextType = source.indexOf("\nexport type ", start + marker.length);
  const candidates = [nextConst, nextType].filter((index) => index !== -1);
  const end = candidates.length ? Math.min(...candidates) : source.length;
  return source.slice(start, end);
}

test("learner-owned ISSB handlers use verified auth and transaction-bound SQL", () => {
  for (const name of learnerHandlers) {
    const block = exportedBlock(api, name);
    assert.match(block, /\.middleware\(\[authMiddleware\]\)/, `${name} must require verified session middleware`);
    assert.match(block, /withLearnerSql\(context\.userId,/, `${name} must use the verified user id transaction`);
    assert.doesNotMatch(block, /\bgetSql\(\)/, `${name} must not escape to the shared pool`);
    assert.doesNotMatch(block, /await assertActive\(context\.userId/, `${name} must run account/feature checks inside its transaction`);
  }
});

test("learner SQL wrapper binds the verified identity and passes one transaction client", () => {
  assert.match(api, /function withLearnerSql[\s\S]*?withUserTransaction\(verifiedUserId, async \(sql\)/);
  assert.match(api.replace(/\s+/g, " "), /await assertActive\(verifiedUserId, featureKey, sql\)/);
  assert.match(db, /export async function withUserTransaction/);
});

test("transaction helper uses transaction-local identity and its checked-out client", () => {
  assert.match(transaction, /client\.query\("BEGIN"\)/);
  assert.match(transaction, /set_config\('app\.user_id', \$1, true\)/);
  assert.match(transaction, /createTransactionSql\(client\)/);
  assert.match(transaction, /client\.query\("COMMIT"\)/);
  assert.match(transaction, /client\.query\("ROLLBACK"\)/);
  assert.match(transaction, /client\.release\(\)/);
});


test("username availability is authenticated and uniqueness races return a safe message", () => {
  const handler = exportedBlock(api, "checkUsernameAvailable");
  assert.match(handler, /\.middleware\(\[authMiddleware\]\)/);
  assert.match(api, /if \(isProfileUsernameConflict\(error\)\)/);
  assert.match(migration0003, /create unique index if not exists profiles_username_lower_uidx on profiles \(lower\(username\)\)/);
});


const globalReadHandlers = ["checkUsernameAvailable"];
const adminReadHandlers = ["adminOverview", "adminRecentAudit", "adminUpdateFeedback"];
const ownerHandlers = ["adminSetUserStatus", "adminSetFeature", "adminAssignCourse", "adminSetEnrollmentStatus", "adminSetCourse", "adminApiStatus"];
const classifiedHandlers = new Set([...learnerHandlers, ...globalReadHandlers, ...adminReadHandlers, ...ownerHandlers]);

test("every exported centralized server function has an explicit access classification", () => {
  const exportedHandlers = [...api.matchAll(/^export const (\w+) = createServerFn/gm)].map((match) => match[1]);
  assert.deepEqual(
    [...exportedHandlers].sort(),
    [...classifiedHandlers].sort(),
    "update this classification whenever a centralized server function is added, removed or renamed",
  );

  for (const name of exportedHandlers) {
    const block = exportedBlock(api, name);
    assert.match(block, /\.middleware\(\[authMiddleware\]\)/, `${name} must require verified authentication`);
    if (learnerHandlers.includes(name)) {
      assert.match(block, /withLearnerSql\(context\.userId,/, `${name} must use learner transaction context`);
    } else if (globalReadHandlers.includes(name)) {
      assert.match(block, /getSql\(\)/, `${name} must use the deliberately global uniqueness lookup`);
    } else if (adminReadHandlers.includes(name)) {
      const guard = block.search(/requireAdmin\(context\.userId\)/);
      const query = block.search(/(?:getSql|withDatabaseTransaction)\s*\(/);
      assert.ok(guard !== -1 && (query === -1 || guard < query), `${name} must authorize admin access before database queries`);
    } else if (ownerHandlers.includes(name)) {
      const guard = block.search(/requireOwner\(context\.userId\)/);
      const query = block.search(/(?:getSql|withDatabaseTransaction)\s*\(/);
      assert.ok(guard !== -1 && (query === -1 || guard < query), `${name} must authorize owner access before database queries`);
    }
  }
});

const auditedMutations = [
  ["adminSetUserStatus", /update profiles/, /insert into admin_audit_log/],
  ["adminSetFeature", /insert into feature_controls/, /insert into admin_audit_log/],
  ["adminAssignCourse", /insert into course_enrollments/, /insert into admin_audit_log/],
  ["adminSetEnrollmentStatus", /update course_enrollments/, /insert into admin_audit_log/],
  ["adminSetCourse", /insert into courses/, /insert into admin_audit_log/],
  ["adminUpdateFeedback", /update app_feedback/, /insert into admin_audit_log/],
];

test("admin and owner mutations commit their business change and audit record together", () => {
  for (const [name, changePattern, auditPattern] of auditedMutations) {
    const block = exportedBlock(api, name);
    assert.match(block, /withDatabaseTransaction\(async \(sql\) =>/ , `${name} must use an atomic transaction`);
    const transactionStart = block.indexOf("withDatabaseTransaction(");
    const transactionBody = block.slice(transactionStart);
    assert.match(transactionBody, changePattern, `${name} must include its business change inside the transaction`);
    assert.match(transactionBody, auditPattern, `${name} must include its audit record inside the transaction`);
  }
});

test("admin enrollment and feedback actions audit only rows actually changed", () => {
  const enrollment = exportedBlock(api, "adminSetEnrollmentStatus");
  assert.match(enrollment, /returning id/i);
  assert.match(enrollment, /if \(!updated\.length\) throw new Error\("Enrollment not found\."/);
  assert.match(enrollment, /data\.active && users\[0\]\.status === "suspended"/);

  const feedback = exportedBlock(api, "adminUpdateFeedback");
  assert.match(feedback, /returning id/i);
  assert.match(feedback, /if \(!updated\.length\) throw new Error\("Feedback item not found\."/);
});

test("admin account and course mutations lock the target learner row before acting", () => {
  assert.match(exportedBlock(api, "adminSetUserStatus"), /for update of p/i);
  assert.match(exportedBlock(api, "adminAssignCourse"), /for update/i);
  assert.match(exportedBlock(api, "adminSetEnrollmentStatus"), /for update of p/i);
});
