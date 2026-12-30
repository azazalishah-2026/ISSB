import assert from "node:assert/strict";
import test from "node:test";
import { isProfileUsernameConflict } from "./username-constraint";

test("recognises the case-insensitive profile username unique-index conflict", () => {
  assert.equal(isProfileUsernameConflict({
    code: "23505",
    constraint: "profiles_username_lower_uidx",
  }), true);
});

test("does not translate unrelated database constraint failures", () => {
  assert.equal(isProfileUsernameConflict({
    code: "23505",
    constraint: "profiles_email_lower_uidx",
  }), false);
  assert.equal(isProfileUsernameConflict({
    code: "23503",
    constraint: "profiles_username_lower_uidx",
  }), false);
  assert.equal(isProfileUsernameConflict(new Error("database unavailable")), false);
  assert.equal(isProfileUsernameConflict(null), false);
});
