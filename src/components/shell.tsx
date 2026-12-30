import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity, BookOpen, CalendarDays, ChartNoAxesCombined, ChevronRight,
  Compass, GraduationCap, House, LayoutDashboard, LockKeyhole, Menu, MessageSquareText, ShieldCheck,
  Target, UserRound, X, Newspaper, Bot,
} from "lucide-react";
import { useMe } from "@/components/me";
import { getFeatureControls } from "@/lib/issb/api";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, group: "Workspace" },
  { to: "/practice", label: "Practice centre", icon: Target, group: "Workspace" },
  { to: "/courses", label: "My courses", icon: GraduationCap, group: "Learning" },
  { to: "/knowledge", label: "Knowledge atlas", icon: Compass, group: "Learning" },
  { to: "/offline-study", label: "Study assistant", icon: Bot, group: "Learning" },
  { to: "/current-affairs", label: "Current affairs", icon: Newspaper, group: "Learning" },
  { to: "/learn", label: "Study library", icon: BookOpen, group: "Learning" },
  { to: "/plan", label: "My study plan", icon: CalendarDays, group: "Learning" },
  { to: "/progress", label: "Progress & reports", icon: ChartNoAxesCombined, group: "Workspace" },
] as const;

const MOBILE_NAV = [
  { to: "/", label: "Home", icon: House },
  { to: "/practice", label: "Practice", icon: Target },
  { to: "/courses", label: "Courses", icon: GraduationCap },
  { to: "/knowledge", label: "Knowledge", icon: Compass },
  { to: "/current-affairs", label: "News", icon: Newspaper },
  { to: "/more", label: "More", icon: Menu },
] as const;

function NavLink({ item, active }: { item: (typeof NAV)[number]; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link to={item.to} aria-current={active ? "page" : undefined} className={`nav-item ${active ? "active" : ""}`}>
      <Icon className="size-[18px] shrink-0" strokeWidth={1.8} />
      <span>{item.label}</span>
      {active ? <ChevronRight className="ml-auto size-4" /> : null}
    </Link>
  );
}

export function Intro() { return null; }

export function Shell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { me, signedIn, authPending } = useMe();
  const [mobileMenu, setMobileMenu] = useState(false);
  useEffect(() => { setMobileMenu(false); }, [path]);
  const active = (to: string) => to === "/" ? path === "/" : path.startsWith(to);
  const displayName = me?.fullName?.split(" ")[0] ?? "Candidate";

  return (
    <div className="app-shell min-h-screen bg-bg text-fg">
      <aside className="app-sidebar fixed inset-y-0 left-0 z-30 hidden flex-col px-4 py-5 md:flex">
        <Link to="/" className="mb-8 flex items-center gap-3 px-2">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-ink shadow-lg shadow-primary/10"><ShieldCheck className="size-6" /></span>
          <span className="min-w-0">
            <span className="block font-display text-[17px] font-extrabold tracking-tight">ISSB Master</span>
            <span className="block text-[10px] font-bold uppercase tracking-[.18em] text-muted">All-in-one academy</span>
          </span>
        </Link>
        {(["Workspace", "Learning"] as const).map((group) => (
          <div key={group} className="mb-5">
            <p className="mb-2 px-3 text-[10px] font-extrabold uppercase tracking-[.17em] text-muted/75">{group}</p>
            <div className="space-y-1">{NAV.filter((x) => x.group === group).map((item) => <NavLink key={item.to} item={item} active={active(item.to)} />)}</div>
          </div>
        ))}
        <div className="mt-auto space-y-1 border-t border-line pt-4">
          <Link to="/feedback" className={`nav-item ${active("/feedback") ? "active" : ""}`}><MessageSquareText className="size-[18px]" /> Feedback</Link>
          {me?.role === "owner" ? <Link to="/api-center" className={`nav-item ${active("/api-center") ? "active" : ""}`}><LockKeyhole className="size-[18px]" /> API centre</Link> : null}
          {me?.role === "owner" || me?.role === "admin" ? <Link to="/admin" className={`nav-item ${active("/admin") ? "active" : ""}`}><ShieldCheck className="size-[18px]" /> Owner console</Link> : null}
          <Link to="/account" className={`nav-item ${active("/account") ? "active" : ""}`}><UserRound className="size-[18px]" /> Account</Link>
        </div>
      </aside>

      <div className="app-main md:pl-[252px]">
        <header className="sticky top-0 z-20 border-b border-line/80 bg-bg/90 backdrop-blur-xl">
          <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-4 md:px-8">
            <div className="flex items-center gap-3">
              <button type="button" aria-label={mobileMenu ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenu} aria-controls="mobile-primary-navigation" className="btn-secondary min-h-10 px-3 md:hidden" onClick={() => setMobileMenu((v) => !v)}>{mobileMenu ? <X className="size-4" /> : <Menu className="size-4" />}</button>
              <Link to="/" className="font-display text-[17px] font-extrabold tracking-tight md:hidden">ISSB <span className="text-primary">Master</span></Link>
              <div className="hidden md:block"><p className="text-xs font-semibold text-muted">FIELD ACADEMY <span className="mx-1 text-line">/</span> <span className="capitalize text-fg">{path.split("/").filter(Boolean).at(-1)?.replaceAll("-", " ") || "Dashboard"}</span></p></div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden text-right sm:block"><span className="block text-xs text-muted">Welcome back</span><span className="block text-sm font-bold">{authPending ? "Loading…" : signedIn ? displayName : "Guest learner"}</span></span>
              <Link to={signedIn ? "/account" : "/login"} className="flex size-10 items-center justify-center rounded-full border border-line bg-surface text-primary"><UserRound className="size-[18px]" /></Link>
            </div>
          </div>
          {mobileMenu ? <div id="mobile-primary-navigation" role="region" aria-label="Mobile primary navigation" className="border-t border-line bg-surface px-4 py-3 md:hidden"><div className="grid grid-cols-2 gap-2">{NAV.map((item) => <NavLink key={item.to} item={item} active={active(item.to)} />)}<Link to="/plan" className="nav-item"><CalendarDays className="size-[18px]" /> Study plan</Link><Link to="/feedback" className="nav-item"><MessageSquareText className="size-[18px]" /> Feedback</Link></div></div> : null}
        </header>
        {me?.status === "suspended" ? <div className="mx-4 mt-4 rounded-xl border border-bad/40 bg-bad/10 p-3 text-sm text-bad md:mx-8">Your account is temporarily suspended. Learning records remain private; contact support for review.</div> : null}
        <main className="app-content page-enter">{children}</main>
        <nav className="mobile-nav fixed inset-x-0 bottom-0 z-30 flex justify-around px-1 pb-[env(safe-area-inset-bottom)] md:hidden">
          {MOBILE_NAV.map((item) => {
            const Icon = item.icon; const isActive = active(item.to);
            return <Link key={item.to} to={item.to} aria-current={isActive ? "page" : undefined} className={`flex min-h-[62px] flex-1 flex-col items-center justify-center gap-1 text-[10px] font-bold ${isActive ? "text-primary" : "text-muted"}`}>
              <Icon className="size-[19px]" strokeWidth={isActive ? 2.4 : 1.7} />{item.label}
            </Link>;
          })}
        </nav>
      </div>
    </div>
  );
}

