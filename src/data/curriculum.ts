import { COURSE_CURRICULA, KNOWLEDGE_TOPICS } from "./academy.ts";
import { CHAPTERS } from "./manual.ts";
import { PAKISTAN_HISTORY_TOPIC } from "./pakistan-history.ts";
import { ENGLISH, GK, ICT, MATHS, NONVERBAL, SCIENCE, VERBAL } from "./bank.ts";

/**
 * Canonical, additive curriculum index.
 * Content remains in its existing modules; this registry maps it without copying it.
 * "needs-review" is deliberate until a human/editor verifies each item against current
 * syllabus requirements and authoritative sources.
 */
export type CurriculumTrack = "issb" | "css";
export type CurriculumSourceKind = "course" | "knowledge" | "library" | "history" | "practice";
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

function readableTitle(slug: string): string {
  return slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

const practiceBanks = [
  { kind: "verbal", title: "Verbal reasoning", questions: VERBAL },
  { kind: "nonverbal", title: "Non-verbal reasoning", questions: NONVERBAL },
  { kind: "gk", title: "General knowledge", questions: GK },
  { kind: "english", title: "English", questions: ENGLISH },
  { kind: "maths", title: "Quantitative aptitude", questions: MATHS },
  { kind: "science", title: "Everyday science", questions: SCIENCE },
  { kind: "ict", title: "ICT and digital literacy", questions: ICT },
] as const;

function topicSlug(topic: string): string {
  return topic.toLocaleLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const CURRICULUM_NODES: CurriculumNode[] = [
  ...COURSE_CURRICULA.map((course) => ({
    id: `course:${course.slug}`,
    title: readableTitle(course.slug),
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
    route: "/knowledge",
    tracks: (sharedKnowledgeSlugs.has(topic.slug) ? ["issb", "css"] : ["issb"]) as CurriculumTrack[],
    status: topic.sources?.length ? "source-checked" as const : "needs-review" as const,
    sourceCount: topic.sources?.length ?? 0,
  })),
  ...practiceBanks.flatMap((bank) => {
    const topics = [...new Set(bank.questions.map((question) => question.topic?.trim()).filter((topic): topic is string => Boolean(topic)))];
    return topics.map((topic) => ({
      id: `practice:${bank.kind}:${topicSlug(topic)}`,
      title: topic,
      category: `${bank.title} practice`,
      sourceKind: "practice" as const,
      sourceSlug: `${bank.kind}:${topic}`,
      route: "/practice",
      tracks: ["issb"] as CurriculumTrack[],
      status: "needs-review" as const,
      sourceCount: bank.questions.filter((question) => question.topic === topic).length,
    }));
  }),
  ...CHAPTERS.map((chapter) => ({
    id: `library:${chapter.slug}`,
    title: chapter.title,
    category: "Study library",
    sourceKind: "library" as const,
    sourceSlug: chapter.slug,
    route: `/learn/${chapter.slug}`,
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
