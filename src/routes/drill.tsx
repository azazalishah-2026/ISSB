import { createFileRoute } from "@tanstack/react-router";
import { KINDS, type Kind } from "@/data/bank";
import { getPracticeTopics } from "@/lib/issb/topic-practice";
import { DrillRunner } from "@/components/drill-runner";
import type { MockLevel } from "@/data/mock-config";
import { FeatureGate, PageTitle } from "@/components/shell";

const SET = new Set<string>(KINDS);

export const Route = createFileRoute("/drill")({
  validateSearch: (search: Record<string, unknown>) => {
    const raw = typeof search.kind === "string" ? search.kind : "verbal";
    const kind = (SET.has(raw) ? raw : "verbal") as Kind;
    const topic = typeof search.topic === "string" && getPracticeTopics(kind).includes(search.topic) ? search.topic : undefined;
    const rawLevel = typeof search.level === "string" ? search.level : "intermediate";
    const level = rawLevel === "foundation" || rawLevel === "advanced" ? rawLevel : "intermediate";
    const questionIds = typeof search.questionIds === "string"
      ? [...new Set(search.questionIds.split(",").filter((id) => /^[a-z]+:[a-z0-9]+$/.test(id)))].slice(0, 20).join(",")
      : undefined;
    return { kind, topic, level: level as MockLevel, ...(questionIds ? { questionIds } : {}) };
  },
  component: DrillPageGated,
});

function DrillPage() {
  const { kind, topic, level, questionIds: rawQuestionIds } = Route.useSearch();
  const questionIds = rawQuestionIds ? rawQuestionIds.split(",").slice(0, 20) : [];
  return (
    <div>
      <PageTitle kicker="DRILL" title={kind.toUpperCase()} lede="Read each prompt carefully. Choose an answer you can explain and review the feedback before continuing." />
      <DrillRunner key={kind + ":" + (topic ?? "all") + ":" + level + ":" + questionIds.join(",")} kind={kind} initialTopic={topic} initialMockLevel={level} initialQuestionIds={questionIds} />
    </div>
  );
}

function DrillPageGated() { return <FeatureGate feature="practice"><DrillPage /></FeatureGate>; }
