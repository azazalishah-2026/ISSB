import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { authClient } from "@/lib/auth/client";
import { saveProfile } from "@/lib/issb/api";
import { useMe } from "@/components/me";
import { Btn, Card, Field, PageTitle, inputCls } from "@/components/shell";
import { UserButton } from "@/lib/auth/gates";
import { PreparationTrackSelector } from "@/components/preparation-track-selector";
import { IssbBiodataPractice } from "@/components/issb-biodata-practice";
import { Mail, ShieldCheck, UserRound } from "lucide-react";

export const Route = createFileRoute("/account")({ component: Account });

function Account() {
  const { authPending, signedIn, me, refresh } = useMe();
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [city, setCity] = useState("");
  const [service, setService] = useState("Army");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!me || ready) return;
    setFullName(me.fullName ?? ""); setUsername(me.username ?? "");
    setCity(me.city ?? ""); setService(me.service ?? "Army"); setReady(true);
  }, [me, ready]);

  if (authPending) return <div className="skeleton h-40 rounded-2xl" />;
  if (!signedIn) return <div><PageTitle kicker="ACCOUNT" title="Sign in to manage your account" /><Link to="/login" className="text-primary">Open sign in</Link></div>;

  async function onSave(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setOk("");
    try { await saveProfile({ data: { fullName, username, city, service } }); setOk("Profile updated."); refresh(); }
    catch (error) { setErr(error instanceof Error ? error.message : "Profile could not be saved."); }
  }
  async function onPass(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setOk("");
    if (next.length < 8) { setErr("New password must be at least 8 characters."); return; }
    const result = await authClient.changePassword({ currentPassword: current, newPassword: next, revokeOtherSessions: true });
    if (result.error) setErr(result.error.message || "Password could not be changed.");
    else { setOk("Password updated. Other sessions were signed out."); setCurrent(""); setNext(""); }
  }

  return <div className="mx-auto max-w-3xl">
    <PageTitle kicker="YOUR ACCOUNT" title="Profile & security" lede="Your email is your sign-in identity. Your public username is unique. Keep your password private." />
    {err ? <p role="alert" className="mb-3 rounded-xl bg-bad/10 p-3 text-sm text-bad">{err}</p> : null}
    {ok ? <p className="mb-3 rounded-xl bg-good/10 p-3 text-sm text-good">{ok}</p> : null}
    <PreparationTrackSelector />
    <IssbBiodataPractice userId={me?.userId ?? "unavailable"} />
    <Card>
      <div className="mb-5 flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><UserRound /></span><div><h2 className="font-display text-lg font-extrabold">Learner profile</h2><p className="text-xs text-muted">Account details and study preferences</p></div></div>
      <div className="mb-4 rounded-xl border border-line bg-bg-soft p-3"><p className="text-[11px] font-bold uppercase tracking-wider text-muted">Sign-in email</p><p className="mt-1 flex items-center gap-2 text-sm font-semibold"><Mail className="size-4 text-primary" />{me?.email ?? "—"}</p></div>
      <div className="mb-4 rounded-xl border border-line bg-bg-soft p-3"><p className="text-[11px] font-bold uppercase tracking-wider text-muted">Account reference</p><p className="mt-1 break-all font-mono text-xs text-muted">{me?.userId ?? "—"}</p><p className="mt-2 text-xs text-muted">This is your account ID, not a password. The owner uses it only when configuring private owner access on the server.</p></div>
      <form onSubmit={onSave}>
        <Field label="Real name"><input className={inputCls} value={fullName} onChange={(e) => setFullName(e.target.value)} required minLength={3} /></Field>
        <Field label="Unique username"><input className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} required minLength={3} /></Field>
        <div className="grid gap-3 sm:grid-cols-2"><Field label="City (optional)"><input className={inputCls} value={city} onChange={(e) => setCity(e.target.value)} /></Field><Field label="Preferred service"><select className={inputCls} value={service} onChange={(e) => setService(e.target.value)}><option>Army</option><option>Navy</option><option>PAF</option><option>Not decided</option></select></Field></div>
        <Btn type="submit">Save profile</Btn>
      </form>
    </Card>
    <Card className="mt-4">
      <div className="mb-4 flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><ShieldCheck /></span><div><h2 className="font-display text-lg font-extrabold">Password & sessions</h2><p className="text-xs text-muted">Change your password securely</p></div></div>
      <form onSubmit={onPass}>
        <Field label="Current password"><input className={inputCls} type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} required /></Field>
        <Field label="New password"><input className={inputCls} type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} required minLength={8} /></Field>
        <Btn type="submit" tone="ghost">Update password</Btn>
      </form>
      <div className="mt-6 border-t border-line pt-4"><UserButton /></div>
    </Card>
  </div>;
}
