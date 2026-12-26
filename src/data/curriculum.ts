import { COURSE_CURRICULA, KNOWLEDGE_TOPICS } from "./academy";
import { CHAPTERS } from "./manual";
import { PAKISTAN_HISTORY_TOPIC } from "./pakistan-history";

/**
 * Canonical, additive curriculum index.
 * Content remains in its existing modules; this registry maps it without copying it.
 * "needs-review" is deliberate until a human/editor verifies each item against current
 * syllabus requirements and authoritative sources.
 */
export type CurriculumTrack = "issb" | "css";
export type CurriculumSourceKind = "course" | "knowledge" | "library" | "history";
export type ReviewStatus = "needs-review" | "source-checked";

export type CurriculumNode = {
  id: string;
  title: string;
  category: string;
  sourceKind: CurriculumSourceKind;
  sourceSlug: string;
  route: string;
  tracks: CurriculumTrack[];
  status: ReviewStatus;
  sourceCount: number;
};

const sharedKnowledgeSlugs = new Set([
  "countries-capitals", "oceans-seas", "pakistan-affairs", "world-geography",
  "organisations", "science", "islamiyat", "pakistan-civics", "digital-literacy",
  "english-maths", "rivers-mountains", "environment-climate", "world-history",
  "economics-civics", "space-technology", "language-literature",
]);

const knowledgeBySlug = new Map(KNOWLEDGE_TOPICS.map((topic) => [topic.slug, topic]));

export const CURRICULUM_NODES: CurriculumNode[] = [
  ...COURSE_CURRICULA.map((course) => ({
    id: `course:${course.slug}`,
    title: course.title,
    category: "ISSB course",
    sourceKind: "course" as const,
    sourceSlug: course.slug,
    route: `/courses/${course.slug}`,
    tracks: ["issb"] as CurriculumTrack[],
    status: "needs-review" as const,
    sourceCount: 0,
  })),
  ...KNOWLEDGE_TOPICS.map((topic) => ({
    id: `knowledge:${topic.slug}`,
    title: topic.title,
    category: topic.category,
    sourceKind: "knowledge" as const,
    sourceSlug: topic.slug,
    route: `/knowledge/${topic.slug}`,
    tracks: (sharedKnowledgeSlugs.has(topic.slug) ? ["issb", "css"] : ["issb"]) as CurriculumTrack[],
    status: topic.sources?.length ? "source-checked" as const : "needs-review" as const,
    sourceCount: topic.sources?.length ?? 0,
  })),
  ...CHAPTERS.map((chapter) => ({
    id: `library:${chapter.slug}`,
    title: chapter.title,
    category: "Study library",
    sourceKind: "library" as const,
    sourceSlug: chapter.slug,
    route: `/library/${chapter.slug}`,
    tracks: ["issb"] as CurriculumTrack[],
    status: "needs-review" as const,
    sourceCount: 0,
  })),
  {
    id: `history:${PAKISTAN_HISTORY_TOPIC.slug}`,
    title: PAKISTAN_HISTORY_TOPIC.title,
    category: PAKISTAN_HISTORY_TOPIC.category,
    sourceKind: "history",
    sourceSlug: PAKISTAN_HISTORY_TOPIC.slug,
    route: "/knowledge/pakistan-history-major-events",
    tracks: ["issb", "css"],
    status: PAKISTAN_HISTORY_TOPIC.sources?.length ? "source-checked" : "needs-review",
    sourceCount: PAKISTAN_HISTORY_TOPIC.sources?.length ?? 0,
  },
];

export function curriculumForTrack(track: CurriculumTrack): CurriculumNode[] {
  return CURRICULUM_NODES.filter((node) => node.tracks.includes(track));
}

export function curriculumNodeById(id: string): CurriculumNode | undefined {
  return CURRICULUM_NODES.find((node) => node.id === id);
}

export function knowledgeTopicBySlug(slug: string) {
  return knowledgeBySlug.get(slug);
}
