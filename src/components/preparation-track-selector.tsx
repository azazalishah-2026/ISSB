import { BookOpenCheck, LockKeyhole, ShieldCheck } from "lucide-react";
import { PREPARATION_TRACKS } from "@/data/preparation-tracks";

export function PreparationTrackSelector() {
  const issb = PREPARATION_TRACKS.issb;
  const css = PREPARATION_TRACKS.css;

  return (
    <section className="surface-card mb-4 p-4 sm:p-5" aria-labelledby="track-heading">
      <div className="mb-4">
        <p className="eyebrow">LEARNING WORKSPACE</p>
        <h2 id="track-heading" className="mt-2 font-display text-lg font-extrabold">Choose your preparation track</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">Both pathways have separate syllabi and progress. Shared knowledge is maintained once and mapped into each track.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <article className="rounded-2xl border border-primary/40 bg-primary/5 p-4" aria-current="true">
          <div className="flex items-center justify-between gap-2">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><ShieldCheck className="size-5" /></span>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-primary">Active track</span>
          </div>
          <h3 className="mt-3 font-display text-base font-extrabold">{issb.title}</h3>
          <p className="mt-1 min-h-12 text-xs leading-relaxed text-muted">{issb.subtitle}</p>
          <ul className="mt-3 space-y-1.5 text-xs text-muted">
            {issb.focusAreas.slice(0, 3).map((area) => <li key={area} className="flex gap-2"><BookOpenCheck className="mt-0.5 size-3.5 shrink-0 text-primary" />{area}</li>)}
          </ul>
          <p className="mt-4 text-xs font-bold text-primary">Your current learning track</p>
        </article>
        <article className="rounded-2xl border border-line bg-bg-soft p-4" aria-disabled="true">
          <div className="flex items-center justify-between gap-2">
            <span className="flex size-10 items-center justify-center rounded-xl bg-surface text-muted"><LockKeyhole className="size-5" /></span>
            <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-muted">Coming soon</span>
          </div>
          <h3 className="mt-3 font-display text-base font-extrabold">{css.title}</h3>
          <p className="mt-1 min-h-12 text-xs leading-relaxed text-muted">{css.subtitle}</p>
          <ul className="mt-3 space-y-1.5 text-xs text-muted">
            {css.focusAreas.slice(0, 3).map((area) => <li key={area} className="flex gap-2"><BookOpenCheck className="mt-0.5 size-3.5 shrink-0 text-muted" />{area}</li>)}
          </ul>
          <p className="mt-4 text-xs font-semibold text-muted">Designed separately; learner access is locked until completion.</p>
        </article>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-muted">Track switching will become available when both learning pathways pass their release checks. Your existing account and ISSB learning records will be preserved.</p>
    </section>
  );
}
