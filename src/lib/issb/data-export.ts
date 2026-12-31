import type { ActivityLog, Attempt, Course, CourseLessonProgress, PlanCheckin, StudyPlan } from "./api";

export type LearnerDataExportInput = {
  generatedAt: string;
  profile: {
    email: string | null;
    username: string | null;
    fullName: string | null;
    city: string | null;
    service: string | null;
  };
  attempts: Attempt[];
  activity: ActivityLog[];
  piq: { payload: string };
  plan: StudyPlan | null;
  planCheckins: PlanCheckin[];
  courses: Course[];
  courseProgress: Record<string, CourseLessonProgress[]>;
  feedback: Array<{ id: number; category: string; message: string; status: string; created_at: string }>;
  localLearning: { mistakeNotebook: unknown | null; spacedRevision: unknown | null; biodataPractice: unknown | null };
  unavailableSections: string[];
};

/** Build a versioned, portable copy of the personal learning data exposed by the app. */
export function buildLearnerDataExport(input: LearnerDataExportInput) {
  return {
    format: "issb-learner-data-export",
    version: 1,
    generatedAt: input.generatedAt,
    profile: input.profile,
    practice: {
      attempts: input.attempts,
      maximumReturned: 100,
      mayBeTruncated: input.attempts.length >= 100,
    },
    activity: {
      entries: input.activity,
      maximumReturned: 40,
      mayBeTruncated: input.activity.length >= 40,
    },
    personalReflection: { payload: input.piq.payload },
    studyPlan: { plan: input.plan, checkins: input.planCheckins },
    courses: { enrolledAndVisible: input.courses, lessonProgress: input.courseProgress },
    feedback: {
      entries: input.feedback,
      maximumReturned: 30,
      mayBeTruncated: input.feedback.length >= 30,
    },
    localLearning: input.localLearning,
    unavailableSections: [...new Set(input.unavailableSections)],
    limitations: [
      "This export includes the records currently exposed by the learner application APIs, not a database-wide archive.",
      "Practice attempts, activity entries and feedback are bounded by the API's current return limits.",
      "Mistake Notebook and Spaced Revision are browser-local and are included only from this device and browser.",
      "Authentication credentials, passwords, session tokens and server secrets are never included.",
    ],
  };
}
