import type { ActivityLog, Attempt, Course, StudyPlan } from "@/lib/issb/api";

export type ProgressLoaders = {
  attempts: () => Promise<Attempt[]>;
  activity: () => Promise<ActivityLog[]>;
  piq: () => Promise<{ payload: string }>;
  plan: () => Promise<StudyPlan | null>;
  courses: () => Promise<Course[]>;
};

export type ProgressSnapshot = {
  attempts: Attempt[];
  activity: ActivityLog[];
  piq: { payload: string };
  plan: StudyPlan | null;
  courses: Course[];
  errors: string[];
};

/** Load sections independently so one outage does not hide other saved progress. */
export async function loadProgressSnapshot(loaders: ProgressLoaders): Promise<ProgressSnapshot> {
  const [attempts, activity, piq, plan, courses] = await Promise.allSettled([
    loaders.attempts(), loaders.activity(), loaders.piq(), loaders.plan(), loaders.courses(),
  ]);
  const errors: string[] = [];
  function value<T>(result: PromiseSettledResult<T>, fallback: T, section: string): T {
    if (result.status === "fulfilled") return result.value;
    errors.push(section);
    return fallback;
  }
  return {
    attempts: value(attempts, [], "practice attempts"),
    activity: value(activity, [], "activity log"),
    piq: value(piq, { payload: "" }, "PIQ"),
    plan: value(plan, null, "study plan"),
    courses: value(courses, [], "courses"),
    errors,
  };
}
