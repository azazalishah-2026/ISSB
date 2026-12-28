import { createFileRoute, Link } from "@tanstack/react-router";
import { chapterBySlug } from "@/data/manual";
import { KINDS, type Kind } from "@/data/bank";
import { FeatureGate, PageTitle } from "@/components/shell";

export const Route = createFileRoute("/learn/$slug")({ component: LearnChapterGated });

function ChapterPage() {
  const { slug } = Route.useParams();
  const ch = chapterBySlug(slug);
  if (!ch) {
    return (
      <div>
        <PageTitle kicker="MANUAL" title="Chapter not found" />
        <Link to="/learn" className="text-gold">
          Back to study library
        </Link>
      </div>
    );
  }
  const drill = ch.drill;
  const known = drill && (KINDS as readonly string[]).includes(drill);
  return (
    <article>
      <PageTitle kicker={`CHAPTER ${ch.num}`} title={ch.title} lede={ch.kicker} />
      <div className="space-y-4 text-sm leading-relaxed">
        {ch.paras.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
      {ch.points ? (
        <ul className="mt-6 space-y-2 border-l-2 border-gold pl-4 text-sm text-muted">
          {ch.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      ) : null}
      <div className="mt-6 grid gap-2">
        {drill === "physical" ? (
          <Link to="/physical" className="min-h-11 rounded-xl bg-gold px-4 py-3 text-center text-sm font-semibold text-gold-ink">
            Physical log
          </Link>
        ) : null}
        {known ? (
          <Link
            to="/drill"
            search={{ kind: drill as Kind, topic: "", level: "intermediate" }}
            className="min-h-11 rounded-xl bg-gold px-4 py-3 text-center text-sm font-semibold text-gold-ink"
          >
            Practice this topic
          </Link>
        ) : null}
        <Link to="/learn" className="min-h-11 rounded-xl border border-line px-4 py-3 text-center text-sm">
          All chapters
        </Link>
      </div>
    </article>
  );
}

function LearnChapterGated() { return <FeatureGate feature="learn"><ChapterPage /></FeatureGate>; }
