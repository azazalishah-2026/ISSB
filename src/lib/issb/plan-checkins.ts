import type { PlanCheckin } from "@/lib/issb/api";

/** Replace one logical task without disturbing concurrent updates to other tasks. */
export function replacePlanCheckin(
  checkins: PlanCheckin[],
  next: PlanCheckin,
): PlanCheckin[] {
  return [
    ...checkins.filter((item) => item.dayNumber !== next.dayNumber || item.taskKey !== next.taskKey),
    next,
  ];
}

/** Roll back only the task whose save failed; preserve every other optimistic update. */
export function restorePlanCheckin(
  checkins: PlanCheckin[],
  dayNumber: number,
  taskKey: string,
  previous: PlanCheckin | undefined,
): PlanCheckin[] {
  const remaining = checkins.filter(
    (item) => item.dayNumber !== dayNumber || item.taskKey !== taskKey,
  );
  return previous ? [...remaining, previous] : remaining;
}
