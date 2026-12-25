import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, BookOpen, CheckCircle2, CircleAlert, Database, KeyRound, LockKeyhole, MailCheck, Server, ShieldCheck, Users } from "lucide-react";
import { Card, FeatureGate, PageTitle } from "@/components/shell";
import { useMe } from "@/components/me";
import { adminApiStatus } from "@/lib/issb/api";

export const Route = createFileRoute("/api-center")({ component: ApiCenterGated });
type Status = { xaiConfigured: boolean; database: string; authEnabled: boolean; secretsVisible: false };

function ApiCenter() {
  const { signedIn, authPending, me } = useMe();
  const [status, setStatus] = useState<Status | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { if (me?.role === "owner") adminApiStatus().then(setStatus).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Status unavailable.")); }, [me?.role]);
  if (authPending) return <div className="skeleton h-52 rounded-3xl" />;
  if (!signedIn) return <div><PageTitle kicker="INTEGRATIONS" title="API centre" lede="The integration console is restricted to the academy owner." /><Link to="/login" className="text-primary">Sign in</Link></div>;
  if (me?.role !== "owner") return <div><PageTitle kicker="INTEGRATIONS" title="Owner access required" lede="API configuration is not visible to learner or support accounts." /><Link to="/" className="text-primary">Return to dashboard</Link></div>;
  const items = [
    { title: "Database", description: "Account records, practice history, course access and study-plan progress.", ok: status?.database === "PostgreSQL configured", detail: status?.database ?? "Checking…", icon: Database },
    { title: "Authentication", description: "Email and password sessions are handled by Better Auth.", ok: Boolean(status?.authEnabled), detail: status?.authEnabled ? "Enabled" : "Not configured", icon: LockKeyhole },
    { title: "AI coach provider", description: "Server-side xAI integration. Daily request limits are enforced per account.", ok: Boolean(status?.xaiConfigured), detail: status?.xaiConfigured ? "Server key configured" : "Not configured", icon: Activity },
    { title: "Secret handling", description: "Secret values are never returned to this page or the browser.", ok: status?.secretsVisible === false, detail: "Values hidden", icon: KeyRound },
  ];
  return <div className="space-y-6"><PageTitle kicker="OWNER TOOLS" title="API & integration centre" lede="A read-only view of server integration status. Add secrets through the hosting provider's environment settings, never in a public form." />
    {error ? <p role="alert" className="text-sm text-bad">{error}</p> : null}
    <div className="grid gap-3 md:grid-cols-2">{items.map((item) => { const Icon = item.icon; return <Card key={item.title}><div className="flex items-start justify-between gap-3"><span className="rounded-xl bg-primary/10 p-2 text-primary"><Icon className="size-5" /></span>{item.ok ? <CheckCircle2 className="size-5 text-good" /> : <CircleAlert className="size-5 text-warn" />}</div><h2 className="mt-4 font-display text-lg font-extrabold">{item.title}</h2><p className="mt-1 text-sm text-muted">{item.description}</p><p className="mt-4 text-sm font-semibold">{item.detail}</p></Card>; })}</div>
    <Card>
      <div className="flex items-center gap-3"><Server className="size-5 text-primary" /><h2 className="font-display text-lg font-extrabold">Server capability catalogue</h2></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {[
          { icon: ShieldCheck, title: "Identity & profile", detail: "Email/password sessions, unique username checks and learner profile updates." },
          { icon: BookOpen, title: "Courses & study plans", detail: "Authenticated enrolment, per-user course progress and 7/14/30-day check-ins." },
          { icon: Users, title: "Owner operations", detail: "Suspension, course assignment, publication and feature controls are checked on the server." },
          { icon: MailCheck, title: "Feedback inbox", detail: "Learner suggestions are stored for owner/support review with an audit trail." },
        ].map((item) => { const Icon = item.icon; return <div key={item.title} className="rounded-xl border border-line bg-bg-soft p-3"><Icon className="size-5 text-primary" /><p className="mt-2 font-semibold">{item.title}</p><p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p></div>; })}
      </div>
    </Card>
    <Card><div className="flex items-center gap-3"><Server className="size-5 text-primary" /><h2 className="font-display text-lg font-extrabold">Safe configuration rules</h2></div><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted"><li>Use server-only variables such as <code>DATABASE_URL</code>, <code>BETTER_AUTH_SECRET</code> and optional <code>XAI_API_KEY</code>.</li><li>Keep owner access in <code>ISSB_OWNER_USER_IDS</code>; use exact account IDs, not a shared master password.</li><li>Never prefix secrets with <code>VITE_</code> and never commit them to GitHub.</li><li>Rotate a key immediately if it was ever pasted into client code or a public issue.</li><li>AI calls from the coach are authenticated and limited. A missing provider key leaves normal learning features available.</li></ul></Card>
  </div>;
}

function ApiCenterGated() { return <FeatureGate feature="api-center"><ApiCenter /></FeatureGate>; }
