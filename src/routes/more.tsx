import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, BookOpen, CalendarDays, ChartNoAxesCombined, CircleHelp, GraduationCap, MessageSquareText, ShieldCheck, Sparkles, UserRound, Bot, Download } from "lucide-react";
import { useMe } from "@/components/me";
import { Card, PageTitle } from "@/components/shell";

export const Route = createFileRoute("/more")({ component: More });
const LINKS = [
  { to: "/knowledge", label: "Knowledge atlas", detail: "Countries, oceans, geography and science", icon: BookOpen },
  { to: "/offline-study", label: "Study assistant", detail: "Ask questions from the on-device study library", icon: Bot },
  { to: "/install", label: "Install on phone", detail: "Add ISSB Master to your Home Screen", icon: Download },
  { to: "/plan", label: "Study plan", detail: "7, 14 or 30-day personal routine", icon: CalendarDays },
  { to: "/progress", label: "Progress", detail: "Saved practice history and review", icon: ChartNoAxesCombined },
  { to: "/physical", label: "Activity journal", detail: "Balanced wellbeing log", icon: Activity },
  { to: "/piq", label: "Reflection notes", detail: "Prepare authentic examples", icon: UserRound },
  { to: "/coach", label: "Learning coach", detail: "Feedback on writing and clarity", icon: Sparkles },
  { to: "/feedback", label: "Feedback", detail: "Suggest an improvement", icon: MessageSquareText },
  { to: "/about", label: "About & official guidance", detail: "Privacy and official references", icon: CircleHelp },
] as const;
function More() {
  const { me } = useMe();
  return <div className="space-y-6"><PageTitle kicker="MORE TOOLS" title="Your academy tools" lede="Everything else in ISSB Master, organised in one place." /><div className="grid gap-3 sm:grid-cols-2">{LINKS.map((item) => { const Icon = item.icon; return <Link to={item.to} key={item.to} className="action-card flex items-center gap-3 p-4"><span className="rounded-xl bg-primary/10 p-2 text-primary"><Icon className="size-5" /></span><span className="min-w-0"><span className="block font-display font-extrabold">{item.label}</span><span className="mt-1 block text-xs text-muted">{item.detail}</span></span></Link>; })}</div>{me?.role === "owner" || me?.role === "admin" ? <Card><div className="flex items-center gap-3"><ShieldCheck className="size-5 text-primary" /><div><p className="font-display font-extrabold">Academy administration</p><p className="text-xs text-muted">Restricted owner and support tools</p></div></div><div className="mt-4 flex flex-wrap gap-2"><Link to="/admin" className="btn-secondary">Open console</Link>{me?.role === "owner" ? <Link to="/api-center" className="btn-secondary">API centre</Link> : null}</div></Card> : null}</div>;
}
