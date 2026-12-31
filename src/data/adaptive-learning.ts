export type LearningAttempt = { kind: string; score: number; detail?: string; createdAt?: string };
export type AdaptiveRecommendation = {
  kind: string;
  title: string;
  reason: string;
  href: string;
  averageScore: number | null;
  attempts: number;
  priority: number;
  topic?: string;
};

const TITLES: Record<string, string> = {
  verbal: "Verbal reasoning",
  nonverbal: "Non-verbal reasoning",
  english: "English",
  maths: "Mathematics",
  science: "Everyday science",
  ict: "ICT & digital literacy",
  gk: "General knowledge",
  wat: "Word association",
  tat: "Picture/story writing",
  srt: "Situation response",
  sct: "Sentence completion",
  interview: "Interview practice",
  lecturette: "Short presentation",
  gpe: "Group planning",
  command: "Coordination scenarios",
  mock: "Mixed mini mock",
};

const ROUTES: Record<string, string> = {
  verbal: "/drill?kind=verbal", nonverbal: "/drill?kind=nonverbal",
  english: "/drill?kind=english", maths: "/drill?kind=maths",
  science: "/drill?kind=science", ict: "/drill?kind=ict", gk: "/drill?kind=gk",
  wat: "/drill?kind=wat", tat: "/drill?kind=tat",
  srt: "/drill?kind=srt", sct: "/drill?kind=sct",
  interview: "/drill?kind=interview", lecturette: "/drill?kind=lecturette",
  gpe: "/drill?kind=gpe", command: "/drill?kind=command", mock: "/drill?kind=mock",
};

const STARTER_KINDS = ["verbal", "nonverbal", "english", "maths", "science", "ict", "gk"];

export function buildAdaptiveRecommendations(
  attempts: LearningAttempt[],
  limit = 3,
): AdaptiveRecommendation[] {
  const grouped = new Map<string, number[]>();
  for (const attempt of attempts) {
    if (!ROUTES[attempt.kind] || !Number.isFinite(attempt.score) || attempt.score < 0 || attempt.score > 100) continue;
    grouped.set(attempt.kind, [...(grouped.get(attempt.kind) ?? []), attempt.score]);
  }

  const recommendations: AdaptiveRecommendation[] = [...grouped.entries()].map(([kind, scores]) => {
    const average = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
    const needsReview = scores.length >= 2 && average < 70;
    return {
      kind,
      title: TITLES[kind] ?? kind,
      reason: needsReview
        ? `Your average is ${average}% across ${scores.length} attempts. Revisit the explanation and practise again.`
        : `${scores.length} saved attempt${scores.length === 1 ? "" : "s"} recorded. Continue practising to build a more reliable picture.`,
      href: ROUTES[kind],
      averageScore: average,
      attempts: scores.length,
      priority: needsReview ? 100 - average : 40 - Math.min(scores.length, 10),
    };
  });

  const covered = new Set(grouped.keys());
  for (const kind of STARTER_KINDS) {
    if (covered.has(kind)) continue;
    recommendations.push({
      kind, title: TITLES[kind]!, reason: "No saved attempts yet. Try a short starter set to establish a baseline.",
      href: ROUTES[kind], averageScore: null, attempts: 0, priority: 30,
    });
  }

  const topicGroups = new Map<string, { kind: string; topic: string; scores: number[] }>();
  for (const attempt of attempts) {
    const match = /^topic:([^\n]{1,100})/.exec(attempt.detail ?? "");
    if (!match || !ROUTES[attempt.kind] || !Number.isFinite(attempt.score) || attempt.score < 0 || attempt.score > 100) continue;
    const topic = match[1].trim();
    if (!topic) continue;
    const key = attempt.kind + "::" + topic;
    const group = topicGroups.get(key) ?? { kind: attempt.kind, topic, scores: [] };
    group.scores.push(attempt.score);
    topicGroups.set(key, group);
  }
  for (const group of topicGroups.values()) {
    const average = Math.round(group.scores.reduce((sum, score) => sum + score, 0) / group.scores.length);
    const title = (TITLES[group.kind] ?? group.kind) + " · " + group.topic;
    recommendations.push({
      kind: group.kind, topic: group.topic, title,
      reason: group.scores.length >= 2 && average < 70
        ? "Your " + group.topic + " average is " + average + "% across " + group.scores.length + " attempts. Review the explanation and try this topic again."
        : group.scores.length + " focused attempt(s) recorded for " + group.topic + ".",
      href: ROUTES[group.kind] + "&topic=" + encodeURIComponent(group.topic),
      averageScore: average, attempts: group.scores.length,
      priority: group.scores.length >= 2 && average < 70 ? 110 - average : 35 - Math.min(group.scores.length, 10),
    });
  }
  return recommendations.sort((a, b) => b.priority - a.priority || a.title.localeCompare(b.title)).slice(0, Math.max(0, limit));
}
