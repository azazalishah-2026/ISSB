export type MistakeNote = {
  id: string;
  topic: string;
  prompt: string;
  correction: string;
  reviewed: boolean;
  createdAt: string;
};

const MAX_NOTES = 100;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isMistakeNote(value: unknown): value is MistakeNote {
  if (!isRecord(value)) return false;
  return typeof value.id === "string" && value.id.length > 0 && value.id.length <= 80
    && typeof value.topic === "string" && value.topic.length <= 120
    && typeof value.prompt === "string" && value.prompt.length <= 1200
    && typeof value.correction === "string" && value.correction.length <= 2000
    && typeof value.reviewed === "boolean"
    && typeof value.createdAt === "string" && !Number.isNaN(Date.parse(value.createdAt));
}

/** Safely recover only valid, bounded notebook entries from a local browser draft. */
export function parseMistakeNotes(raw: string | null): MistakeNote[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isMistakeNote).slice(0, MAX_NOTES);
  } catch {
    return [];
  }
}

export function serializeMistakeNotes(notes: MistakeNote[]): string {
  return JSON.stringify(notes.filter(isMistakeNote).slice(0, MAX_NOTES));
}

export function createMistakeNote(input: {
  id: string;
  topic: string;
  prompt: string;
  correction: string;
  createdAt: string;
}): MistakeNote | null {
  const topic = input.topic.trim().slice(0, 120);
  const prompt = input.prompt.trim().slice(0, 1200);
  const correction = input.correction.trim().slice(0, 2000);
  if (!topic || !prompt || !correction || !input.id || Number.isNaN(Date.parse(input.createdAt))) return null;
  return { id: input.id, topic, prompt, correction, reviewed: false, createdAt: input.createdAt };
}


export type MistakeReviewFilter = "all" | "needs-review" | "reviewed";

export function filterMistakeNotes(notes: MistakeNote[], topic = "", review: MistakeReviewFilter = "all"): MistakeNote[] {
  const normalizedTopic = topic.trim().toLocaleLowerCase();
  return notes.filter((note) => {
    const matchesTopic = !normalizedTopic || note.topic.toLocaleLowerCase() === normalizedTopic;
    const matchesReview = review === "all" || (review === "reviewed" ? note.reviewed : !note.reviewed);
    return matchesTopic && matchesReview;
  });
}
