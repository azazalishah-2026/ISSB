import { useMemo, useState } from "react";
import { INTERVIEW } from "@/data/bank";
import { Card } from "@/components/shell";

const GROUPS = [
  { title: "Personal insight", items: ["Personal introduction", "Motivation", "Strengths", "Development area", "Personal values"] },
  { title: "Responsibility & teamwork", items: ["Responsibility", "Team contribution", "Disagreement", "Initiative", "Handling feedback"] },
  { title: "Judgement & integrity", items: ["Accountability", "Integrity", "Priorities", "Decision-making", "Unknown answer", "Current affairs"] },
  { title: "Learning & adaptability", items: ["Academic learning", "A challenge", "Learning from difficulty", "Listening", "Adaptability", "Long-term learning", "Community contribution", "Service awareness", "Final question"] },
] as const;

const REVIEW = [
  ["Truthfulness", "Did I use accurate details and distinguish facts from assumptions?"],
  ["Specific example", "Did I explain one real example where the question asked for experience?"],
  ["Personal contribution", "Did I make clear what I actually did, rather than claiming the whole group's work?"],
  ["Reflection", "Did I explain what I learned or would improve?"],
  ["Clarity", "Was my answer direct, organised and relevant?"],
  ["Balance", "Did I acknowledge limits or uncertainty instead of guessing?"],
] as const;

export function InterviewGuide() {
  const [selectedTitle, setSelectedTitle] = useState("Personal introduction");
  const [checked, setChecked] = useState<string[]>([]);
  const selected = INTERVIEW.find((item) => item.title === selectedTitle) ?? INTERVIEW[0]!;
  const completed = useMemo(() => REVIEW.filter(([key]) => checked.includes(key)).length, [checked]);

  function toggle(key: string) {
    setChecked((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  }

  return <div className="space-y-5">
    <Card>
      <h2 className="font-display text-xl font-extrabold">Prepare clear, genuine answers</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">The purpose of practice is to understand your own experiences, values and learning. Do not invent achievements, memorise a false personal story or claim skills you cannot demonstrate. Keep personal details private when practising online.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-line p-3"><p className="font-bold">Experience questions</p><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted"><li>Context: what was happening?</li><li>Responsibility: what was expected of you?</li><li>Action: what did you actually do?</li><li>Outcome: what happened?</li><li>Reflection: what did you learn?</li></ol></div>
        <div className="rounded-xl border border-line p-3"><p className="font-bold">Judgement questions</p><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted"><li>Identify the issue and people affected.</li><li>Separate known facts from uncertainty.</li><li>Consider fair and safe options.</li><li>Explain a reasonable action and why.</li><li>State when you would seek guidance.</li></ol></div>
      </div>
    </Card>
    <div className="grid gap-3 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <Card>
        <h3 className="font-display text-lg font-extrabold">Question bank · {INTERVIEW.length}</h3>
        <div className="mt-4 space-y-4">
          {GROUPS.map((group) => <section key={group.title}><h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">{group.title}</h4><div className="space-y-1">{group.items.map((title) => {
            const exists = INTERVIEW.some((item) => item.title === title);
            return exists ? <button key={title} type="button" onClick={() => setSelectedTitle(title)} className={`w-full rounded-lg border px-3 py-2 text-left text-sm font-semibold ${selectedTitle === title ? "border-primary bg-primary/10 text-primary" : "border-line hover:bg-surface-2"}`}>{title}</button> : null;
          })}</div></section>)}
        </div>
      </Card>
      <Card>
        <p className="text-xs font-bold uppercase tracking-wider text-primary">Selected practice prompt</p>
        <h3 className="mt-2 font-display text-xl font-extrabold">{selected.title}</h3>
        <p className="mt-3 text-base leading-relaxed">{selected.prompt}</p>
        <div className="mt-4 rounded-xl bg-surface-2 p-3"><p className="text-xs font-bold uppercase tracking-wider text-primary">Preparation guidance</p><p className="mt-2 text-sm leading-relaxed text-muted">{selected.teach}</p></div>
        <div className="mt-4 rounded-xl border border-line p-3"><p className="font-bold">Practice method</p><p className="mt-1 text-sm text-muted">Take a short planning pause, answer aloud in your own words, then review whether the answer is accurate, relevant and concise. For experience questions, use only events that genuinely happened.</p></div>
      </Card>
    </div>
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-display text-lg font-extrabold">Answer self-review</h3><p className="text-sm text-muted">Review the quality of your answer, not whether it sounds impressive.</p></div><span className="pill">{completed}/{REVIEW.length} reviewed</span></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{REVIEW.map(([key, description]) => <label key={key} className="flex cursor-pointer gap-3 rounded-xl border border-line p-3"><input type="checkbox" checked={checked.includes(key)} onChange={() => toggle(key)} className="mt-1 size-4 accent-current" /><span><span className="block text-sm font-bold">{key}</span><span className="mt-1 block text-xs leading-relaxed text-muted">{description}</span></span></label>)}</div>
      <div className="mt-4 flex justify-end border-t border-line pt-3"><button type="button" onClick={() => setChecked([])} className="text-sm font-bold text-primary">Reset review</button></div>
    </Card>
  </div>;
}
