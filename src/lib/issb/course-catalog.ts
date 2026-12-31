import type { Course } from "@/lib/issb/api";

export type CourseCatalogResult = {
  courses: Course[];
  error: string;
};

/** Keep catalog failure distinct from a genuinely empty published catalog. */
export async function loadCourseCatalog(loader: () => Promise<Course[]>): Promise<CourseCatalogResult> {
  try {
    return { courses: await loader(), error: "" };
  } catch (issue) {
    return {
      courses: [],
      error: issue instanceof Error ? issue.message : "Courses could not be loaded. Please retry.",
    };
  }
}
