import test from "node:test";
import assert from "node:assert/strict";
import { currentAffairsFeatureEnabled } from "./current-affairs-feature.ts";

test("Current Affairs feature control fails closed when row is missing or disabled", () => {
  assert.equal(currentAffairsFeatureEnabled(undefined), false);
  assert.equal(currentAffairsFeatureEnabled({ enabled: false }), false);
});

test("Current Affairs feature control opens only for an explicitly enabled row", () => {
  assert.equal(currentAffairsFeatureEnabled({ enabled: true }), true);
});
