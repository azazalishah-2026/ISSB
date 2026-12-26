import { CHAPTERS } from "../data/manual.ts";
import { KNOWLEDGE_TOPICS, type KnowledgeTopic } from "../data/academy.ts";
import { PAKISTAN_HISTORY_TOPIC } from "../data/pakistan-history.ts";
import { COMMAND, ENGLISH, GPE, GK, INTERVIEW, LECTURETTE, MATHS, MISTAKES, NONVERBAL, OLQS, SCIENCE, SCT, SRT, TAT, VERBAL, WAT } from "../data/bank.ts";

export type OfflineReference = {
  title: string;
  category: string;
  excerpt: string;
  url?: string;
  sourceLabel?: string;
};

export type OfflineAnswer = {
  answer: string;
  references: OfflineReference[];
  usedPreviousContext: boolean;
};

export type OfflineChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: number;
  references?: OfflineReference[];
};

type CorpusEntry = {
  title: string;
  category: string;
  body: string;
  url?: string;
  sourceLabel?: string;
};

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "but", "by", "can", "do", "for",
  "from", "how", "i", "in", "is", "it", "of", "on", "or", "the", "to", "was",
  "what", "when", "where", "which", "who", "why", "with", "about", "tell",
  "me", "please", "explain", "define", "give", "show", "and", "kia", "ka",
  "ki", "ke", "ko", "ma", "mein", "mujhe", "hai", "han", "tha", "thi",
  "aur", "kya", "kaun", "kab", "kahan", "batao", "samjhao", "uska", "uski",
  "iska", "iski", "unka", "unki", "ye", "woh", "wo", "phir", "or",
]);

function tokens(value: string): string[] {
  return [...new Set(
    value.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter((token) => token.length > 1 && !STOP_WORDS.has(token)) ?? [],
  )];
}

function questionBankEntries(
  category: string,
  questions: { q: string; options: [string, string, string, string]; answer: number; why: string }[],
): CorpusEntry[] {
  return questions.map((item) => ({
    title: item.q,
    category,
    body: `Correct answer: ${item.options[item.answer]}. ${item.why}`,
  }));
}

function topicEntries(topic: KnowledgeTopic): CorpusEntry[] {
  const source = topic.sources?.[0];
  return [
    ...topic.facts.map((fact) => ({
      title: fact.term,
      category: topic.category,
      body: fact.detail,
      url: source?.url,
      sourceLabel: source?.label,
    })),
    ...topic.questions.map((question) => ({
      title: question.question,
      category: `${topic.category} practice`,
      body: `Correct answer: ${question.options[question.answer]}. ${question.explanation}`,
      url: source?.url,
      sourceLabel: source?.label,
    })),
  ];
}

/** Local, source-aware search over content shipped with the academy. No network or API key is used. */
export const OFFLINE_STUDY_CORPUS: CorpusEntry[] = [
  ...CHAPTERS.map((chapter) => ({
    title: chapter.title,
    category: "ISSB study library",
    body: [chapter.kicker, ...chapter.paras, ...(chapter.points ?? [])].join(" "),
  })),
  ...KNOWLEDGE_TOPICS.flatMap(topicEntries),
  ...topicEntries(PAKISTAN_HISTORY_TOPIC),
  ...questionBankEntries("Verbal reasoning practice", VERBAL),
  ...questionBankEntries("Non-verbal reasoning practice", NONVERBAL),
  ...questionBankEntries("Pakistan and world general knowledge practice", GK),
  ...questionBankEntries("English practice", ENGLISH),
  ...questionBankEntries("Mathematics practice", MATHS),
  ...questionBankEntries("Everyday science practice", SCIENCE),
  ...WAT.map((item) => ({
    title: `Word association: ${item.w}`,
    category: "WAT practice",
    body: item.hint,
  })),
  ...SRT.map((item, index) => ({
    title: `Situation reaction practice ${index + 1}`,
    category: "SRT practice",
    body: `Prompt: ${item.s} Guidance: ${item.teach}`,
  })),
  ...SCT.map((prompt, index) => ({
    title: `Sentence completion prompt ${index + 1}`,
    category: "SCT practice",
    body: prompt,
  })),
  ...TAT.map((item) => ({
    title: item.title,
    category: "Picture-story writing practice",
    body: `Scene: ${item.scene} Guidance: ${item.teach}`,
  })),
  ...INTERVIEW.map((item) => ({
    title: item.title,
    category: "Interview practice",
    body: `Question: ${item.prompt} Guidance: ${item.teach}`,
  })),
  ...LECTURETTE.map((item) => ({
    title: item.title,
    category: "Lecturette practice",
    body: `Topic: ${item.prompt} Guidance: ${item.teach}`,
  })),
  ...GPE.map((item) => ({
    title: item.title,
    category: "Group planning practice",
    body: `Scenario: ${item.prompt} Guidance: ${item.teach}`,
  })),
  ...COMMAND.map((item) => ({
    title: item.title,
    category: "Team coordination practice",
    body: `Scenario: ${item.prompt} Guidance: ${item.teach}`,
  })),
  ...OLQS.map((item) => ({
    title: item.name,
    category: "Officer-like qualities study",
    body: item.means,
  })),
  ...MISTAKES.map((item, index) => ({
    title: `Common preparation mistake ${index + 1}`,
    category: "Study review",
    body: item,
  })),
];

