import test from "node:test";
import assert from "node:assert/strict";
import { currentAffairsSyncEnvEnabled, matchesCronSecret } from "./current-affairs-route-security.ts";

test("cron secret comparison accepts only the exact bearer token", () => {
  assert.equal(matchesCronSecret("Bearer cron-secret", "cron-secret"), true);
  assert.equal(matchesCronSecret(null, "cron-secret"), false);
  assert.equal(matchesCronSecret("", "cron-secret"), false);
  assert.equal(matchesCronSecret("Bearer wrong", "cron-secret"), false);
  assert.equal(matchesCronSecret("bearer cron-secret", "cron-secret"), false);
  assert.equal(matchesCronSecret("Bearer cron-secret-extra", "cron-secret"), false);
  assert.equal(matchesCronSecret("Bearer anything", ""), false);
});

test("Current Affairs sync environment gate is fail-closed", () => {
  assert.equal(currentAffairsSyncEnvEnabled("true"), true);
  assert.equal(currentAffairsSyncEnvEnabled(" true "), true);
  assert.equal(currentAffairsSyncEnvEnabled(undefined), false);
  assert.equal(currentAffairsSyncEnvEnabled("false"), false);
  assert.equal(currentAffairsSyncEnvEnabled("TRUE"), false);
  assert.equal(currentAffairsSyncEnvEnabled("1"), false);
});
