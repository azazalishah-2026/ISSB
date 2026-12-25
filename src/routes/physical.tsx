import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, CalendarDays, Clock3, HeartPulse, Leaf } from "lucide-react";
import { useMe } from "@/components/me";
import { FeatureGate, Btn, Card, Field, PageTitle, inputCls } from "@/components/shell";
import { listPhysical, savePhysical, type ActivityLog } from "@/lib/issb/api";

export const Route = createFileRoute("/physical")({ component: PhysicalPageGated });
const ACTIVITY_OPTIONS = [
  ["walk", "Walking"], ["recreation", "Recreational activity"], ["team-sport", "Team sport"], ["mobility", "Gentle mobility"], ["other", "Other comfortable activity"],
] as const;

function PhysicalPage() {
  const { authPending, signedIn } = useMe();
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [activityType, setActivityType] = useState("walk");
  const [duration, setDuration] = useState("20");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (signedIn) listPhysical().then(setLogs).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Activity log unavailable.")); }, [signedIn]);
  if (authPending) return <div className="skeleton h-52 rounded-3xl" />;
  if (!signedIn) return <div><PageTitle kicker="WELLBEING" title="Your activity journal" lede="Sign in to keep a private record of balanced, comfortable activity." /><Link to="/login" className="text-primary">Sign in</Link></div>;

  const totalMinutes = logs.reduce((sum, row) => sum + row.durationMinutes, 0);
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(""); setNotice("");
    try { await savePhysical({ data: { activityType, durationMinutes: Number(duration) || 0, note } }); setLogs(await listPhysical()); setNote(""); setNotice("Activity note saved to your account."); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Activity could not be saved."); }
    finally { setBusy(false); }
  }
  return <div className="space-y-6">
    <PageTitle kicker="BALANCED ROUTINE" title="Activity & wellbeing journal" lede="Record comfortable activities and recovery. This is not an official fitness test or a performance target sheet." />
    <div className="grid gap-3 sm:grid-cols-3">{[[String(logs.length), "Activity entries", Activity], [String(totalMinutes), "Minutes recorded", Clock3], [String(new Set(logs.map((item) => item.createdAt.slice(0, 10))).size), "Days recorded", CalendarDays]].map(([value, label, Icon]) => { const Component = Icon as typeof Activity; return <Card key={String(label)} className="flex items-center gap-3"><span className="rounded-xl bg-primary/10 p-2 text-primary"><Component className="size-5" /></span><div><p className="metric-value">{String(value)}</p><p className="text-xs text-muted">{String(label)}</p></div></Card>; })}</div>
    <div className="grid gap-4 lg:grid-cols-[1fr_.85fr]">
      <Card><div className="mb-4 flex items-center gap-3"><span className="rounded-xl bg-primary/10 p-2 text-primary"><Activity className="size-5" /></span><div><h2 className="font-display text-lg font-extrabold">Add an activity entry</h2><p className="text-xs text-muted">Optional personal record</p></div></div>
        <form onSubmit={save}><Field label="Activity"><select className={inputCls} value={activityType} onChange={(e) => setActivityType(e.target.value)}>{ACTIVITY_OPTIONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></Field><Field label="Duration in minutes"><input className={inputCls} type="number" min="1" max="240" value={duration} onChange={(e) => setDuration(e.target.value)} required /></Field><Field label="Optional note"><textarea className={`${inputCls} min-h-24`} maxLength={240} value={note} onChange={(e) => setNote(e.target.value)} placeholder="How did the activity feel? Did you take time to recover?" /></Field><Btn type="submit" disabled={busy}>{busy ? "Saving…" : "Save activity"}</Btn></form>
        {error ? <p role="alert" className="mt-3 text-sm text-bad">{error}</p> : null}{notice ? <p role="status" className="mt-3 text-sm text-good">{notice}</p> : null}
      </Card>
      <Card><div className="flex items-center gap-3"><span className="rounded-xl bg-good/10 p-2 text-good"><HeartPulse className="size-5" /></span><h2 className="font-display text-lg font-extrabold">Keep it balanced</h2></div><ul className="mt-4 space-y-3 text-sm text-muted"><li className="flex gap-2"><Leaf className="mt-0.5 size-4 shrink-0 text-good" />Choose activities you enjoy and can do comfortably.</li><li className="flex gap-2"><Leaf className="mt-0.5 size-4 shrink-0 text-good" />Rest and recovery are part of a healthy routine.</li><li className="flex gap-2"><Leaf className="mt-0.5 size-4 shrink-0 text-good" />Do not chase maximum repetitions, speed or appearance-based goals.</li><li className="flex gap-2"><Leaf className="mt-0.5 size-4 shrink-0 text-good" />Any assessment activity must remain under authorised staff supervision. Never recreate obstacle equipment yourself.</li></ul></Card>
    </div>
    <section className="space-y-3"><h2 className="font-display text-xl font-extrabold">Recent entries</h2>{logs.length ? logs.slice(0, 12).map((row) => <Card key={row.id}><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold capitalize">{row.activityType.replaceAll("-", " ")}</p><span className="pill">{row.durationMinutes} min</span></div><p className="mt-1 text-xs text-muted">{row.createdAt.slice(0, 16)}</p>{row.note ? <p className="mt-2 text-sm text-muted">{row.note}</p> : null}</Card>) : <p className="text-sm text-muted">No entries yet.</p>}</section>
  </div>;
}

function PhysicalPageGated() { return <FeatureGate feature="activity-log"><PhysicalPage /></FeatureGate>; }