function carryContext(question: string): boolean {
  const clean = question.trim().toLocaleLowerCase();
  const words = tokens(clean);
  return words.length <= 3 || /\b(it|its|they|them|that|this|those|there|uska|uski|iska|iski|unka|unki|aur|phir|what about)\b/u.test(clean);
}

function matchedTokenCount(entry: CorpusEntry, queryTokens: string[]): number {
  const entryTokens = new Set([
    ...tokens(entry.title),
    ...tokens(entry.category),
    ...tokens(entry.body),
  ]);
  return queryTokens.filter((token) => entryTokens.has(token)).length;
}

function scoreEntry(entry: CorpusEntry, queryTokens: string[], fullQuery: string): number {
  const titleTokens = new Set(tokens(entry.title));
  const categoryTokens = new Set(tokens(entry.category));
  const bodyTokens = new Set(tokens(entry.body));
  let score = 0;
  let hits = 0;
  for (const token of queryTokens) {
    let found = false;
    if (titleTokens.has(token)) { score += 5; found = true; }
    if (categoryTokens.has(token)) { score += 3; found = true; }
    if (bodyTokens.has(token)) { score += 1.2; found = true; }
    if (found) hits += 1;
  }
  if (entry.title.toLocaleLowerCase().includes(fullQuery)) score += 8;
  if (queryTokens.length > 1) score *= 0.5 + hits / (queryTokens.length * 2);
  return score;
}

export function answerOfflineQuestion(question: string, previousQuestion = ""): OfflineAnswer {
  const current = question.trim();
  if (!current) {
    return {
      answer: "Write a question about a subject in the academy's downloaded study library.",
      references: [],
      usedPreviousContext: false,
    };
  }

  const usedPreviousContext = Boolean(previousQuestion.trim()) && carryContext(current);
  const effectiveQuery = usedPreviousContext ? `${previousQuestion} ${current}` : current;
  const queryTokens = tokens(effectiveQuery);
  if (!queryTokens.length) {
    return {
      answer: "Try a subject or keyword, such as Pakistan Resolution, 1973 Constitution, capital of Pakistan, English grammar or verbal reasoning.",
      references: [],
      usedPreviousContext,
    };
  }

  const ranked = OFFLINE_STUDY_CORPUS
    .map((entry) => ({ entry, score: scoreEntry(entry, queryTokens, current.toLocaleLowerCase()) }))
    .filter((item) => item.score >= 2.5 && matchedTokenCount(item.entry, queryTokens) >= Math.min(2, queryTokens.length))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (!ranked.length) {
    return {
      answer: "I could not find a confident match in the content stored on this device. This offline helper only searches the academy's included lessons, facts and practice explanations; it does not browse the internet or invent an answer. Reconnect to the internet and consult the cited official sources in the relevant study section.",
      references: [],
      usedPreviousContext,
    };
  }

  const top = ranked[0]!.entry;
  const references = ranked.map(({ entry }) => ({
    title: entry.title,
    category: entry.category,
    excerpt: entry.body.length > 360 ? `${entry.body.slice(0, 357).trimEnd()}…` : entry.body,
    url: entry.url,
    sourceLabel: entry.sourceLabel,
  }));

  return {
    answer: `${top.title}\n\n${top.body}\n\nThis answer comes from the academy's stored study material. Check the reference links for source verification; current affairs and changing office-holder information require an internet check.`,
    references,
    usedPreviousContext,
  };
}

export const OFFLINE_CHAT_TTL_MS = 30 * 24 * 60 * 60 * 1000;
export const OFFLINE_CHAT_STORAGE_PREFIX = "issb-master:offline-study:v1:";

export function pruneOfflineChat(
  messages: OfflineChatMessage[],
  now = Date.now(),
): OfflineChatMessage[] {
  return messages.filter((message) =>
    Number.isFinite(message.createdAt) &&
    message.createdAt <= now &&
    now - message.createdAt < OFFLINE_CHAT_TTL_MS &&
    (message.role === "user" || message.role === "assistant") &&
    typeof message.text === "string",
  );
}

export function getOfflineTopicCount(): number {
  return OFFLINE_STUDY_CORPUS.length;
}