export function FeatureGate({ feature, children }: { feature: string; children: React.ReactNode }) {
  const { signedIn, authPending } = useMe();
  const [state, setState] = useState<{ ready: boolean; enabled: boolean; message: string; error: string }>({ ready: false, enabled: true, message: "", error: "" });
  useEffect(() => {
    if (authPending) return;
    if (!signedIn) { setState({ ready: true, enabled: true, message: "", error: "" }); return; }
    let cancelled = false;
    setState((current) => ({ ...current, ready: false, error: "" }));
    getFeatureControls().then((controls) => {
      if (cancelled) return;
      const item = controls[feature] as { enabled?: boolean; message?: string } | undefined;
      setState({ ready: true, enabled: item?.enabled !== false, message: item?.message ?? "This section is temporarily unavailable.", error: "" });
    }).catch((reason: unknown) => {
      if (cancelled) return;
      setState({ ready: true, enabled: false, message: "", error: reason instanceof Error ? reason.message : "Access could not be verified." });
    });
    return () => { cancelled = true; };
  }, [authPending, signedIn, feature]);
  if (!state.ready) return <div className="skeleton h-48 rounded-3xl" />;
  if (!state.enabled) return <section className="surface-card mx-auto max-w-2xl p-6"><span className="flex size-11 items-center justify-center rounded-2xl bg-warn/10 text-warn"><LockKeyhole className="size-5" /></span><h1 className="mt-4 font-display text-2xl font-extrabold">Section temporarily locked</h1><p className="mt-2 text-sm leading-relaxed text-muted">{state.error || state.message}</p><Link to="/" className="btn-secondary mt-4">Return to dashboard</Link></section>;
  return <>{children}</>;
}

export function PageTitle({ kicker, title, lede, action }: { kicker: string; title: string; lede?: string; action?: React.ReactNode }) {
  return <header className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">{kicker}</p><h1 className="page-heading mt-2">{title}</h1>{lede ? <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{lede}</p> : null}</div>{action ? <div>{action}</div> : null}</header>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`surface-card p-4 sm:p-5 ${className}`}>{children}</section>;
}

export function Btn({ children, onClick, type = "button", tone = "primary", disabled }: { children: React.ReactNode; onClick?: () => void; type?: "button" | "submit"; tone?: "primary" | "ghost" | "danger"; disabled?: boolean }) {
  const cls = tone === "primary" ? "btn-primary" : tone === "danger" ? "btn-danger" : "btn-secondary";
  return <button type={type} disabled={disabled} onClick={onClick} className={`${cls} disabled:cursor-not-allowed disabled:opacity-50`}>{children}</button>;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return <label className="mb-4 block text-sm"><span className="mb-1.5 block text-[12px] font-bold text-fg">{label}</span>{children}{hint ? <span className="mt-1.5 block text-xs text-muted">{hint}</span> : null}</label>;
}

export const inputCls = "form-control";

export function SectionHeading({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return <div className="mb-3 flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold tracking-tight">{title}</h2>{description ? <p className="mt-1 text-xs text-muted">{description}</p> : null}</div>{action}</div>;
}

export const IconBadge = ({ children }: { children: React.ReactNode }) => <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">{children}</span>;
