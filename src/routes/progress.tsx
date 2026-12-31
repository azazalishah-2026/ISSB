import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, BookOpen, ChartNoAxesCombined, CheckCircle2, Target } from "lucide-react";
import { FeatureGate, Card, IconBadge, PageTitle, SectionHeading } from "@/components/shell";
import { useMe } from "@/components/me";
import { getPiq, getStudyPlan, listAttempts, listPhysical, listCourses, type Attempt } from "@/lib/issb/api";
import { buildAdaptiveRecommendations } from "@/data/adaptive-learning";
import { loadProgressSnapshot } from "@/lib/issb/progress-snapshot";
import { MistakeNotebook } from "@/components/mistake-notebook";
import { SpacedRevision } from "@/components/spaced-revision";
import { buildTopicPerformance } from "@/data/topic-performance";
import type { Kind } from "@/data/bank";

export const Route = createFileRoute("/progress")({ component: ProgressGated });
function Progress() {
  const { authPending, signedIn, me } = useMe();
  const [rows, setRows] = useState<Attempt[]>([]);
  const [activityCount, setActivityCount] = useState(0);
  const [piqSaved, setPiqSaved] = useState(false);
  const [planTitle, setPlanTitle] = useState("No active plan");
  const [courseCount, setCourseCount] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    if (!signedIn || !me?.userId) { setLoading(false); setRows([]); setActivityCount(0); setPiqSaved(false); setPlanTitle("No active plan"); setCourseCount(0); return; }
    let cancelled = false;
    setLoading(true);
    setRows([]);
    setActivityCount(0);
    setPiqSaved(false);
    setPlanTitle("No active plan");
    setCourseCount(0);
    setError("");
    void loadProgressSnapshot({
      attempts: listAttempts,
      activity: listPhysical,
      piq: getPiq,
      plan: getStudyPlan,
      courses: listCourses,
    }).then((snapshot) => {
      if (cancelled) return;
      setRows(snapshot.attempts);
      setActivityCount(snapshot.activity.length);
      setPiqSaved(Boolean(snapshot.piq.payload));
      setPlanTitle(snapshot.plan?.title ?? "No active plan");
      setCourseCount(snapshot.courses.filter((course) => course.enrolled).length);
      setError(snapshot.errors.length
        ? `Some sections could not load: ${snapshot.errors.join(", ")}. Retry to refresh them.`
        : "");
    }).catch(() => {
      if (!cancelled) setError("Progress could not load. Please retry.");
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, [signedIn, me?.userId, reloadKey]);
  if (authPending || (signedIn && loading)) return <div className="space-y-3"><div className="skeleton h-52 rounded-3xl" /><p role="status" className="text-sm text-muted">Loading your saved learning record…</p></div>;
  if (!signedIn) return <div><PageTitle kicker="LEARNING RECORD" title="Sign in to view your progress" lede="Your practice history, plan, course enrolments and activity notes are private to your account." /><Link to="/login" className="btn-primary">Sign in</Link></div>;

  const average = rows.length ? Math.round(rows.reduce((sum, row) => sum + row.score, 0) / rows.length) : 0;
  const subjects = new Map<string, number[]>();
  rows.forEach((row) => subjects.set(row.kind, [...(subjects.get(row.kind) ?? []), row.score]));
  const coverage = [rows.length > 0, activityCount > 0, piqSaved, planTitle !== "No active plan", courseCount > 0].filter(Boolean).length;
  const recommendations = buildAdaptiveRecommendations(rows);
  const topicPerformance = buildTopicPerformance(rows);
  return <div className="space-y-7">
    <PageTitle kicker="YOUR LEARNING RECORD" title="Progress, not pressure" lede="Review what you have practised and choose the next topic. These figures are personal learning records, not official assessment scores or selection predictions." />
    {error ? <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-bad/30 bg-bad/10 p-3 text-sm text-bad"><span>{error}</span><button type="button" className="btn-secondary min-h-9 px-3" onClick={() => setReloadKey((value) => value + 1)}>Retry loading</button></div> : null}
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[
      [String(rows.length), "Practice attempts", Target], [`${average}%`, "Average practice score", ChartNoAxesCombined], [String(courseCount), "Courses enrolled", BookOpen], [String(coverage), "Workspace areas used", CheckCircle2],
    ].map(([value, label, Icon]) => { const Component = Icon as typeof Target; return <Card key={String(label)} className="flex items-center gap-3"><IconBadge><Component className="size-5" /></IconBadge><div><p className="metric-value">{String(value)}</p><p className="text-xs text-muted">{String(label)}</p></div></Card>; })}</div>
    <section className="space-y-3"><SectionHeading title="Recommended next practice" description="Suggestions use your saved attempts. Low scores are treated as review signals, not a judgement or selection prediction." /><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{recommendations.map((item) => <Card key={`${item.kind}:${item.topic ?? "all"}`} className="flex flex-col"><div className="flex items-start justify-between gap-2"><p className="font-bold">{item.title}</p><span className="pill">{item.averageScore === null ? "Start here" : `${item.averageScore}% average`}</span></div><p className="mt-2 flex-1 text-sm text-muted">{item.reason}</p><p className="mt-2 text-xs text-muted">{item.attempts} saved attempt{item.attempts === 1 ? "" : "s"}</p><Link to="/drill" search={{ kind: item.kind as never, topic: item.topic, level: "intermediate" }} className="btn-secondary mt-3 w-full">Practise this topic <ArrowRight className="size-4" /></Link></Card>)}</div></section>
    <section className="space-y-3">
      <SectionHeading title="Topic performance & question retry" description="Topic averages use your saved focused-topic attempts. Retry includes questions whose latest recorded result was incorrect or timed out." />
      {topicPerformance.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{topicPerformance.map((item) => <Card key={item.kind + ":" + item.topic} className="flex flex-col">
        <p className="font-bold capitalize">{item.kind.replaceAll("-", " ")} · {item.topic}</p>
        <div className="mt-3 flex items-end justify-between gap-3"><span className="metric-value">{item.averageScore}%</span><span className="text-xs text-muted">{item.attempts} attempt{item.attempts === 1 ? "" : "s"} · latest {item.latestScore}%</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${item.averageScore}%` }} /></div>
        {item.incorrectQuestionIds.length ? <Link to="/drill" search={{ kind: item.kind as Kind, topic: item.topic, level: "intermediate", questionIds: item.incorrectQuestionIds.join(",") }} className="btn-secondary mt-4 w-full">Retry {item.incorrectQuestionIds.length} missed question{item.incorrectQuestionIds.length === 1 ? "" : "s"}</Link> : <p className="mt-4 text-xs font-semibold text-good">No outstanding missed questions in the saved results.</p>}
      </Card>)}</div> : <Card><p className="text-sm text-muted">Complete a focused-topic drill to see topic averages and build an incorrect-question retry set. Older attempts remain available in your history.</p></Card>}
    </section>
    <section className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
      <Card><SectionHeading title="Subject review" description="Average score across your saved practice attempts." />{subjects.size ? <div className="mt-4 space-y-4">{[...subjects.entries()].map(([kind, scores]) => { const avg = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length); return <div key={kind}><div className="mb-2 flex justify-between gap-3 text-sm"><span className="font-semibold capitalize">{kind.replaceAll("-", " ")}</span><span className="text-primary">{avg}% · {scores.length} attempts</span></div><div className="h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${avg}%` }} /></div></div>; })}</div> : <p className="mt-4 text-sm text-muted">Your first completed practice set will appear here.</p>}</Card>
      <Card><IconBadge><Activity className="size-5" /></IconBadge><h2 className="mt-4 font-display text-lg font-extrabold">Your study rhythm</h2><p className="mt-2 text-sm text-muted">Active plan: {planTitle}. Activity entries: {activityCount}. Personal reflection notes: {piqSaved ? "saved" : "not saved yet"}.</p><div className="mt-4 space-y-2"><Link to="/plan" className="btn-secondary w-full">Continue study plan <ArrowRight className="size-4" /></Link><Link to="/practice" className="btn-secondary w-full">Choose a practice set <ArrowRight className="size-4" /></Link></div></Card>
    </section>
    {me?.userId ? <><MistakeNotebook key={me.userId} userId={me.userId} /><SpacedRevision key={me.userId} userId={me.userId} attempts={rows} /></> : <Card><p className="text-sm text-muted">Loading your private learning tools…</p></Card>}
    <section className="space-y-3"><SectionHeading title="Recent attempts" description="Your most recent saved results." />{rows.length ? rows.slice(0, 12).map((row) => <Card key={row.id} className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold capitalize">{row.kind.replaceAll("-", " ")}</p><p className="mt-1 text-xs text-muted">{row.createdAt.slice(0, 16)}</p></div><span className="font-display text-xl font-extrabold text-primary">{row.score}%</span></Card>) : <p className="text-sm text-muted">No saved tests yet. Start with a short practice set.</p>}</section>
  </div>;
}

function ProgressGated() { return <FeatureGate feature="progress"><Progress /></FeatureGate>; }
