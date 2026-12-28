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
    return { kind, topic, level: level as MockLevel };
  },
  component: DrillPageGated,
});

function DrillPage() {
  const { kind, topic, level } = Route.useSearch();
  return (
    <div>
      <PageTitle kicker="DRILL" title={kind.toUpperCase()} lede="Read each prompt carefully. Choose an answer you can explain and review the feedback before continuing." />
      <DrillRunner key={kind + ":" + (topic ?? "all") + ":" + level} kind={kind} initialTopic={topic} initialMockLevel={level} />
    </div>
  );
}

function DrillPageGated() { return <FeatureGate feature="practice"><DrillPage /></FeatureGate>; }
