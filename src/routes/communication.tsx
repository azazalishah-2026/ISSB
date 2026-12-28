import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock3, Presentation, Users } from "lucide-react";
import { Card, PageTitle } from "@/components/shell";
import { InterviewGuide } from "@/components/interview-guide";

export const Route = createFileRoute("/communication")({ component: CommunicationGuides });

type Topic = { title: string; angle: string; points: string[]; close: string };

const DISCUSSION_STEPS = [
  { title: "Understand the topic", detail: "Identify the central issue, the people affected and what the group is being asked to discuss or decide." },
  { title: "Contribute early and briefly", detail: "Offer one relevant point in clear language. Avoid rushing, interrupting or repeating another speaker." },
  { title: "Support points with reasons", detail: "Use a simple claim → reason → example structure. Separate verified facts from personal views." },
  { title: "Include the group", detail: "Invite quieter members respectfully, acknowledge useful contributions and connect related ideas." },
  { title: "Handle disagreement constructively", detail: "Address the idea, not the person. Explain your reason and remain open to stronger evidence." },
  { title: "Move toward a conclusion", detail: "Summarise areas of agreement, note unresolved trade-offs and suggest a practical next step." },
];

const LECTURETTE_TOPICS: Topic[] = [
  { title: "Importance of education", angle: "How education supports individual opportunity and national development.", points: ["Builds knowledge, practical skills and informed decision-making.", "Improves access to opportunities when quality learning is inclusive.", "Needs trained teachers, useful facilities and continuous learning.", "Families, schools and communities share responsibility."], close: "Education creates lasting progress when learning is accessible, relevant and connected to real-life skills." },
  { title: "Responsible use of technology", angle: "Benefits of digital tools alongside their responsibilities and risks.", points: ["Technology can improve communication, research and public services.", "Digital literacy helps people judge information and protect privacy.", "Online claims should be checked before sharing.", "Balanced use protects time, attention and respectful communication."], close: "Technology is most useful when people combine curiosity with safety, judgement and responsibility." },
  { title: "Teamwork and leadership", angle: "How groups coordinate effort and make sound decisions.", points: ["A shared goal gives the team direction.", "Roles should reflect ability, task needs and available time.", "Listening and clear updates reduce misunderstanding.", "Good leaders accept feedback and take responsibility for outcomes."], close: "Effective leadership is demonstrated through service, accountability and helping the whole team perform." },
  { title: "Water conservation", angle: "Why careful water use matters for households, agriculture and communities.", points: ["Water is essential for health, food production and ecosystems.", "Repairing leaks and using water efficiently reduce avoidable waste.", "Agriculture and cities benefit from better planning and measurement.", "Community awareness should be supported by reliable infrastructure."], close: "Water security requires practical conservation, responsible planning and cooperation." },
  { title: "Climate change and local action", angle: "Understanding long-term environmental change and practical responses.", points: ["Climate change affects weather risks, ecosystems and livelihoods.", "Preparedness includes reliable warnings and resilient infrastructure.", "Energy efficiency and reduced waste can support mitigation.", "Local action works best alongside evidence-based public planning."], close: "Communities can reduce risk through informed choices, preparedness and sustained cooperation." },
  { title: "The value of discipline", angle: "How consistent habits support learning, work and shared responsibilities.", points: ["Clear priorities make daily effort more manageable.", "Punctuality and preparation show respect for other people's time.", "Reviewing mistakes helps improve methods.", "Discipline should be balanced with rest, safety and sound judgement."], close: "Discipline is a consistent habit of responsible action, not simply strictness." },
  { title: "Pakistan's cultural diversity", angle: "How languages, traditions and regional identities contribute to society.", points: ["Cultural diversity includes languages, arts, food and local traditions.", "Respectful curiosity helps people learn from different communities.", "Shared civic responsibilities connect people across regions.", "Preserving heritage can support education, tourism and social understanding."], close: "Respect for diversity strengthens social understanding while shared responsibilities build unity." },
  { title: "Community service", angle: "How citizens can contribute to solving practical local problems.", points: ["Start by listening to the community's actual needs.", "Choose a realistic goal and define responsibilities.", "Work with relevant local organisations and follow safety guidance.", "Review results and improve the approach using feedback."], close: "Useful service begins with listening and succeeds through practical, accountable teamwork." },
];

