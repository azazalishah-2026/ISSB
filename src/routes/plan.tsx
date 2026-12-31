import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, CheckCircle2, Circle, Clock3, RefreshCw, Sparkles } from "lucide-react";
import { FeatureGate, Card, PageTitle, SectionHeading } from "@/components/shell";
import { useMe } from "@/components/me";
import { PLAN_OPTIONS, buildPlanDays } from "@/data/plans";
import { getStudyPlan, listPlanCheckins, saveStudyPlan, setPlanCheckin, type PlanCheckin } from "@/lib/issb/api";
import { replacePlanCheckin, restorePlanCheckin } from "@/lib/issb/plan-checkins";

export const Route = createFileRoute("/plan")({ component: StudyPlanPageGated });

function StudyPlanPage() {
  const { signedIn, authPending, userId } = useMe();
  const activeUserId = useRef(userId);
  activeUserId.current = userId;
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const [code, setCode] = useState("14-day");
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [checkins, setCheckins] = useState<PlanCheckin[]>([]);
  const pendingCheckinsRef = useRef(new Set<string>());
  const [pendingCheckins, setPendingCheckins] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!signedIn || !userId) {
      setLoading(false); setLoadedUserId(null); setActiveCode(null); setCheckins([]); setBusy(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setLoadedUserId(null);
    setActiveCode(null); setCheckins([]); setCode("14-day");
    setBusy(false); setMessage(""); setError("");
    pendingCheckinsRef.current.clear(); setPendingCheckins(new Set());
    Promise.all([getStudyPlan(), listPlanCheckins()])
      .then(([plan, rows]) => {
        if (cancelled) return;
        setActiveCode(plan?.code ?? null);
        setCode(plan?.code ?? "14-day");
        setCheckins(rows);
        setLoadedUserId(userId);
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          setError(reason instanceof Error ? reason.message : "Plan could not load.");
          setLoadedUserId(userId);
        }
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [signedIn, userId, reloadKey]);

  const activePlan = PLAN_OPTIONS.find((item) => item.code === activeCode);
  const days = useMemo(() => activeCode ? buildPlanDays(activeCode) : [], [activeCode]);
  const activeTaskKeys = new Set(days.flatMap((day) => day.tasks.map((task) => task.key)));
  const done = checkins.filter((item) => item.completed && activeTaskKeys.has(item.taskKey)).length;
  const total = days.reduce((sum, day) => sum + day.tasks.length, 0);
  const percent = total ? Math.round((done / total) * 100) : 0;

  async function choosePlan() {
    const requestUserId = userId;
    if (!requestUserId || loadedUserId !== requestUserId || activeUserId.current !== requestUserId) return;
    setBusy(true); setError(""); setMessage("");
    try {
      await saveStudyPlan({ data: { code } });
      const rows = await listPlanCheckins();
      if (activeUserId.current === requestUserId) { setActiveCode(code); setCheckins(rows); setMessage("Your new study plan is saved."); }
    } catch (reason) { if (activeUserId.current === requestUserId) setError(reason instanceof Error ? reason.message : "Plan could not be saved."); }
    finally { if (activeUserId.current === requestUserId) setBusy(false); }
  }

  async function toggle(dayNumber: number, taskKey: string, completed: boolean) {
    const requestUserId = userId;
    if (!requestUserId || loadedUserId !== requestUserId || activeUserId.current !== requestUserId) return;
    const pendingKey = `${requestUserId}:${dayNumber}:${taskKey}`;
    if (pendingCheckinsRef.current.has(pendingKey)) return;

    pendingCheckinsRef.current.add(pendingKey);
    setPendingCheckins(new Set(pendingCheckinsRef.current));
    setError("");
    const previous = checkins.find((item) => item.dayNumber === dayNumber && item.taskKey === taskKey);
    setCheckins((current) => replacePlanCheckin(current, { dayNumber, taskKey, completed }));
    try {
      await setPlanCheckin({ data: { dayNumber, taskKey, completed } });
    } catch (reason) {
      if (activeUserId.current === requestUserId) {
        setCheckins((current) => restorePlanCheckin(current, dayNumber, taskKey, previous));
        setError(reason instanceof Error ? reason.message : "Progress could not save.");
      }
    } finally {
      pendingCheckinsRef.current.delete(pendingKey);
      if (activeUserId.current === requestUserId) setPendingCheckins(new Set(pendingCheckinsRef.current));
    }
  }

  if (authPending || (signedIn && (!userId || loadedUserId !== userId || loading))) return <div className="space-y-4"><div className="skeleton h-28 rounded-3xl" /><div className="skeleton h-44 rounded-3xl" /><p className="text-sm text-muted">Loading your saved study plan…</p></div>;
  if (!signedIn) return <div><PageTitle kicker="YOUR ROUTINE" title="Build a study plan" lede="Sign in to save a personal 7, 14, 30 or 45-day schedule and its check-ins." /><Link to="/login" className="btn-primary">Sign in to save your plan <ArrowRight className="size-4" /></Link></div>;

  return <div className="space-y-7">
    <PageTitle kicker="PERSONAL LEARNING PATH" title="A plan you can actually follow" lede="Choose a time horizon, then complete short learning tasks at your own pace. This is a study planner, not an official ISSB timetable." />
    {error ? <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-bad/30 bg-bad/10 p-3 text-sm text-bad"><span>{error}</span><button type="button" className="btn-secondary min-h-9 px-3" onClick={() => setReloadKey((value) => value + 1)}>Reload plan</button></div> : null}
    {message ? <p className="rounded-xl border border-good/30 bg-good/10 p-3 text-sm text-good">{message}</p> : null}
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {PLAN_OPTIONS.map((option) => <button key={option.code} type="button" onClick={() => setCode(option.code)} className={`action-card p-4 text-left ${code === option.code ? "border-primary/60 bg-primary/5" : ""}`}>
        <div className="flex items-center justify-between"><span className="rounded-xl bg-primary/10 p-2 text-primary"><CalendarDays className="size-5" /></span>{code === option.code ? <CheckCircle2 className="size-5 text-primary" /> : null}</div>
        <p className="mt-4 font-display text-lg font-extrabold">{option.title}</p>
        <p className="mt-1 text-sm text-muted">{option.subtitle}</p>
        <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-primary"><Clock3 className="size-3.5" /> {option.workload}</p>
      </button>)}
    </section>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="font-display text-lg font-extrabold">{activePlan ? `Active: ${activePlan.title}` : "Choose your plan"}</p><p className="text-sm text-muted">{activePlan ? `${done} of ${total} learning tasks completed` : "Your selection is saved to your account."}</p></div>
      <button type="button" className="btn-primary" onClick={choosePlan} disabled={busy || loadedUserId !== userId}>{busy ? "Saving…" : activeCode === code ? "Restart with this plan" : "Start this plan"} <RefreshCw className="size-4" /></button>
    </div>
    {activeCode ? <>
      <Card>
        <div className="flex items-end justify-between gap-4"><div><p className="eyebrow">PLAN PROGRESS</p><p className="metric-value mt-1">{percent}%</p></div><p className="text-sm text-muted">{done}/{total} tasks</p></div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} /></div>
      </Card>
      <section className="space-y-3">
        <SectionHeading title="Your learning calendar" description="Each day has short tasks with links to the relevant study area." />
        {days.map((day) => <Card key={day.day}>
          <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="eyebrow">DAY {String(day.day).padStart(2, "0")}</p><h2 className="mt-1 font-display text-lg font-extrabold">{day.title}</h2><p className="mt-1 text-sm text-muted">{day.focus}</p></div><span className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-muted">{day.tasks.filter((task) => checkins.some((row) => row.dayNumber === day.day && row.taskKey === task.key && row.completed)).length}/{day.tasks.length}</span></div>
          <div className="mt-4 space-y-2">{day.tasks.map((task) => {
            const completed = checkins.some((row) => row.dayNumber === day.day && row.taskKey === task.key && row.completed);
            return <div key={task.key} className="flex items-center gap-3 rounded-xl border border-line bg-bg-soft p-3">
              <button type="button" aria-label={completed ? "Mark task incomplete" : "Mark task complete"} aria-busy={pendingCheckins.has(`${userId}:${day.day}:${task.key}`)} disabled={loadedUserId !== userId || pendingCheckins.has(`${day.day}:${task.key}`)} onClick={() => toggle(day.day, task.key, !completed)} className="shrink-0 text-primary disabled:cursor-wait disabled:opacity-60">{completed ? <CheckCircle2 className="size-5" /> : <Circle className="size-5" />}</button>
              <div className="min-w-0 flex-1"><p className={`text-sm font-semibold ${completed ? "text-muted line-through" : ""}`}>{task.label}</p><p className="mt-1 text-xs text-muted">{task.minutes} min · {task.kind}</p></div>
              <a href={task.href} className="btn-secondary min-h-9 px-3 text-xs">Open <ArrowRight className="size-3.5" /></a>
            </div>;
          })}</div>
        </Card>)}
      </section>
      <p className="flex items-center gap-2 text-xs text-muted"><Sparkles className="size-4 text-primary" /> Missed days are fine. Continue from where you left off; consistency matters more than perfection.</p>
    </> : null}
  </div>;
}

function StudyPlanPageGated() { return <FeatureGate feature="plans"><StudyPlanPage /></FeatureGate>; }
