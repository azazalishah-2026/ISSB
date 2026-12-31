import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenCheck, Save, ShieldCheck, Trash2 } from "lucide-react";
import { getPiq, savePiq } from "@/lib/issb/api";
import { parsePiqPayload } from "@/lib/issb/piq-payload";
import { useMe } from "@/components/me";
import { FeatureGate, Btn, Card, Field, PageTitle, inputCls } from "@/components/shell";

export const Route = createFileRoute("/piq")({ component: PiqPageGated });
const FIELDS: { key: string; label: string; prompt: string; long?: boolean }[] = [
  { key: "education", label: "Education and learning", prompt: "Summarise your studies and subjects you enjoy." },
  { key: "interests", label: "Interests and hobbies", prompt: "Describe activities you genuinely enjoy and what you learn from them.", long: true },
  { key: "responsibilities", label: "Responsibilities and experiences", prompt: "Give one or two examples of helping, organising or contributing." , long: true },
  { key: "strengths", label: "Strengths with real examples", prompt: "Which qualities have you demonstrated, and when?", long: true },
  { key: "growth", label: "One area you are developing", prompt: "What are you learning to improve, and what practical steps are you taking?", long: true },
  { key: "motivation", label: "Why this service interests you", prompt: "Explain your genuine motivation in your own words.", long: true },
  { key: "serviceknowledge", label: "What you know about the service", prompt: "Summarise its responsibilities and what you have researched.", long: true },
  { key: "communication", label: "Languages and communication", prompt: "Which languages do you use comfortably and in what settings?", long: true },
  { key: "news", label: "A recent issue you followed", prompt: "Record the date, source, key facts and why the issue matters.", long: true },
];

function PiqPage() {
  const { authPending, signedIn, userId } = useMe();
  const accountId = userId ?? "";
  const [form, setForm] = useState<Record<string, string>>({});
  const [loadedAccountId, setLoadedAccountId] = useState<string | null>(null);
  const activeAccountId = useRef(accountId);
  activeAccountId.current = accountId;
  const profileLoaded = Boolean(accountId && loadedAccountId === accountId);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    if (!signedIn || !accountId) { setLoading(false); setForm({}); setLoadedAccountId(null); return; }
    let cancelled = false;
    setLoading(true);
    setLoadedAccountId(null);
    setForm({});
    setMessage("");
    setError("");
    setBusy(false);
    setLoadError("");
    getPiq()
      .then((result) => { if (!cancelled) { setForm(parsePiqPayload(result.payload)); setLoadedAccountId(accountId); } })
      .catch(() => { if (!cancelled) setLoadError("Saved notes could not be loaded. Your existing notes are protected. Retry before editing."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [signedIn, accountId, reloadKey]);
  if (authPending) return <div className="skeleton h-52 rounded-3xl" />;
  if (!signedIn) return <div><PageTitle kicker="PERSONAL REFLECTION" title="Your preparation notes" lede="Sign in to save private reflection notes for your own revision." /><Link to="/login" className="text-primary">Sign in</Link></div>;
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!profileLoaded || activeAccountId.current !== accountId) return;
    setBusy(true); setError(""); setMessage("");
    try {
      await savePiq({ data: { payload: JSON.stringify(form) } });
      if (activeAccountId.current === accountId) setMessage("Your preparation notes are saved.");
    } catch (reason) {
      if (activeAccountId.current === accountId) setError(reason instanceof Error ? reason.message : "Notes could not be saved.");
    } finally {
      if (activeAccountId.current === accountId) setBusy(false);
    }
  }
  async function clearSavedNotes() {
    if (!profileLoaded || activeAccountId.current !== accountId) return;
    if (!window.confirm("Clear all saved preparation notes for this account? This cannot be undone.")) return;
    setBusy(true); setError(""); setMessage("");
    try {
      await savePiq({ data: { payload: "{}" } });
      if (activeAccountId.current === accountId) {
        setForm({});
        setMessage("Saved preparation notes cleared from this account.");
      }
    } catch {
      if (activeAccountId.current === accountId) setError("Saved notes could not be cleared. Please retry.");
    } finally {
      if (activeAccountId.current === accountId) setBusy(false);
    }
  }
  return <div className="space-y-6"><PageTitle kicker="PERSONAL REFLECTION" title="Your own preparation profile" lede="Use this as a private reflection workbook, not a government PIQ form. Keep every answer truthful and consistent with your real experiences." />
    <Card className="flex items-start gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" /><div><p className="font-semibold">Privacy by design</p><p className="mt-1 text-sm text-muted">Do not enter CNIC, date of birth, home address, phone numbers, family income, passwords or another person's private details. This page only needs learning and reflection notes.</p></div></Card>
    {loading ? <p role="status" className="text-sm text-muted">Loading your saved preparation notes…</p> : null}
    {loadError ? <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-bad/30 bg-bad/10 p-3 text-sm text-bad"><span>{loadError}</span><button type="button" className="btn-secondary min-h-9 px-3" onClick={() => setReloadKey((value) => value + 1)}>Retry loading</button></div> : null}
    <form onSubmit={save} className="space-y-3">{FIELDS.map((field) => <Card key={field.key}><Field label={field.label} hint={field.prompt}>{field.long ? <textarea disabled={!profileLoaded || loading || Boolean(loadError)} className={`${inputCls} min-h-28`} maxLength={1200} value={profileLoaded ? form[field.key] ?? "" : ""} onChange={(e) => setForm((current) => ({ ...current, [field.key]: e.target.value }))} /> : <input disabled={!profileLoaded || loading || Boolean(loadError)} className={inputCls} maxLength={500} value={profileLoaded ? form[field.key] ?? "" : ""} onChange={(e) => setForm((current) => ({ ...current, [field.key]: e.target.value }))} />}</Field></Card>)}
      <div className="flex flex-wrap items-center justify-between gap-3"><span className="flex items-center gap-2 text-xs text-muted"><BookOpenCheck className="size-4" /> Review these notes before interview practice.</span><div className="flex flex-wrap gap-2"><button type="button" className="btn-secondary" onClick={clearSavedNotes} disabled={busy || !profileLoaded || loading || Boolean(loadError)}><Trash2 className="size-4" /> Clear saved notes</button><Btn type="submit" disabled={busy || !profileLoaded || loading || Boolean(loadError)}>{busy ? "Saving…" : "Save my notes"} <Save className="size-4" /></Btn></div></div>
    </form>
    {error ? <p role="alert" className="text-sm text-bad">{error}</p> : null}{message ? <p role="status" className="text-sm text-good">{message}</p> : null}
  </div>;
}

function PiqPageGated() { return <FeatureGate feature="piq"><PiqPage /></FeatureGate>; }
