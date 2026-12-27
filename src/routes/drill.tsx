import { createFileRoute } from "@tanstack/react-router";
import { KINDS, type Kind } from "@/data/bank";
import { getPracticeTopics } from "@/lib/issb/topic-practice";
import { DrillRunner } from "@/components/drill-runner";
import { FeatureGate, PageTitle } from "@/components/shell";

const SET = new Set<string>(KINDS);

export const Route = createFileRoute("/drill")({
  validateSearch: (search: Record<string, unknown>) => {
    const raw = typeof search.kind === "string" ? search.kind : "verbal";
    const kind = (SET.has(raw) ? raw : "verbal") as Kind;
    const topic = typeof search.topic === "string" && getPracticeTopics(kind).includes(search.topic) ? search.topic : undefined;
    return { kind, topic };
  },
  component: DrillPageGated,
});

function DrillPage() {
  const { kind, topic } = Route.useSearch();
  return (
    <div>
      <PageTitle kicker="DRILL" title={kind.toUpperCase()} lede="Read each prompt carefully. Choose an answer you can explain and review the feedback before continuing." />
      <DrillRunner key={kind + ":" + (topic ?? "all")} kind={kind} initialTopic={topic} />
    </div>
  );
}

function DrillPageGated() { return <FeatureGate feature="practice"><DrillPage /></FeatureGate>; }
