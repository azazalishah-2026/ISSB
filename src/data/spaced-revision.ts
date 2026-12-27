export type RevisionRating = "again" | "hard" | "good" | "easy";
export type RevisionItem = {
  id: string;
  topic: string;
  dueAt: string;
  intervalDays: number;
  repetitions: number;
  createdAt: string;
  lastReviewedAt: string | null;
  sourceMistakeId?: string;
  prompt?: string;
  correction?: string;
};

const MAX_ITEMS = 200;
const DAY_MS = 24 * 60 * 60 * 1000;

function isItem(value: unknown): value is RevisionItem {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string" && item.id.length > 0 && item.id.length <= 100
    && typeof item.topic === "string" && item.topic.length > 0 && item.topic.length <= 120
    && typeof item.dueAt === "string" && Number.isFinite(Date.parse(item.dueAt))
    && typeof item.intervalDays === "number" && Number.isFinite(item.intervalDays) && item.intervalDays >= 0 && item.intervalDays <= 3650
    && typeof item.repetitions === "number" && Number.isInteger(item.repetitions) && item.repetitions >= 0 && item.repetitions <= 1000
    && typeof item.createdAt === "string" && Number.isFinite(Date.parse(item.createdAt))
    && (item.lastReviewedAt === null || (typeof item.lastReviewedAt === "string" && Number.isFinite(Date.parse(item.lastReviewedAt))))
    && (item.sourceMistakeId === undefined || (typeof item.sourceMistakeId === "string" && item.sourceMistakeId.length > 0 && item.sourceMistakeId.length <= 80))
    && (item.prompt === undefined || (typeof item.prompt === "string" && item.prompt.length <= 1200))
    && (item.correction === undefined || (typeof item.correction === "string" && item.correction.length <= 2000));
}

export function parseRevisionItems(raw: string | null): RevisionItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isItem).slice(0, MAX_ITEMS) : [];
  } catch { return []; }
}

export function serializeRevisionItems(items: RevisionItem[]): string {
  return JSON.stringify(items.filter(isItem).slice(0, MAX_ITEMS));
}

export function createRevisionItem(input: { id: string; topic: string; now?: string }): RevisionItem | null {
  const topic = input.topic.trim().slice(0, 120);
  const now = input.now ?? new Date().toISOString();
  if (!input.id || !topic || !Number.isFinite(Date.parse(now))) return null;
  return { id: input.id, topic, dueAt: now, intervalDays: 0, repetitions: 0, createdAt: now, lastReviewedAt: null };
}

export function scheduleRevision(item: RevisionItem, rating: RevisionRating, now = new Date().toISOString()): RevisionItem {
  const timestamp = Date.parse(now);
  if (!Number.isFinite(timestamp)) return item;
  let intervalDays: number;
  let repetitions = item.repetitions;
  if (rating === "again") { intervalDays = 1; repetitions = 0; }
  else if (rating === "hard") { intervalDays = Math.max(2, Math.ceil(item.intervalDays * 1.2)); repetitions += 1; }
  else if (rating === "good") { intervalDays = item.intervalDays <= 0 ? 3 : Math.ceil(item.intervalDays * 2); repetitions += 1; }
  else { intervalDays = item.intervalDays <= 0 ? 7 : Math.ceil(item.intervalDays * 2.5); repetitions += 1; }
  intervalDays = Math.min(intervalDays, 3650);
  return { ...item, intervalDays, repetitions, lastReviewedAt: new Date(timestamp).toISOString(), dueAt: new Date(timestamp + intervalDays * DAY_MS).toISOString() };
}

export function dueRevisionItems(items: RevisionItem[], now = new Date().toISOString()): RevisionItem[] {
  const timestamp = Date.parse(now);
  if (!Number.isFinite(timestamp)) return [];
  return [...items].sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt))
    .filter((item) => Date.parse(item.dueAt) <= timestamp);
}

export function upcomingRevisionCount(items: RevisionItem[], now = new Date().toISOString()): number {
  const timestamp = Date.parse(now);
  return Number.isFinite(timestamp) ? items.filter((item) => Date.parse(item.dueAt) > timestamp).length : 0;
}

/** Add only new topic names, preserving every existing learner schedule entry. */
export function addRevisionTopics(items: RevisionItem[], topics: string[], now = new Date().toISOString()): RevisionItem[] {
  const known = new Set(items.map((item) => item.topic.trim().toLocaleLowerCase()));
  const next = [...items];
  for (const [index, raw] of topics.entries()) {
    const topic = raw.trim().slice(0, 120);
    const normalized = topic.toLocaleLowerCase();
    if (!topic || known.has(normalized) || next.length >= MAX_ITEMS) continue;
    const item = createRevisionItem({ id: `revision-auto-${Date.parse(now)}-${index}`, topic, now });
    if (item) { next.push(item); known.add(normalized); }
  }
  return next;
}


/** Import each saved mistake as its own revision card without resetting existing schedules. */
export function addRevisionMistakes(
  items: RevisionItem[],
  mistakes: Array<{ id: string; topic: string; prompt: string; correction: string }>,
  now = new Date().toISOString(),
): RevisionItem[] {
  const known = new Set(items.map((item) => item.sourceMistakeId).filter((id): id is string => Boolean(id)));
  const next = [...items];
  for (const mistake of mistakes) {
    if (!mistake.id || known.has(mistake.id) || next.length >= MAX_ITEMS) continue;
    const topic = mistake.topic.trim().slice(0, 120);
    const prompt = mistake.prompt.trim().slice(0, 1200);
    const correction = mistake.correction.trim().slice(0, 2000);
    if (!topic || !prompt || !correction) continue;
    const item = createRevisionItem({ id: `mistake-${mistake.id}`, topic, now });
    if (!item) continue;
    next.push({ ...item, sourceMistakeId: mistake.id, prompt, correction });
    known.add(mistake.id);
  }
  return next;
}
