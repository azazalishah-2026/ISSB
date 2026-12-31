import type { Mcq } from "./question-types.ts";

/**
 * Assigns deterministic IDs to question-bank entries.
 * IDs remain stable when ordering/options/explanations change; editing the stem
 * intentionally creates a new identity so old attempts are not misattributed.
 */
export function withQuestionIds<T extends readonly Mcq[]>(bank: string, questions: T): (T[number] & { id: string })[] {
  const seen = new Set<string>();
  return questions.map((question) => {
    const normalized = question.q.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, " ").trim();
    let hash = 2166136261;
    for (let index = 0; index < normalized.length; index += 1) {
      hash ^= normalized.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    const id = `${bank}:${(hash >>> 0).toString(36)}`;
    if (seen.has(id)) throw new Error(`Duplicate question identity in ${bank}: ${id}`);
    seen.add(id);
    return { ...question, id };
  });
}
