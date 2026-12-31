import {
  ENGLISH,
  GK,
  ICT,
  MATHS,
  NONVERBAL,
  SCIENCE,
  VERBAL,
  type Kind,
  type Mcq,
} from "../../data/bank.ts";

const BANKS: Partial<Record<Kind, readonly Mcq[]>> = {
  verbal: VERBAL,
  nonverbal: NONVERBAL,
  gk: GK,
  english: ENGLISH,
  maths: MATHS,
  science: SCIENCE,
  ict: ICT,
};

export function getPracticeTopics(kind: Kind): string[] {
  const questions = BANKS[kind] ?? [];
  return [...new Set(questions.map((question) => question.topic?.trim()).filter((topic): topic is string => Boolean(topic)))]
    .sort((a, b) => a.localeCompare(b));
}

/** Returns undefined when no filter is selected and an empty array for an unknown topic. */
export function getTopicFilteredQuestions(kind: Kind, topic?: string): Mcq[] | undefined {
  if (!topic) return undefined;
  const questions = BANKS[kind] ?? [];
  return questions.filter((question) => question.topic === topic);
}


/** Returns the number of available MCQs for a subject, optionally narrowed to one topic. */
export function getPracticeQuestionCount(kind: Kind, topic?: string): number {
  const questions = BANKS[kind] ?? [];
  return topic ? questions.filter((question) => question.topic === topic).length : questions.length;
}

/** Resolve a bounded retry set from the current original question banks. */
export function getQuestionsByIds(kind: Kind, ids: string[]): Mcq[] {
  if (!BANKS[kind] || !Array.isArray(ids)) return [];
  const wanted = new Set(ids.filter((id) => /^[a-z]+:[a-z0-9]+$/.test(id)).slice(0, 20));
  return (BANKS[kind] ?? []).filter((question) => question.id && wanted.has(question.id));
}
