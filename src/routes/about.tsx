import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { Card, PageTitle } from "@/components/shell";

export const Route = createFileRoute("/about")({ component: About });
const OFFICIAL = [
  ["ISSB official website", "https://issb.gov.pk/"],
  ["Selection system", "https://www.issb.gov.pk/selection-system"],
  ["Candidate guidelines", "https://www.issb.gov.pk/guidelines"],
] as const;
function About() {
  return <div className="space-y-5"><PageTitle kicker="ABOUT THE ACADEMY" title="Independent preparation. Clear boundaries." lede="ISSB Master is a learning and practice platform for general awareness, reasoning, communication and personal reflection." />
    <Card><div className="flex items-center gap-3"><ShieldCheck className="size-6 text-primary" /><h2 className="font-display text-lg font-extrabold">Not an official ISSB service</h2></div><p className="mt-3 text-sm leading-relaxed text-muted">ISSB Master is independently developed and is not owned by, operated by, or officially affiliated with ISSB or any Armed Forces department. Practice quizzes and lessons are original learning material. They are not an official syllabus, selection score or guarantee of recommendation.</p></Card>
    <Card><h2 className="font-display text-lg font-extrabold">Official references</h2><p className="mt-1 text-sm text-muted">Use the latest official instructions and your own call letter. Selection procedures and activities may change by entry.</p><div className="mt-4 space-y-2">{OFFICIAL.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-line bg-bg-soft p-3 text-sm font-semibold text-primary">{label}<ExternalLink className="size-4" /></a>)}</div></Card>
    <Card><h2 className="font-display text-lg font-extrabold">Privacy and security</h2><p className="mt-2 text-sm text-muted">Email and password authentication is handled by Better Auth. User-specific learning records are scoped to the signed-in account. PIQ notes are intended for general learning reflection only; never enter CNIC, home address, family income, passwords, API keys or another person's private details. Owner controls are server-allowlisted and not based on a shared front-end password.</p></Card>
    <Card><h2 className="font-display text-lg font-extrabold">Free learning model</h2><p className="mt-2 text-sm text-muted">The current academy experience is free. No advertisements, paid subscriptions, payment collection or payment gateway are enabled. Courses may be openly enrolled or individually assigned by the owner without in-app payment.</p></Card>
  </div>;
}