const RUBRIC: [string, string][] = [
  ["Relevance", "Did I address the actual topic and stay focused?"],
  ["Clarity", "Were my points organised and understandable?"],
  ["Listening", "Did I respond to what others said rather than waiting only to speak?"],
  ["Respect", "Did I disagree without interrupting or making personal remarks?"],
  ["Evidence", "Did I distinguish reliable facts, examples and opinions?"],
  ["Team contribution", "Did I help the group make progress toward a shared outcome?"],
];

function CommunicationGuides() {
  const [selected, setSelected] = useState(0);
  const [mode, setMode] = useState<"discussion" | "lecturette" | "interview">("discussion");
  const [checked, setChecked] = useState<string[]>([]);
  const topic = LECTURETTE_TOPICS[selected]!;

  const reflection = useMemo(() => RUBRIC.filter(([key]) => checked.includes(key)).length, [checked]);

  function toggle(key: string) {
    setChecked((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  }

  return <div className="space-y-7">
    <PageTitle kicker="ISSB COMMUNICATION SKILLS" title="Communication & interview preparation" lede="Practise group discussion, lecturette and honest interview responses. These are independent learning exercises, not official board questions or a prediction of selection." />
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={() => setMode("discussion")} className={`rounded-xl border px-4 py-2 text-sm font-bold ${mode === "discussion" ? "border-primary bg-primary/10 text-primary" : "border-line text-muted"}`}><Users className="mr-2 inline size-4" /> Group discussion</button>
      <button type="button" onClick={() => setMode("lecturette")} className={`rounded-xl border px-4 py-2 text-sm font-bold ${mode === "lecturette" ? "border-primary bg-primary/10 text-primary" : "border-line text-muted"}`}><Presentation className="mr-2 inline size-4" /> Lecturette</button>
      <button type="button" onClick={() => setMode("interview")} className={`rounded-xl border px-4 py-2 text-sm font-bold ${mode === "interview" ? "border-primary bg-primary/10 text-primary" : "border-line text-muted"}`}>Interview practice</button>
    </div>

    {mode === "discussion" ? <div className="space-y-5">
      <Card><div className="flex items-center gap-3"><span className="rounded-xl bg-primary/10 p-3 text-primary"><Users className="size-5" /></span><div><h2 className="font-display text-xl font-extrabold">A constructive discussion method</h2><p className="text-sm text-muted">A repeatable approach for a group task or open discussion.</p></div></div>
        <ol className="mt-5 space-y-4">{DISCUSSION_STEPS.map((step, index) => <li key={step.title} className="flex gap-3"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-extrabold text-primary">{index + 1}</span><div><p className="font-bold">{step.title}</p><p className="mt-1 text-sm leading-relaxed text-muted">{step.detail}</p></div></li>)}</ol>
      </Card>
      <div className="grid gap-3 md:grid-cols-2">
        <Card><h3 className="font-display text-lg font-extrabold">Useful communication habits</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted"><li>Speak at a measured pace and use direct sentences.</li><li>Make room for other members to contribute.</li><li>Ask a clarifying question when the task is unclear.</li><li>Keep suggestions realistic and connected to the goal.</li><li>Accept a better idea when the reasons support it.</li></ul></Card>
        <Card><h3 className="font-display text-lg font-extrabold">Avoid these behaviours</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted"><li>Interrupting, shouting or trying to dominate.</li><li>Repeating points without adding information.</li><li>Presenting guesses as confirmed facts.</li><li>Attacking a person instead of discussing an idea.</li><li>Agreeing with everything just to avoid discussion.</li></ul></Card>
      </div>
      <Card><h3 className="font-display text-lg font-extrabold">A simple contribution structure</h3><p className="mt-2 text-sm text-muted">“One important factor is … because … For example … A practical step could be …”</p><p className="mt-3 text-sm text-muted">Use this as a thinking aid, not a memorised script. Adapt it to the actual topic and your own reasoning.</p></Card>
    </div> : mode === "lecturette" ? <div className="space-y-5">
      <Card><div className="flex items-center gap-3"><span className="rounded-xl bg-primary/10 p-3 text-primary"><Presentation className="size-5" /></span><div><h2 className="font-display text-xl font-extrabold">Build a short talk</h2><p className="text-sm text-muted">Practise a clear beginning, organised middle and concise ending.</p></div></div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">{[{time:"First 10%",title:"Opening",detail:"Define the topic and explain why it matters."},{time:"Next 75%",title:"Main points",detail:"Develop two or three points with reasons or examples."},{time:"Final 15%",title:"Conclusion",detail:"Summarise the message and end with a practical takeaway."}].map((item) => <div key={item.title} className="rounded-xl border border-line p-3"><p className="text-xs font-bold uppercase tracking-wider text-primary">{item.time}</p><p className="mt-2 font-bold">{item.title}</p><p className="mt-1 text-sm text-muted">{item.detail}</p></div>)}</div>
      </Card>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Card><h3 className="font-display text-lg font-extrabold">Choose a practice topic</h3><div className="mt-3 space-y-2">{LECTURETTE_TOPICS.map((item, index) => <button key={item.title} type="button" onClick={() => setSelected(index)} className={`w-full rounded-xl border p-3 text-left text-sm font-semibold ${selected === index ? "border-primary bg-primary/10 text-primary" : "border-line hover:bg-surface-2"}`}>{item.title}</button>)}</div></Card>
        <Card><p className="text-xs font-bold uppercase tracking-wider text-primary">Practice outline</p><h3 className="mt-2 font-display text-xl font-extrabold">{topic.title}</h3><p className="mt-2 text-sm text-muted">{topic.angle}</p><h4 className="mt-5 font-bold">Possible points to research and explain</h4><ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">{topic.points.map((point) => <li key={point}>{point}</li>)}</ol><div className="mt-5 rounded-xl bg-surface-2 p-3"><p className="text-xs font-bold uppercase tracking-wider text-primary">Possible closing idea</p><p className="mt-2 text-sm leading-relaxed">{topic.close}</p></div><p className="mt-3 text-xs text-muted">Develop the points in your own words. Check changing facts from reliable, current sources before presenting them.</p></Card>
      </div>
    </div> : <InterviewGuide />}

    {mode !== "interview" ? <><Card><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-display text-lg font-extrabold">Self-review checklist</h3><p className="text-sm text-muted">Tick the behaviours you demonstrated in your latest practice.</p></div><span className="pill"><CheckCircle2 className="mr-1 inline size-3.5" /> {reflection}/{RUBRIC.length} reviewed</span></div><div className="mt-4 grid gap-3 sm:grid-cols-2">{RUBRIC.map(([key, description]) => <label key={key} className="flex cursor-pointer gap-3 rounded-xl border border-line p-3"><input type="checkbox" checked={checked.includes(key)} onChange={() => toggle(key)} className="mt-1 size-4 accent-current" /><span><span className="block text-sm font-bold">{key}</span><span className="mt-1 block text-xs leading-relaxed text-muted">{description}</span></span></label>)}</div><div className="mt-4 flex items-center justify-between border-t border-line pt-3"><p className="text-xs text-muted">Checklist is a local reflection aid; it is not saved as an official score.</p><button type="button" onClick={() => setChecked([])} className="text-sm font-bold text-primary">Reset checklist</button></div></Card>
    <Card><div className="flex items-center gap-3"><Clock3 className="size-5 text-primary" /><div><h3 className="font-bold">Suggested practice routine</h3><p className="text-sm text-muted">Prepare briefly, practise once, then review one improvement.</p></div></div><p className="mt-3 text-sm text-muted">Choose one topic, make a short outline without copying a script, speak aloud, and check clarity, pace, relevance and factual accuracy. Repeat later with a different topic.</p></Card>
    </> : null}
  </div>;
}
