import type { Course } from "@/lib/issb/api";

export type CourseCatalogResult = {
  courses: Course[];
  error: string;
};

export const COURSE_CATALOG_ERROR = "Courses could not be loaded. Please check your connection and retry.";
export const COURSE_ENROLLMENT_ERROR = "Course enrollment could not be completed. Please retry.";

/** Keep catalog failure distinct from a genuinely empty published catalog. Never expose database errors. */
export async function loadCourseCatalog(loader: () => Promise<Course[]>): Promise<CourseCatalogResult> {
  try {
    return { courses: await loader(), error: "" };
  } catch {
    return { courses: [], error: COURSE_CATALOG_ERROR };
  }
}

/** Preserve only a known, intentional domain message; hide unexpected server/database details. */
export function getCourseEnrollmentError(issue: unknown): string {
  return issue instanceof Error && issue.message === "This course requires an owner assignment."
    ? issue.message
    : COURSE_ENROLLMENT_ERROR;
}
