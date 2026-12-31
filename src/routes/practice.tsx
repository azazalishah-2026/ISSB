import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Brain, Calculator, Compass, FileText, MessageCircle, Monitor, Search, Sparkles, Target, Users } from "lucide-react";
import type { Kind } from "@/data/bank";
import { Card, FeatureGate, PageTitle } from "@/components/shell";
import { getPracticeQuestionCount, getPracticeTopics } from "@/lib/issb/topic-practice";

export const Route = createFileRoute("/practice")({ component: PracticeGated });

type PracticeItem = { kind: Kind; title: string; description: string; category: string; minutes: string; icon: typeof Brain };
const ITEMS: PracticeItem[] = [
  { kind: "verbal", title: "Verbal reasoning", description: "Series, analogy, coding, directions and logical relationships.", category: "Reasoning", minutes: "10–15 min", icon: Brain },
  { kind: "nonverbal", title: "Non-verbal reasoning", description: "Rotation, mirror views, sequences and visual patterns.", category: "Reasoning", minutes: "10–15 min", icon: Compass },
  { kind: "english", title: "English foundations", description: "Grammar, vocabulary, sentence structure and comprehension.", category: "Academics", minutes: "10 min", icon: BookOpen },
  { kind: "maths", title: "Mathematics foundations", description: "Percentages, ratios, averages, speed and basic geometry.", category: "Academics", minutes: "10–15 min", icon: Calculator },
  { kind: "science", title: "Everyday science", description: "Physics, chemistry, biology, environment and scientific reasoning.", category: "Science", minutes: "10–12 min", icon: BookOpen },
  { kind: "ict", title: "ICT & digital literacy", description: "Computer fundamentals, operating systems, networks, internet concepts and cyber safety.", category: "Technology", minutes: "10–12 min", icon: Monitor },
  { kind: "gk", title: "General knowledge quiz", description: "Pakistan affairs, geography and stable general facts.", category: "Awareness", minutes: "10 min", icon: Compass },
  { kind: "wat", title: "Word association writing", description: "Original word prompts with clarity-focused feedback.", category: "Writing", minutes: "5–8 min", icon: FileText },
  { kind: "tat", title: "Picture/story writing", description: "Structure a realistic story with a clear outcome.", category: "Writing", minutes: "5 min", icon: FileText },
  { kind: "srt", title: "Situation response", description: "Explain a practical first step in everyday scenarios.", category: "Writing", minutes: "5–8 min", icon: MessageCircle },
  { kind: "sct", title: "Sentence completion", description: "Complete prompts naturally and clearly.", category: "Writing", minutes: "5–8 min", icon: FileText },
  { kind: "interview", title: "Interview practice", description: "Build concise answers from real experiences.", category: "Communication", minutes: "5–10 min", icon: MessageCircle },
  { kind: "lecturette", title: "Short presentation", description: "Create a clear opening, key points and conclusion.", category: "Communication", minutes: "5–10 min", icon: MessageCircle },
  { kind: "gpe", title: "Group planning concepts", description: "Set priorities, allocate roles and communicate a shared plan.", category: "Communication", minutes: "8–12 min", icon: Sparkles },
  { kind: "command", title: "Coordination scenarios", description: "Practise task ownership, respectful instructions and review.", category: "Communication", minutes: "8–12 min", icon: Target },
  { kind: "mock", title: "Mixed mini mock", description: "A mix of reasoning, knowledge and short written responses.", category: "Mock", minutes: "15–20 min", icon: Target },
];
const CATEGORIES = ["All", "Reasoning", "Academics", "Science", "Technology", "Awareness", "Writing", "Communication", "Mock"];

function Practice() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const visible = useMemo(() => ITEMS.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesQuery = `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);

  return <div>
    <PageTitle kicker="PRACTICE CENTRE" title="Build understanding through practice" lede="Choose a short practice set. Read the explanation after each question and use your results as a learning record, not an official assessment score." />
    <Link to="/communication" className="action-card mb-5 flex items-center gap-4 p-4"><span className="flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary"><Users className="size-5" /></span><span className="min-w-0 flex-1"><span className="block font-display text-lg font-extrabold">Group discussion, lecturette & interview guides</span><span className="mt-1 block text-sm text-muted">Speaking structure, teamwork, interview questions and self-review.</span></span><span className="text-sm font-bold text-primary">Open →</span></Link>
    <div className="surface-card mb-5 p-4">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted" />
        <input className="form-control pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search practice topics…" />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {CATEGORIES.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={`min-h-9 rounded-full border px-3 text-xs font-bold ${category === item ? "border-primary bg-primary/10 text-primary" : "border-line bg-surface-2 text-muted"}`}>{item}</button>)}
      </div>
    </div>
    <div className="mb-3 flex items-center justify-between"><p className="text-sm font-bold">{visible.length} practice sets</p><Link to="/knowledge" search={{ topic: "" }} className="text-sm font-bold text-primary">Open knowledge atlas <BookOpen className="ml-1 inline size-4" /></Link></div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {visible.map((item) => {
        const Icon = item.icon;
        const topics = getPracticeTopics(item.kind);
        const questionCount = getPracticeQuestionCount(item.kind);
        return <article key={item.kind} className="action-card p-4">
          <Link to="/drill" search={{ kind: item.kind, topic: "", level: "intermediate" }} className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
            <div className="flex items-start justify-between gap-3"><span className="flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary"><Icon className="size-5" /></span><span className="pill">{item.minutes}</span></div>
            <p className="mt-5 font-display text-lg font-extrabold">{item.title}</p>
            <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted">{item.description}</p>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3"><span className="text-xs font-bold uppercase tracking-wider text-muted">{item.category}{questionCount ? ` · ${questionCount} questions` : ""}</span><span className="text-sm font-bold text-primary">Start <span aria-hidden="true">→</span></span></div>
          </Link>
          {topics.length ? <div className="mt-3 border-t border-line pt-3">
            <p className="mb-2 text-xs font-semibold text-muted">Choose a focused topic</p>
            <div className="flex flex-wrap gap-1.5">
              {topics.slice(0, 3).map((topic) => <Link key={topic} to="/drill" search={{ kind: item.kind, topic, level: "intermediate" }} className="pill transition-colors hover:border-primary/40 hover:text-primary">{topic}</Link>)}
              {topics.length > 3 ? <Link to="/drill" search={{ kind: item.kind, topic: "", level: "intermediate" }} className="pill text-primary">+{topics.length - 3} more</Link> : null}
            </div>
          </div> : null}
        </article>;
      })}
    </div>
    {!visible.length ? <Card className="mt-4 text-center"><p className="font-semibold">No matching practice found</p><p className="mt-1 text-sm text-muted">Try another keyword or choose All categories.</p></Card> : null}
  </div>;
}

function PracticeGated() { return <FeatureGate feature="practice"><Practice /></FeatureGate>; }
