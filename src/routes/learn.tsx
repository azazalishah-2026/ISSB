import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Globe2, GraduationCap, PlayCircle, ExternalLink } from "lucide-react";
import { CHAPTERS } from "@/data/manual";
import { KNOWLEDGE_TOPICS } from "@/data/academy";
import { FeatureGate, Card, IconBadge, PageTitle, SectionHeading } from "@/components/shell";

export const Route = createFileRoute("/learn")({ component: LearnGated });

function Learn() {
  return <div className="space-y-8">
    <PageTitle kicker="STUDY LIBRARY" title="Learn the subject, not just the answer" lede="Original notes and topic references to help you understand the broad preparation areas. Current instructions and the official ISSB website always take priority." action={<Link to="/knowledge" search={{ topic: undefined }} className="btn-primary"><Globe2 className="size-4" /> Knowledge atlas</Link>} />
    <section>
      <SectionHeading title="General knowledge atlas" description="Browse topic-wise notes, reference facts and original quiz questions." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {KNOWLEDGE_TOPICS.map((topic) => <Link key={topic.slug} to="/knowledge" search={{ topic: topic.slug }} className="action-card p-4">
          <IconBadge><Globe2 className="size-5" /></IconBadge>
          <p className="mt-4 font-display font-extrabold">{topic.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">{topic.facts.length} quick facts · {topic.questions.length} practice questions</p>
          <p className="mt-3 text-xs font-bold text-primary">Open topic <ArrowRight className="ml-1 inline size-3.5" /></p>
        </Link>)}
      </div>
    </section>
    <section>
      <SectionHeading title="Field manual" description="Short original chapters: process, reasoning, academics, communication, interview and review." />
      <div className="grid gap-3 sm:grid-cols-2">
        {CHAPTERS.map((chapter) => <Link key={chapter.slug} to="/learn/$slug" params={{ slug: chapter.slug }}>
          <Card className="h-full transition-colors hover:border-primary/50">
            <div className="flex items-start gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-xs font-extrabold text-primary">{chapter.num}</span><div><p className="text-[11px] font-bold uppercase tracking-[.14em] text-primary">{chapter.kicker}</p><p className="mt-1 font-display text-lg font-extrabold">{chapter.title}</p><p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{chapter.paras[0]}</p></div></div>
          </Card>
        </Link>)}
      </div>
    </section>
    <section>
      <SectionHeading title="Official video & candidate resources" description="Start with ISSB-published guidance, then return to the original lessons in this app." />
      <div className="grid gap-3 md:grid-cols-2">
        <a href="https://www.youtube.com/watch?v=1Gm4USHbUOE" target="_blank" rel="noopener noreferrer" className="action-card flex items-start gap-3 p-4">
          <IconBadge><PlayCircle className="size-5" /></IconBadge>
          <span className="min-w-0"><span className="block font-display font-extrabold">An Official Guide to Join the Armed Forces</span><span className="mt-1 block text-xs leading-relaxed text-muted">An official documentary linked from the ISSB website. Use it for general context; follow your current call letter for instructions.</span><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">Watch on YouTube <ExternalLink className="size-3.5" /></span></span>
        </a>
        <a href="https://www.youtube.com/watch?v=c-j5H7fv5aE" target="_blank" rel="noopener noreferrer" className="action-card flex items-start gap-3 p-4">
          <IconBadge><PlayCircle className="size-5" /></IconBadge>
          <span className="min-w-0"><span className="block font-display font-extrabold">ISSB Educational Documentary</span><span className="mt-1 block text-xs leading-relaxed text-muted">A second official documentary linked from the ISSB website.</span><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">Watch on YouTube <ExternalLink className="size-3.5" /></span></span>
        </a>
        <a href="https://www.issb.gov.pk/guidelines" target="_blank" rel="noopener noreferrer" className="action-card flex items-start gap-3 p-4">
          <IconBadge><BookOpen className="size-5" /></IconBadge>
          <span className="min-w-0"><span className="block font-display font-extrabold">Official candidate guidelines</span><span className="mt-1 block text-xs leading-relaxed text-muted">Read the board's current candidate guidance, expected conduct and cautionary notes.</span><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">Open ISSB guidelines <ExternalLink className="size-3.5" /></span></span>
        </a>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">ISSB's official guidance recommends using its own documentary and warns that overly restricted coaching can make candidates rigid. This app therefore prioritises broad understanding, authentic answers and official instructions.</p>
    </section>
    <Card className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3"><IconBadge><GraduationCap className="size-5" /></IconBadge><div><p className="font-display text-lg font-extrabold">Prefer a guided path?</p><p className="text-sm text-muted">Choose a course and follow its lesson sequence.</p></div></div>
      <Link to="/courses" className="btn-secondary">Browse courses <BookOpen className="size-4" /></Link>
    </Card>
  </div>;
}

function LearnGated() { return <FeatureGate feature="learn"><Learn /></FeatureGate>; }
