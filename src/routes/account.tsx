import { useEffect, useRef, useState } from "react";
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
  const { authPending, signedIn, userId, me, refresh } = useMe();
  const activeUserId = useRef(userId);
  activeUserId.current = userId;
  const currentMe = me?.userId === userId ? me : null;
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [city, setCity] = useState("");
  const [service, setService] = useState("Army");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const profileReady = Boolean(userId && loadedUserId === userId && me?.userId === userId);

  useEffect(() => {
    setLoadedUserId(null);
    setFullName(""); setUsername(""); setCity(""); setService("Army");
    setErr(""); setOk(""); setCurrent(""); setNext("");
  }, [userId]);

  useEffect(() => {
    if (!userId || !me || me.userId !== userId) return;
    setFullName(me.fullName ?? ""); setUsername(me.username ?? "");
    setCity(me.city ?? ""); setService(me.service ?? "Army");
    setLoadedUserId(userId);
  }, [me, userId]);

  if (authPending) return <div className="skeleton h-40 rounded-2xl" />;
  if (!signedIn) return <div><PageTitle kicker="ACCOUNT" title="Sign in to manage your account" /><Link to="/login" className="text-primary">Open sign in</Link></div>;

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (!profileReady || !userId || activeUserId.current !== userId) return;
    setErr(""); setOk("");
    try {
      await saveProfile({ data: { fullName, username, city, service } });
      if (activeUserId.current === userId) { setOk("Profile updated."); refresh(); }
    } catch (error) {
      if (activeUserId.current === userId) setErr(error instanceof Error ? error.message : "Profile could not be saved.");
    }
  }
  async function onPass(e: React.FormEvent) {
    e.preventDefault();
    if (!profileReady || !userId || activeUserId.current !== userId) return;
    setErr(""); setOk("");
    if (next.length < 8) { setErr("New password must be at least 8 characters."); return; }
    const result = await authClient.changePassword({ currentPassword: current, newPassword: next, revokeOtherSessions: true });
    if (activeUserId.current !== userId) return;
    if (result.error) setErr(result.error.message || "Password could not be changed.");
    else { setOk("Password updated. Other sessions were signed out."); setCurrent(""); setNext(""); }
  }

  return <div className="mx-auto max-w-3xl">
    <PageTitle kicker="YOUR ACCOUNT" title="Profile & security" lede="Your email is your sign-in identity. Your public username is unique. Keep your password private." />
    {err ? <p role="alert" className="mb-3 rounded-xl bg-bad/10 p-3 text-sm text-bad">{err}</p> : null}
    {ok ? <p className="mb-3 rounded-xl bg-good/10 p-3 text-sm text-good">{ok}</p> : null}
    <PreparationTrackSelector />
    {profileReady && userId ? <IssbBiodataPractice userId={userId} /> : <Card><p role="status" className="text-sm text-muted">Loading this account’s private preparation workspace…</p></Card>}
    <Card>
      <div className="mb-5 flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><UserRound /></span><div><h2 className="font-display text-lg font-extrabold">Learner profile</h2><p className="text-xs text-muted">Account details and study preferences</p></div></div>
      <div className="mb-4 rounded-xl border border-line bg-bg-soft p-3"><p className="text-[11px] font-bold uppercase tracking-wider text-muted">Sign-in email</p><p className="mt-1 flex items-center gap-2 text-sm font-semibold"><Mail className="size-4 text-primary" />{currentMe?.email ?? "—"}</p></div>
      <div className="mb-4 rounded-xl border border-line bg-bg-soft p-3"><p className="text-[11px] font-bold uppercase tracking-wider text-muted">Account reference</p><p className="mt-1 break-all font-mono text-xs text-muted">{currentMe?.userId ?? "—"}</p><p className="mt-2 text-xs text-muted">This is your account ID, not a password. The owner uses it only when configuring private owner access on the server.</p></div>
      <form onSubmit={onSave} aria-busy={!profileReady}>
        <Field label="Real name"><input disabled={!profileReady} className={inputCls} value={profileReady ? fullName : ""} onChange={(e) => setFullName(e.target.value)} required minLength={3} /></Field>
        <Field label="Unique username"><input disabled={!profileReady} className={inputCls} value={profileReady ? username : ""} onChange={(e) => setUsername(e.target.value)} required minLength={3} /></Field>
        <div className="grid gap-3 sm:grid-cols-2"><Field label="City (optional)"><input disabled={!profileReady} className={inputCls} value={profileReady ? city : ""} onChange={(e) => setCity(e.target.value)} /></Field><Field label="Preferred service"><select disabled={!profileReady} className={inputCls} value={profileReady ? service : "Army"} onChange={(e) => setService(e.target.value)}><option>Army</option><option>Navy</option><option>PAF</option><option>Not decided</option></select></Field></div>
        <Btn type="submit" disabled={!profileReady}>Save profile</Btn>
      </form>
    </Card>
    <Card className="mt-4">
      <div className="mb-4 flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><ShieldCheck /></span><div><h2 className="font-display text-lg font-extrabold">Password & sessions</h2><p className="text-xs text-muted">Change your password securely</p></div></div>
      <form onSubmit={onPass}>
        <Field label="Current password"><input disabled={!profileReady} className={inputCls} type="password" autoComplete="current-password" value={profileReady ? current : ""} onChange={(e) => setCurrent(e.target.value)} required /></Field>
        <Field label="New password"><input disabled={!profileReady} className={inputCls} type="password" autoComplete="new-password" value={profileReady ? next : ""} onChange={(e) => setNext(e.target.value)} required minLength={8} /></Field>
        <Btn type="submit" tone="ghost" disabled={!profileReady}>Update password</Btn>
      </form>
      <div className="mt-6 border-t border-line pt-4"><UserButton /></div>
    </Card>
  </div>;
}
