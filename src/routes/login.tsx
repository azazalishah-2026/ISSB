import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { checkUsernameAvailable, saveProfile } from "@/lib/issb/api";
import { validPassword, validUsername } from "@/lib/issb/validation";
import { useMe } from "@/components/me";
import { Field, inputCls } from "@/components/shell";

export const Route = createFileRoute("/login")({ component: Login });
type Tab = "in" | "up";

function Login() {
  const [tab, setTab] = useState<Tab>("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [city, setCity] = useState("");
  const [service, setService] = useState("Army");
  const [showPassword, setShowPassword] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [busy, setBusy] = useState(false);
  const [usernameState, setUsernameState] = useState("");
  const nav = useNavigate();
  const { refresh } = useMe();

  async function checkName() {
    const candidate = validUsername(username);
    if (!candidate) { setUsernameState("Use 3–20 letters, numbers or underscores; start with a letter."); return; }
    try {
      const result = await checkUsernameAvailable({ data: { username: candidate } });
      setUsernameState(result.message);
    } catch {
      setUsernameState("Username will be checked when you create the account.");
    }
  }

  async function signIn(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setOk("");
    const cleanEmail = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) return setErr("Enter a valid email address.");
    setBusy(true);
    try {
      const result = await authClient.signIn.email({ email: cleanEmail, password });
      if (result.error) throw new Error(result.error.message || "Email or password did not match.");
      refresh(); await nav({ to: "/" });
    } catch (error) { setErr(error instanceof Error ? error.message : "Sign in failed."); }
    finally { setBusy(false); }
  }

  async function signUp(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setOk("");
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = fullName.trim().replace(/\s+/g, " ");
    const cleanUsername = validUsername(username);
    const validPass = validPassword(password);
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) return setErr("Enter a valid email address.");
    if (cleanName.length < 3 || cleanName.length > 80) return setErr("Enter your real name (3–80 characters).");
    if (!cleanUsername) return setErr("Username must be 3–20 characters and start with a letter.");
    if (!validPass) return setErr("Password must be at least 8 characters and include letters and numbers.");
    setBusy(true);
    try {
      const availability = await checkUsernameAvailable({ data: { username: cleanUsername } });
      if (!availability.available) throw new Error("That username is already in use.");
      const created = await authClient.signUp.email({ email: cleanEmail, password: validPass, name: cleanName });
      if (created.error) throw new Error(created.error.message || "Account could not be created.");
      const signedIn = await authClient.signIn.email({ email: cleanEmail, password: validPass });
      if (signedIn.error) throw new Error("Account created. Please sign in with your email and password.");
      await saveProfile({ data: { username: cleanUsername, fullName: cleanName, city, service } });
      refresh(); await nav({ to: "/" });
    } catch (error) { setErr(error instanceof Error ? error.message : "Account creation failed."); }
    finally { setBusy(false); }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
      <section className="hero-panel relative flex min-h-[300px] flex-col justify-between overflow-hidden p-6 sm:p-8">
        <div className="relative z-10">
          <span className="pill"><ShieldCheck className="size-3.5" /> Candidate workspace</span>
          <h1 className="mt-6 max-w-lg font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">Your preparation. <span className="text-primary">One clear path.</span></h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">Create a private account to save your study plan, course progress, practice attempts and learning notes across devices.</p>
        </div>
        <div className="relative z-10 mt-8 grid grid-cols-3 gap-2">
          {[ ["01", "Learn"], ["02", "Practice"], ["03", "Review"] ].map(([n, label]) => <div key={n} className="rounded-xl border border-white/10 bg-black/10 p-3"><p className="font-display text-xl font-extrabold text-primary">{n}</p><p className="mt-1 text-xs font-semibold text-white/80">{label}</p></div>)}
        </div>
        <div className="pointer-events-none absolute -bottom-20 -right-12 size-64 rounded-full border border-primary/15" />
        <div className="pointer-events-none absolute -bottom-10 -right-2 size-40 rounded-full border border-primary/20" />
      </section>

      <section className="surface-card p-5 sm:p-7">
        <div className="mb-6 flex rounded-xl border border-line bg-bg-soft p-1">
          <button type="button" onClick={() => { setTab("in"); setErr(""); }} className={`min-h-10 flex-1 rounded-lg text-sm font-bold ${tab === "in" ? "bg-surface-3 text-primary" : "text-muted"}`}>Sign in</button>
          <button type="button" onClick={() => { setTab("up"); setErr(""); }} className={`min-h-10 flex-1 rounded-lg text-sm font-bold ${tab === "up" ? "bg-surface-3 text-primary" : "text-muted"}`}>Create account</button>
        </div>
        <p className="eyebrow">{tab === "in" ? "WELCOME BACK" : "JOIN THE ACADEMY"}</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold">{tab === "in" ? "Continue learning" : "Set up your profile"}</h2>
        <p className="mt-2 text-sm text-muted">{tab === "in" ? "Use the email and password linked to your account." : "A unique username and your real name help keep your learning record organised."}</p>
        {err ? <div role="alert" className="mt-4 rounded-xl border border-bad/30 bg-bad/10 p-3 text-sm text-bad">{err}</div> : null}
        {ok ? <p className="mt-4 rounded-xl border border-good/30 bg-good/10 p-3 text-sm text-good">{ok}</p> : null}
        <form onSubmit={tab === "in" ? signIn : signUp} className="mt-5">
          {tab === "up" ? <>
            <Field label="Real name"><div className="relative"><UserRound className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted" /><input className={`${inputCls} pl-10`} value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" required placeholder="Your full name" /></div></Field>
            <Field label="Unique username" hint={usernameState || "3–20 characters. Letters, numbers and underscores."}><input className={inputCls} value={username} onChange={(e) => { setUsername(e.target.value); setUsernameState(""); }} onBlur={() => void checkName()} autoComplete="username" required placeholder="your_username" /></Field>
          </> : null}
          <Field label="Email address"><div className="relative"><Mail className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted" /><input className={`${inputCls} pl-10`} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" type="email" required placeholder="name@example.com" /></div></Field>
          {tab === "up" ? <>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="City (optional)"><input className={inputCls} value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" /></Field>
              <Field label="Preferred service"><select className={inputCls} value={service} onChange={(e) => setService(e.target.value)}><option>Army</option><option>Navy</option><option>PAF</option><option>Not decided</option></select></Field>
            </div>
          </> : null}
          <Field label="Password" hint={tab === "up" ? "At least 8 characters, with letters and numbers." : undefined}>
            <div className="relative"><LockKeyhole className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted" /><input className={`${inputCls} pl-10 pr-11`} type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={tab === "in" ? "current-password" : "new-password"} required minLength={8} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-3.5 text-muted">{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div>
          </Field>
          <button type="submit" disabled={busy} className="btn-primary mt-2 w-full disabled:opacity-60">{busy ? "Please wait…" : tab === "in" ? "Sign in" : "Create secure account"}<ArrowRight className="size-4" /></button>
        </form>
        {tab === "up" ? <p className="mt-4 text-xs leading-relaxed text-muted">Use an email address you control. Email verification and password-reset email delivery must be configured before public launch; never share your password with support.</p> : <p className="mt-4 text-xs text-muted">Password reset by email is not enabled yet. You can change your password from Account while signed in.</p>}
        <Link to="/about" className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-primary">Privacy & platform details <ArrowRight className="size-3.5" /></Link>
      </section>
    </div>
  );
}
