import type { Attempt } from "@/lib/issb/api";

export type TopicPerformance = {
  kind: string;
  topic: string;
  attempts: number;
  averageScore: number;
  latestScore: number;
  incorrectQuestionIds: string[];
};

function readTopic(detail: string): string | null {
  const match = /^topic:([^\n]{1,120})/m.exec(detail);
  const topic = match?.[1]?.trim();
  return topic || null;
}

function readQuestionResults(detail: string): Array<{ id: string; outcome: "correct" | "incorrect" | "timeout" }> {
  const match = /(?:^|\n)question_results:([^\n]*)/.exec(detail);
  if (!match) return [];
  return match[1]!.split(",").flatMap((entry) => {
    const separator = entry.lastIndexOf(":");
    if (separator <= 0) return [];
    const id = entry.slice(0, separator).trim();
    const outcome = entry.slice(separator + 1).trim();
    if (!/^[a-z]+:[a-z0-9]+$/.test(id)) return [];
    if (outcome !== "correct" && outcome !== "incorrect" && outcome !== "timeout") return [];
    return [{ id, outcome }];
  });
}

/** Summarise only explicit topic-tagged attempts; legacy attempts remain untouched. */
type TopicGroup = {
  kind: string;
  topic: string;
  scores: number[];
  latestScore: number;
  latestId: number;
  questionOutcomes: Map<string, { attemptId: number; outcome: "correct" | "incorrect" | "timeout" }>;
};

export function buildTopicPerformance(attempts: Attempt[]): TopicPerformance[] {
  const groups = new Map<string, TopicGroup>();
  for (const attempt of attempts) {
    const topic = readTopic(attempt.detail ?? "");
    if (!topic || !Number.isFinite(attempt.score) || attempt.score < 0 || attempt.score > 100) continue;
    const key = attempt.kind + "::" + topic;
    const group: TopicGroup = groups.get(key) ?? {
      kind: attempt.kind, topic, scores: [], latestScore: attempt.score, latestId: -Infinity,
      questionOutcomes: new Map<string, { attemptId: number; outcome: "correct" | "incorrect" | "timeout" }>(),
    };
    group.scores.push(attempt.score);
    if (attempt.id >= group.latestId) {
      group.latestId = attempt.id;
      group.latestScore = attempt.score;
    }
    for (const result of readQuestionResults(attempt.detail ?? "")) {
      const previous = group.questionOutcomes.get(result.id);
      if (!previous || attempt.id >= previous.attemptId) {
        group.questionOutcomes.set(result.id, { attemptId: attempt.id, outcome: result.outcome });
      }
    }
    groups.set(key, group);
  }
  return [...groups.values()].map((group) => ({
    kind: group.kind,
    topic: group.topic,
    attempts: group.scores.length,
    averageScore: Math.round(group.scores.reduce((sum, score) => sum + score, 0) / group.scores.length),
    latestScore: group.latestScore,
    incorrectQuestionIds: [...group.questionOutcomes.entries()]
      .filter(([, result]) => result.outcome !== "correct")
      .map(([id]) => id)
      .slice(0, 20),
  })).sort((a, b) => a.averageScore - b.averageScore || a.topic.localeCompare(b.topic));
}

/** Most recent result for each question wins, independent of input ordering. */
export function getIncorrectQuestionIds(attempts: Attempt[], kind: string, topic?: string): string[] {
  const latest = new Map<string, { attemptId: number; outcome: "correct" | "incorrect" | "timeout" }>();
  for (const attempt of attempts) {
    if (attempt.kind !== kind || (topic && readTopic(attempt.detail ?? "") !== topic)) continue;
    for (const result of readQuestionResults(attempt.detail ?? "")) {
      const previous = latest.get(result.id);
      if (!previous || attempt.id >= previous.attemptId) {
        latest.set(result.id, { attemptId: attempt.id, outcome: result.outcome });
      }
    }
  }
  return [...latest.entries()].filter(([, result]) => result.outcome !== "correct").map(([id]) => id).slice(0, 20);
}
