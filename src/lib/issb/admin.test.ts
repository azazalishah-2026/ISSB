import test from "node:test";
import assert from "node:assert/strict";
import { isConfiguredAdmin, isConfiguredOwner } from "./admin.ts";

test("owner access requires an exact server-configured user ID", () => {
  assert.equal(isConfiguredOwner("user-1", "user-1,user-2"), true);
  assert.equal(isConfiguredOwner("user-2", " user-1, user-2 "), true);
  assert.equal(isConfiguredOwner("user-10", "user-1"), false);
  assert.equal(isConfiguredOwner("", "user-1"), false);
  assert.equal(isConfiguredOwner("user-1", ""), false);
});

test("admin access requires an exact admin or owner user ID", () => {
  assert.equal(isConfiguredAdmin("user-1", "user-1,user-2", ""), true);
  assert.equal(isConfiguredAdmin("user-2", " user-1, user-2 ", ""), true);
  assert.equal(isConfiguredAdmin("owner-1", "", "owner-1"), true);
  assert.equal(isConfiguredAdmin("user-10", "user-1", ""), false);
  assert.equal(isConfiguredAdmin("", "", ""), false);
});
