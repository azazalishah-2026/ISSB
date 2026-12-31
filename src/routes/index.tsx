import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, BookOpen, CalendarDays, ChartNoAxesCombined, CheckCircle2,
  Clock3, Compass, GraduationCap, Layers3, RefreshCw, Target,
} from "lucide-react";
import { Card, IconBadge, PageTitle, SectionHeading } from "@/components/shell";
import { useMe } from "@/components/me";
import { DAY_MAP } from "@/data/bank";
import { getStudyPlan, listAttempts, listCourses, type Attempt, type Course, type StudyPlan } from "@/lib/issb/api";

export const Route = createFileRoute("/")({ component: Home });

const QUICK_ACTIONS = [
  { to: "/practice" as const, title: "Practice centre", detail: "Reasoning, academics and writing", icon: Target },
  { to: "/knowledge" as const, title: "Knowledge atlas", detail: "Capitals, oceans, geography and science", icon: Compass },
  { to: "/courses" as const, title: "Structured courses", detail: "Follow a topic from lesson to review", icon: GraduationCap },
  { to: "/plan" as const, title: "Study plan", detail: "Choose a schedule that suits your week", icon: CalendarDays },
];

function Home() {
  const { signedIn, me, authPending } = useMe();
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!signedIn) return;
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    Promise.all([listAttempts(), listCourses(), getStudyPlan()])
      .then(([attemptRows, courseRows, activePlan]) => {
        if (cancelled) return;
        setAttempts(attemptRows);
        setCourses(courseRows);
        setPlan(activePlan);
      })
      .catch(() => { if (!cancelled) setLoadError(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [signedIn, reloadKey]);

  const average = attempts.length ? Math.round(attempts.reduce((sum, item) => sum + item.score, 0) / attempts.length) : 0;
  const firstName = me?.fullName?.trim().split(/\s+/)[0] ?? "Candidate";

  return (
    <div className="space-y-8">
      <section className="hero-panel overflow-hidden p-5 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <span className="pill"><Compass className="size-3.5" /> ISSB MASTER · FIELD ACADEMY</span>
            <p className="mt-5 text-sm font-semibold text-white/65">{authPending ? "Preparing your workspace" : signedIn ? `Welcome back, ${firstName}` : "A structured learning workspace"}</p>
            <h1 className="mt-2 max-w-xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              Prepare with clarity. <span className="text-primary">Learn with purpose.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              Reasoning, academics, general awareness, communication and personal reflection — organised in one calm, practical workspace.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/practice" className="btn-primary"><Target className="size-4" /> Start practice</Link>
              <Link to="/plan" className="btn-secondary border-white/20 bg-white/5 text-white hover:bg-white/10"><CalendarDays className="size-4" /> Build a study plan</Link>
            </div>
          </div>
          <div className="hidden w-56 shrink-0 rounded-2xl border border-white/10 bg-white/5 p-4 lg:block">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-white/55">Your learning record</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div><p className="metric-value text-white">{signedIn ? attempts.length : "—"}</p><p className="text-xs text-white/60">Practice sets</p></div>
              <div><p className="metric-value text-white">{signedIn ? `${average}%` : "—"}</p><p className="text-xs text-white/60">Average</p></div>
            </div>
            <div className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/65">
              Practice results show learning progress only. They are not an official ISSB score or selection prediction.
            </div>
          </div>
        </div>
      </section>

      {signedIn ? (
        <>
        {loadError ? <Card className="flex flex-wrap items-center justify-between gap-3 border-warn/40"><div><p className="font-bold">Learning summary could not be loaded</p><p className="mt-1 text-sm text-muted">Your saved records have not been changed. Check your connection and try again.</p></div><button type="button" className="btn-secondary" onClick={() => setReloadKey((value) => value + 1)} disabled={loading}><RefreshCw className="size-4" /> Try again</button></Card> : null}
        <section className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Practice sets", value: String(attempts.length), note: "Saved to your account", icon: Target },
            { label: "Average practice", value: `${average}%`, note: "Across saved attempts", icon: ChartNoAxesCombined },
            { label: "Courses enrolled", value: String(courses.filter((course) => course.enrolled).length), note: "Free learning access", icon: GraduationCap },
          ].map((metric) => {
            const Icon = metric.icon;
            return <Card key={metric.label} className="flex items-center gap-3">
              <IconBadge><Icon className="size-5" /></IconBadge>
              <div className="min-w-0"><p className="metric-value">{loading ? "…" : metric.value}</p><p className="text-sm font-bold">{metric.label}</p><p className="text-xs text-muted">{metric.note}</p></div>
            </Card>;
          })}
        </section>
        </>
      ) : (
        <Card className="flex flex-wrap items-center justify-between gap-4">
          <div><p className="font-display text-xl font-extrabold">Create your private learning account</p><p className="mt-1 text-sm text-muted">Use email and password to save your plan, courses and results across sessions.</p></div>
          <Link to="/login" className="btn-primary">Create account <ArrowRight className="size-4" /></Link>
        </Card>
      )}

      <section>
        <SectionHeading title="Your workspace" description="The main areas of ISSB Master, arranged for quick access." />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {QUICK_ACTIONS.map((item) => {
            const Icon = item.icon;
            return <Link key={item.to} to={item.to} className="action-card group p-4">
              <div className="flex items-center justify-between"><IconBadge><Icon className="size-5" /></IconBadge><ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" /></div>
              <p className="mt-5 font-display text-lg font-extrabold">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
            </Link>;
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <Card>
          <SectionHeading title="Assessment learning map" description="A study framework, not a fixed official timetable." action={<Link to="/learn" className="text-sm font-bold text-primary">Open library <ArrowRight className="ml-1 inline size-4" /></Link>} />
          <div className="mt-2 space-y-3">
            {DAY_MAP.map((item, index) => <div key={item.day} className="flex gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-xs font-extrabold text-primary">{String(index + 1).padStart(2, "0")}</span>
              <div><p className="font-semibold">{item.title}</p><p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p></div>
            </div>)}
          </div>
        </Card>
        <div className="space-y-4">
          <Card>
            <div className="flex items-center gap-3"><IconBadge><CalendarDays className="size-5" /></IconBadge><div><p className="font-display text-lg font-extrabold">Your active plan</p><p className="text-xs text-muted">Personal schedule</p></div></div>
            {plan ? <><p className="mt-4 text-base font-bold">{plan.title}</p><p className="mt-1 text-sm text-muted">{plan.days} days · started {plan.startDate}</p></> : <p className="mt-4 text-sm text-muted">{signedIn ? "Choose a 7, 14 or 30-day plan to organise your learning." : "Sign in to save your selected plan."}</p>}
            <Link to="/plan" className="btn-secondary mt-4 w-full">{plan ? "Continue plan" : "Choose a plan"} <ArrowRight className="size-4" /></Link>
          </Card>
          <Card>
            <div className="flex items-center gap-3"><IconBadge><Clock3 className="size-5" /></IconBadge><div><p className="font-display text-lg font-extrabold">A steady routine</p><p className="text-xs text-muted">A practical reminder</p></div></div>
            <p className="mt-4 text-sm leading-relaxed text-muted">Short sessions, explanations and regular review are more useful than trying to memorise everything in one sitting.</p>
            <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-primary"><CheckCircle2 className="size-4" /> Learn · Practise · Review</p>
          </Card>
        </div>
      </section>

      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3"><IconBadge><Layers3 className="size-5" /></IconBadge><div><p className="font-display text-lg font-extrabold">Explore structured courses</p><p className="text-sm text-muted">Foundation, reasoning, knowledge and communication modules.</p></div></div>
        <Link to="/courses" className="btn-secondary">Browse courses <BookOpen className="size-4" /></Link>
      </Card>
    </div>
  );
}
