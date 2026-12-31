import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Lightbulb, MessageSquareText, Send } from "lucide-react";
import { FeatureGate, Card, Field, PageTitle, inputCls, Btn } from "@/components/shell";
import { useMe } from "@/components/me";
import { listMyFeedback, submitFeedback } from "@/lib/issb/api";

type FeedbackRow = { id: number; category: string; message: string; status: string; created_at: string };
export const Route = createFileRoute("/feedback")({ component: FeedbackPageGated });

function FeedbackPage() {
  const { signedIn, authPending, userId } = useMe();
  const activeUserId = useRef(userId);
  activeUserId.current = userId;
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [category, setCategory] = useState("idea");
  const [message, setMessage] = useState("");
  const [rows, setRows] = useState<FeedbackRow[]>([]);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!signedIn || !userId) {
      setRows([]); setLoadedUserId(null); setLoading(false); setMessage(""); setNotice(""); setError(""); setLoadError(""); setBusy(false);
      return;
    }
    let cancelled = false;
    setLoadedUserId(null); setLoading(true); setRows([]); setMessage(""); setNotice(""); setError(""); setLoadError(""); setBusy(false);
    listMyFeedback()
      .then((items) => { if (!cancelled) { setRows(items); setLoadedUserId(userId); setLoadError(""); } })
      .catch(() => { if (!cancelled) { setRows([]); setLoadError("Your feedback history could not be loaded. Retry before submitting."); setLoadedUserId(userId); } })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [signedIn, userId, reloadKey]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const requestUserId = userId;
    if (!requestUserId || loadedUserId !== requestUserId || activeUserId.current !== requestUserId || loadError) return;
    setBusy(true); setError(""); setNotice("");
    try {
      await submitFeedback({ data: { category, message } });
      const updated = await listMyFeedback();
      if (activeUserId.current === requestUserId) { setMessage(""); setNotice("Thank you. Your feedback is saved for review."); setRows(updated); }
    } catch (reason) {
      if (activeUserId.current === requestUserId) setError(reason instanceof Error ? reason.message : "Feedback could not be submitted.");
    } finally {
      if (activeUserId.current === requestUserId) setBusy(false);
    }
  }
  if (authPending || (signedIn && (!userId || loadedUserId !== userId || loading))) return <div className="skeleton h-48 rounded-3xl" />;
  if (!signedIn) return <div><PageTitle kicker="FEEDBACK" title="Help improve the academy" lede="Sign in to submit suggestions and track their review status." /><Link to="/login" className="btn-primary">Sign in <Send className="size-4" /></Link></div>;
  return <div className="space-y-6">
    <PageTitle kicker="PRODUCT FEEDBACK" title="Tell us what should improve next" lede="Report incorrect facts, request a topic, or describe a bug. Do not include passwords, API keys, phone numbers or sensitive personal details." />
    <div className="grid gap-4 lg:grid-cols-[1fr_.8fr]">
      <Card>
        <div className="mb-4 flex items-center gap-3"><span className="rounded-xl bg-primary/10 p-2 text-primary"><MessageSquareText className="size-5" /></span><div><h2 className="font-display text-lg font-extrabold">New suggestion</h2><p className="text-xs text-muted">Your message is visible to the academy review team.</p></div></div>
        <form onSubmit={send}>
          <Field label="Suggestion type"><select disabled={loadedUserId !== userId || busy} className={inputCls} value={category} onChange={(e) => setCategory(e.target.value)}><option value="idea">New feature or idea</option><option value="content">New learning topic</option><option value="correction">Incorrect fact or correction</option><option value="bug">Bug or technical issue</option><option value="accessibility">Design or accessibility</option><option value="other">Other</option></select></Field>
          <Field label="Your message"><textarea disabled={loadedUserId !== userId || busy} className={`${inputCls} min-h-36`} value={message} onChange={(e) => setMessage(e.target.value)} minLength={10} maxLength={1200} required placeholder="Describe the feature, topic, correction or issue…" /></Field>
          <div className="flex items-center justify-between gap-3"><span className="text-xs text-muted">{message.length}/1200 characters</span><Btn type="submit" disabled={busy || loadedUserId !== userId || Boolean(loadError) || message.trim().length < 10}>{busy ? "Submitting…" : "Submit feedback"} <Send className="size-4" /></Btn></div>
        </form>
        {error ? <p role="alert" className="mt-3 text-sm text-bad">{error}</p> : null}{notice ? <p role="status" className="mt-3 text-sm text-good">{notice}</p> : null}
      </Card>
      <Card>
        <div className="flex items-center gap-3"><span className="rounded-xl bg-gold/10 p-2 text-gold"><Lightbulb className="size-5" /></span><div><h2 className="font-display text-lg font-extrabold">Helpful feedback format</h2><p className="text-xs text-muted">A short structure makes reports easier to review.</p></div></div>
        <ol className="mt-4 space-y-3 text-sm text-muted"><li><b className="text-fg">1. Where?</b><p>Which page, lesson, quiz or device were you using?</p></li><li><b className="text-fg">2. What happened?</b><p>Describe what you expected and what you actually saw.</p></li><li><b className="text-fg">3. What would help?</b><p>Suggest the correction or learning content you need.</p></li></ol>
      </Card>
    </div>
    <section className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl font-extrabold">Your submitted feedback</h2><button type="button" className="btn-secondary min-h-9 px-3 text-xs" disabled={loading} onClick={() => setReloadKey((value) => value + 1)}>Refresh history</button></div>{loadError ? <p role="alert" className="text-sm text-bad">{loadError}</p> : null}{error ? <p role="alert" className="text-sm text-bad">{error}</p> : null}{rows.length ? rows.map((row) => <Card key={row.id}><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold capitalize">{row.category.replaceAll("_", " ")}</p><span className={`pill ${row.status === "done" ? "text-good" : row.status === "reviewing" ? "text-gold" : ""}`}>{row.status}</span></div><p className="mt-2 whitespace-pre-wrap text-sm text-muted">{row.message}</p><p className="mt-3 text-xs text-muted">{row.created_at.slice(0, 16)}</p></Card>) : <p className="text-sm text-muted">No suggestions submitted yet.</p>}</section>
  </div>;
}

function FeedbackPageGated() { return <FeatureGate feature="feedback"><FeedbackPage /></FeatureGate>; }
