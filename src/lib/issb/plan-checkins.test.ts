import test from "node:test";
import assert from "node:assert/strict";
import { replacePlanCheckin, restorePlanCheckin } from "./plan-checkins.ts";
import type { PlanCheckin } from "./api.ts";

const initial: PlanCheckin[] = [
  { dayNumber: 1, taskKey: "english-basics", completed: false },
  { dayNumber: 1, taskKey: "maths-basics", completed: false },
];

test("rolling back one failed check-in preserves another concurrent optimistic update", () => {
  const previousEnglish = initial[0];
  const afterEnglish = replacePlanCheckin(initial, {
    dayNumber: 1, taskKey: "english-basics", completed: true,
  });
  const afterMaths = replacePlanCheckin(afterEnglish, {
    dayNumber: 1, taskKey: "maths-basics", completed: true,
  });

  const rolledBack = restorePlanCheckin(
    afterMaths, 1, "english-basics", previousEnglish,
  );

  assert.deepEqual(rolledBack, [
    { dayNumber: 1, taskKey: "maths-basics", completed: true },
    { dayNumber: 1, taskKey: "english-basics", completed: false },
  ]);
});

test("rolling back a failed new check-in removes only that task", () => {
  const optimistic = replacePlanCheckin(initial, {
    dayNumber: 2, taskKey: "science-basics", completed: true,
  });

  assert.deepEqual(
    restorePlanCheckin(optimistic, 2, "science-basics", undefined),
    initial,
  );
});

test("updating the same task replaces its prior value instead of duplicating it", () => {
  const updated = replacePlanCheckin(initial, {
    dayNumber: 1, taskKey: "english-basics", completed: true,
  });

  assert.equal(updated.filter((item) => item.taskKey === "english-basics").length, 1);
  assert.equal(updated.find((item) => item.taskKey === "english-basics")?.completed, true);
});
