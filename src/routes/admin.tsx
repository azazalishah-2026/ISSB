import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, BookOpen, Check, CircleAlert, Database, Lock, MessageSquareText, RefreshCw, Search, ShieldCheck, Users, Unlock, UserX } from "lucide-react";
import { useMe } from "@/components/me";
import { Btn, Card, Field, PageTitle, inputCls } from "@/components/shell";
import { adminAssignCourse, adminOverview, adminRecentAudit, adminSetCourse, adminSetEnrollmentStatus, adminSetFeature, adminSetUserStatus, adminUpdateFeedback } from "@/lib/issb/api";
import { useDebouncedValue } from "@/hooks/use-debounced-value";

type Overview = Awaited<ReturnType<typeof adminOverview>>;
type AuditRows = Awaited<ReturnType<typeof adminRecentAudit>>;
type Tab = "overview" | "accounts" | "courses" | "sections" | "feedback" | "audit";

export const Route = createFileRoute("/admin")({ component: AdminConsole });

function AdminConsole() {
  const { authPending, signedIn, me } = useMe();
  const [data, setData] = useState<Overview | null>(null);
  const [audit, setAudit] = useState<AuditRows>([]);
  const [tab, setTab] = useState<Tab>("overview");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 180);
  const [username, setUsername] = useState("");
  const [slug, setSlug] = useState("");
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const owner = me?.role === "owner";

  async function load() {
    setError("");
    try {
      const result = await adminOverview(); setData(result);
      const log = await adminRecentAudit().catch(() => []); setAudit(log);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Console could not load."); }
  }
  useEffect(() => { if (me?.role === "owner" || me?.role === "admin") void load(); }, [me?.role]);

  async function action(label: string, fn: () => Promise<unknown>) {
    setBusy(true); setError(""); setNotice("");
    try { await fn(); setNotice(label); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Action failed."); }
    finally { setBusy(false); }
  }

  const filteredUsers = useMemo(() => (data?.users ?? []).filter((user) => `${user.username} ${user.fullName} ${user.email}`.toLowerCase().includes(debouncedSearch.toLowerCase())), [data?.users, debouncedSearch]);
  if (authPending) return <div className="skeleton h-52 rounded-3xl" />;
  if (!signedIn) return <div><PageTitle kicker="ACADEMY CONTROL" title="Sign in required" /><Link to="/login" className="text-primary">Sign in</Link></div>;
  if (me?.role !== "owner" && me?.role !== "admin") return <div><PageTitle kicker="ACADEMY CONTROL" title="Restricted area" lede="Owner and authorised support roles only. Owner actions are protected by server-side allowlists." /><Link to="/" className="text-primary">Return home</Link></div>;

  const tabs: { id: Tab; label: string; icon: typeof ShieldCheck }[] = [
    { id: "overview", label: "Overview", icon: Activity },
    { id: "accounts", label: "Accounts", icon: Users },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "sections", label: "Sections", icon: Lock },
    { id: "feedback", label: "Feedback", icon: MessageSquareText },
    { id: "audit", label: "Audit log", icon: Database },
  ];
  const publishedCourses = (data?.courses ?? []).filter((course) => course.published);

  return <div className="space-y-6">
    <PageTitle kicker={owner ? "OWNER CONSOLE" : "SUPPORT CONSOLE"} title={owner ? "Academy control room" : "Support review desk"} lede={owner ? "Manage accounts, publish courses, assign one-to-one access and lock learning sections. Every privileged action is server-authorised and recorded." : "Review feedback and inspect the academy overview. Only the configured owner can suspend accounts, assign courses or change feature locks."} action={<button className="btn-secondary" type="button" onClick={() => void load()}><RefreshCw className="size-4" /> Refresh</button>} />
    {error ? <p role="alert" className="rounded-xl border border-bad/30 bg-bad/10 p-3 text-sm text-bad">{error}</p> : null}
    {notice ? <p role="status" className="rounded-xl border border-good/30 bg-good/10 p-3 text-sm text-good">{notice}</p> : null}
    <div className="flex gap-2 overflow-x-auto pb-1">{tabs.map((item) => { const Icon = item.icon; return <button key={item.id} type="button" onClick={() => setTab(item.id)} className={`shrink-0 rounded-xl px-3 py-2 text-sm font-semibold ${tab === item.id ? "bg-primary text-primary-ink" : "border border-line bg-surface text-muted"}`}><Icon className="mr-1.5 inline size-4" />{item.label}</button>; })}</div>

    {tab === "overview" ? <section className="grid gap-3 sm:grid-cols-3">{[
      [String(data?.users.length ?? 0), "Learner accounts"],
      [String(publishedCourses.length), "Published courses"],
      [String(data?.feedback.filter((item) => item.status === "open").length ?? 0), "Open feedback"],
    ].map(([value, label]) => <Card key={label}><p className="metric-value">{value}</p><p className="text-sm text-muted">{label}</p></Card>)}<Card className="sm:col-span-3"><p className="font-display text-lg font-extrabold">Access boundaries</p><p className="mt-2 text-sm text-muted">Owner controls are server-allowlisted. Support administrators can review feedback but cannot suspend accounts, lock sections or assign private courses. Do not share passwords or API keys.</p></Card></section> : null}

    {tab === "accounts" ? <section className="space-y-3">
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3"><Search className="size-4 text-muted" /><input className="w-full bg-transparent py-3 text-sm outline-none" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search username, name or email" /></div>
      {owner ? <Card><h2 className="font-display text-lg font-extrabold">Suspend or restore an account</h2><p className="mt-1 text-sm text-muted">Enter the unique username. The owner account is protected from suspension.</p><form className="mt-4 grid gap-3 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); void action("Account status updated.", () => adminSetUserStatus({ data: { username, suspended: true, reason } })); }}><Field label="Username"><input className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} required /></Field><Field label="Reason"><input className={inputCls} value={reason} onChange={(e) => setReason(e.target.value)} maxLength={240} /></Field><div className="md:col-span-2"><Btn type="submit" tone="danger" disabled={busy}>Suspend account <UserX className="size-4" /></Btn></div></form></Card> : null}
      {filteredUsers.map((user) => <Card key={user.userId}><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-semibold">{user.fullName || user.username}</p><p className="text-sm text-muted">@{user.username} · {user.email}</p><p className="mt-1 text-xs text-muted">{user.city || "No city"} · {user.service} · {user.role} · joined {user.createdAt.slice(0, 10)}</p></div><span className={`pill ${user.status === "active" ? "text-good" : "text-bad"}`}>{user.status}</span></div><p className="mt-3 text-xs text-muted">{user.tests} practice attempts · {user.avgScore}% average</p>{owner && user.status === "suspended" ? <button className="btn-secondary mt-3" type="button" disabled={busy} onClick={() => void action("Account restored.", () => adminSetUserStatus({ data: { username: user.username, suspended: false, reason: "" } }))}><Check className="size-4" /> Restore account</button> : null}</Card>)}
    </section> : null}

    {tab === "courses" ? <section className="space-y-3">
      {owner ? <Card><h2 className="font-display text-lg font-extrabold">Assign a course to one learner</h2><p className="mt-1 text-sm text-muted">Set a course to owner-assigned only, publish it, then assign it using the learner’s unique username.</p><form className="mt-4 grid gap-3 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); void action("Course assigned.", () => adminAssignCourse({ data: { username, slug, note } })); }}><Field label="Learner username"><input className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} required /></Field><Field label="Course"><select className={inputCls} value={slug} onChange={(e) => setSlug(e.target.value)} required><option value="">Choose published course</option>{publishedCourses.map((course) => <option key={course.slug} value={course.slug}>{course.title}</option>)}</select></Field><Field label="Private note (optional)"><input className={inputCls} value={note} onChange={(e) => setNote(e.target.value)} maxLength={200} /></Field><div className="flex items-end"><Btn type="submit" disabled={busy || !slug}>Assign access</Btn></div></form></Card> : null}
      {(data?.courses ?? []).map((course) => <Card key={course.slug}><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-display font-extrabold">{course.title}</h3><p className="mt-1 text-sm text-muted">{course.description}</p><p className="mt-2 text-xs text-muted">{course.level} · {course.enrollments} active enrollments · {course.selfEnroll ? "Open enrolment" : "Owner assignment only"}</p></div><span className={`pill ${course.published ? "text-good" : "text-warn"}`}>{course.published ? "Published" : "Draft"}</span></div>{owner ? <div className="mt-3 flex flex-wrap gap-2"><button className="btn-secondary" type="button" disabled={busy} onClick={() => void action("Course access settings updated.", () => adminSetCourse({ data: { slug: course.slug, title: course.title, description: course.description, level: course.level, published: course.published, selfEnroll: !course.selfEnroll } }))}>{course.selfEnroll ? "Make assigned-only" : "Allow self-enrolment"}</button><button className="btn-secondary" type="button" disabled={busy} onClick={() => void action(course.published ? "Course unpublished." : "Course published.", () => adminSetCourse({ data: { slug: course.slug, title: course.title, description: course.description, level: course.level, published: !course.published, selfEnroll: course.selfEnroll } }))}>{course.published ? "Unpublish" : "Publish"}</button></div> : null}</Card>)}
      {owner ? <Card><h3 className="font-display font-extrabold">Revoke or restore an individual course</h3><p className="mt-1 text-sm text-muted">This affects only the selected learner and course.</p><div className="mt-3 grid gap-3 md:grid-cols-2"><Field label="Username"><input className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} /></Field><Field label="Course"><select className={inputCls} value={slug} onChange={(e) => setSlug(e.target.value)}><option value="">Choose course</option>{(data?.courses ?? []).map((course) => <option key={course.slug} value={course.slug}>{course.title}</option>)}</select></Field></div><div className="mt-2 flex flex-wrap gap-2"><button className="btn-secondary" type="button" disabled={busy || !username || !slug} onClick={() => void action("Course access restored.", () => adminSetEnrollmentStatus({ data: { username, slug, active: true } }))}><Unlock className="size-4" /> Restore access</button><button className="btn-danger" type="button" disabled={busy || !username || !slug} onClick={() => void action("Course access revoked.", () => adminSetEnrollmentStatus({ data: { username, slug, active: false } }))}><Lock className="size-4" /> Revoke access</button></div></Card> : null}
    </section> : null}

    {tab === "sections" ? <section className="space-y-3">{owner ? (data?.flags ?? []).map((flag) => <Card key={flag.key}><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold capitalize">{flag.key.replaceAll("-", " ")}</p><p className="mt-1 text-sm text-muted">{flag.message || "No custom lock message."}</p></div><span className={`pill ${flag.enabled ? "text-good" : "text-warn"}`}>{flag.enabled ? "Enabled" : "Locked"}</span></div><button className={flag.enabled ? "btn-danger mt-3" : "btn-secondary mt-3"} type="button" disabled={busy} onClick={() => void action("Section setting saved.", () => adminSetFeature({ data: { key: flag.key, enabled: !flag.enabled, message: flag.enabled ? "This section is temporarily unavailable. Please check again later." : "" } }))}>{flag.enabled ? <><Lock className="size-4" /> Lock section</> : <><Unlock className="size-4" /> Unlock section</>}</button></Card>) : <Card><p className="text-sm text-muted">Only the configured owner can change section locks.</p></Card>}</section> : null}

    {tab === "feedback" ? <section className="space-y-3">{(data?.feedback ?? []).map((item) => <Card key={item.id}><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold">{item.category} · @{item.username}</p><span className="pill">{item.status}</span></div><p className="mt-3 whitespace-pre-wrap text-sm text-muted">{item.message}</p><p className="mt-2 text-xs text-muted">{item.createdAt.slice(0, 16)}</p><div className="mt-3 flex flex-wrap gap-2">{(["open", "reviewing", "done"] as const).map((status) => <button key={status} type="button" disabled={busy || item.status === status} className="btn-secondary min-h-9 px-3 text-xs" onClick={() => void action("Feedback status updated.", () => adminUpdateFeedback({ data: { id: item.id, status } }))}>{status}</button>)}</div></Card>)}{!data?.feedback.length ? <p className="text-sm text-muted">No feedback has been submitted.</p> : null}</section> : null}

    {tab === "audit" ? <section className="space-y-2">{audit.map((row) => <Card key={row.id}><div className="flex flex-wrap justify-between gap-2"><p className="font-semibold">{row.action}</p><p className="text-xs text-muted">{row.created_at.slice(0, 16)}</p></div><p className="mt-1 text-xs text-muted">{row.details || "—"}</p></Card>)}{!audit.length ? <p className="text-sm text-muted">No recorded admin actions yet.</p> : null}</section> : null}
    <p className="flex items-center gap-2 text-xs text-muted"><CircleAlert className="size-4" /> Owner actions require a server-side allowlist. No shared master password exists in the client application.</p>
  </div>;
}
