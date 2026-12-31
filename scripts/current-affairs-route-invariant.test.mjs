import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const route = await readFile(new URL("../src/routes/api/current-affairs.ts", import.meta.url), "utf8");
const getStart = route.indexOf("GET: async");
const postStart = route.indexOf("POST: async");
assert.notEqual(getStart, -1, "Current Affairs GET handler must exist");
assert.notEqual(postStart, -1, "Current Affairs POST handler must exist");
const getHandler = route.slice(getStart, postStart);
const postHandler = route.slice(postStart);

test("GET may serve the public archive but only an authenticated cron bearer can trigger sync", () => {
  assert.match(getHandler, /if \(secret && matchesCronSecret\(request\.headers\.get\("authorization"\), secret\)\)/);
  const bearerCheck = getHandler.indexOf("matchesCronSecret(");
  const featureGate = getHandler.indexOf("currentAffairsSyncEnvEnabled(");
  const syncCall = getHandler.indexOf("syncCurrentAffairs()");
  assert.ok(bearerCheck !== -1 && featureGate > bearerCheck && syncCall > featureGate);
  assert.match(getHandler, /const result = await listCurrentAffairs\(/, "non-cron GET requests should remain archive reads");
});

test("POST authenticates the cron bearer before revealing the sync feature flag or invoking sync", () => {
  const missingSecret = postHandler.indexOf("if (!secret)");
  const bearerCheck = postHandler.indexOf("matchesCronSecret(");
  const featureGate = postHandler.indexOf("currentAffairsSyncEnvEnabled(");
  const syncCall = postHandler.indexOf("syncCurrentAffairs()");
  assert.ok(missingSecret !== -1 && bearerCheck > missingSecret);
  assert.ok(featureGate > bearerCheck && syncCall > featureGate);
  assert.match(postHandler, /status: 503/);
  assert.match(postHandler, /status: 401/);
});
