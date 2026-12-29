import { useEffect, useMemo, useState } from "react";
import { CalendarClock, Check, Clock3, Plus, Trash2 } from "lucide-react";
import { Btn, Card, Field, inputCls, SectionHeading } from "@/components/shell";
import { parseMistakeNotes } from "@/data/mistake-notebook";
import { buildAdaptiveRecommendations, type LearningAttempt } from "@/data/adaptive-learning";
import { addRevisionMistakes, addRevisionTopics, createRevisionItem, dueRevisionItems, parseRevisionItems, scheduleRevision, serializeRevisionItems, upcomingRevisionCount, type RevisionItem, type RevisionRating } from "@/data/spaced-revision";

function keyFor(userId: string) { return `issb-spaced-revision:v1:${userId}`; }
function dateLabel(value: string) { return new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }); }

export function SpacedRevision({ userId, attempts }: { userId: string; attempts: LearningAttempt[] }) {
  const [items, setItems] = useState<RevisionItem[]>([]);
  const [topic, setTopic] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const now = new Date().toISOString();
  useEffect(() => {
    try {
      const saved = parseRevisionItems(window.localStorage.getItem(keyFor(userId)));
      const weakTopics = buildAdaptiveRecommendations(attempts, 15)
        .filter((item) => item.attempts >= 2 && item.averageScore !== null && item.averageScore < 70)
        .map((item) => item.title);
      const savedMistakes = parseMistakeNotes(window.localStorage.getItem(`issb-mistake-notebook:v1:${userId}`));
      const mergedTopics = addRevisionTopics(saved, weakTopics);
      const merged = addRevisionMistakes(mergedTopics, savedMistakes);
      if (merged.length !== saved.length) window.localStorage.setItem(keyFor(userId), serializeRevisionItems(merged));
      setItems(merged);
    } catch { setMessage("This browser could not read your revision schedule."); }
    finally { setLoaded(true); }
  }, [userId, attempts]);

  function persist(next: RevisionItem[], success: string) {
    try {
      window.localStorage.setItem(keyFor(userId), serializeRevisionItems(next));
      setItems(next); setMessage(success);
    } catch { setMessage("Could not save the schedule. Check browser storage."); }
  }
  function addTopic() {
    if (items.length >= 200) { setMessage("The revision list is full. Remove an item before adding another."); return; }
    const normalizedTopic = topic.trim().toLocaleLowerCase();
    if (!normalizedTopic) { setMessage("Enter a topic before adding it."); return; }
    if (items.some((item) => item.topic.trim().toLocaleLowerCase() === normalizedTopic)) {
      setMessage("That topic is already in your revision queue.");
      return;
    }
    const item = createRevisionItem({ id: `revision-${Date.now()}`, topic });
    if (!item) { setMessage("Enter a valid topic before adding it."); return; }
    persist([item, ...items], "Added to your revision queue on this device.");
    setTopic("");
  }
  function rate(item: RevisionItem, rating: RevisionRating) {
    const updated = scheduleRevision(item, rating);
    persist(items.map((entry) => entry.id === item.id ? updated : entry), `Next review scheduled in ${updated.intervalDays} day${updated.intervalDays === 1 ? "" : "s"}.`);
  }
  function remove(id: string) { persist(items.filter((item) => item.id !== id), "Revision topic removed."); }

  const due = useMemo(() => dueRevisionItems(items, now), [items, now]);
  const upcoming = upcomingRevisionCount(items, now);
  return <Card>
    <div className="mb-4 flex items-center gap-3">
      <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><CalendarClock /></span>
      <div><h2 className="font-display text-lg font-extrabold">Spaced Revision</h2><p className="text-xs text-muted">Review topics at gradually increasing intervals</p></div>
    </div>
    <div className="mb-4 grid grid-cols-2 gap-3">
      <div className="rounded-xl bg-surface-2 p-3"><p className="metric-value">{due.length}</p><p className="text-xs text-muted">Due now</p></div>
      <div className="rounded-xl bg-surface-2 p-3"><p className="metric-value">{upcoming}</p><p className="text-xs text-muted">Scheduled later</p></div>
    </div>
    <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
      <Field label="Topic to revise"><input className={inputCls} value={topic} onChange={(event) => setTopic(event.target.value)} maxLength={120} placeholder="e.g. Pakistan geography — rivers" /></Field>
      <Btn type="button" onClick={addTopic}><Plus className="mr-2 size-4" />Add topic</Btn>
    </div>
    <p className="mt-2 text-xs text-muted">Add topics from lessons or your mistake notebook. Your schedule stays in this browser and is not uploaded.</p>
    {!loaded ? <p className="mt-4 text-sm text-muted">Loading revision schedule…</p> : <div className="mt-5 space-y-3">
      <SectionHeading title="Due for revision" description="After reviewing, rate how well you recalled the topic." />
      {due.length ? due.map((item) => <article key={item.id} className="rounded-2xl border border-line p-4">
        <div className="flex items-start justify-between gap-3"><div><p className="font-bold">{item.topic}</p><p className="mt-1 text-xs text-muted">Due {dateLabel(item.dueAt)} · {item.repetitions} successful reviews</p></div><Btn type="button" tone="ghost" onClick={() => remove(item.id)}><Trash2 className="size-4" /></Btn></div>
        {item.prompt ? <div className="mt-3 rounded-xl bg-surface-2 p-3"><p className="text-xs font-bold uppercase tracking-wide text-muted">Your saved mistake</p><p className="mt-1 text-sm">{item.prompt}</p><Btn type="button" tone="ghost" onClick={() => setRevealed((current) => ({ ...current, [item.id]: !current[item.id] }))}>{revealed[item.id] ? "Hide correction" : "Reveal correction"}</Btn>{revealed[item.id] && item.correction ? <p className="mt-2 border-t border-line pt-2 text-sm text-muted">{item.correction}</p> : null}</div> : null}
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn type="button" tone="ghost" onClick={() => rate(item, "again")}>Again · 1 day</Btn>
          <Btn type="button" tone="ghost" onClick={() => rate(item, "hard")}>Hard · 2+ days</Btn>
          <Btn type="button" onClick={() => rate(item, "good")}><Check className="mr-1 size-4" />Good · 3+ days</Btn>
          <Btn type="button" tone="ghost" onClick={() => rate(item, "easy")}>Easy · 7+ days</Btn>
        </div>
      </article>) : <p className="rounded-xl border border-dashed border-line p-4 text-sm text-muted">Nothing is due right now. Add a topic to begin your revision cycle.</p>}
      {items.some((item) => Date.parse(item.dueAt) > Date.parse(now)) ? <div className="space-y-2"><SectionHeading title="Coming up" description="Your next scheduled topics." />{items.filter((item) => Date.parse(item.dueAt) > Date.parse(now)).sort((a,b) => Date.parse(a.dueAt)-Date.parse(b.dueAt)).slice(0,5).map((item) => <div key={item.id} className="flex items-center justify-between gap-3 rounded-xl bg-surface-2 p-3"><span className="text-sm font-semibold">{item.topic}</span><span className="flex items-center gap-1 text-xs text-muted"><Clock3 className="size-3" />{dateLabel(item.dueAt)}</span></div>)}</div> : null}
    </div>}
    <p aria-live="polite" className="mt-3 text-xs text-muted">{message || "Recall first, then rate honestly. This is a personal learning aid, not an official ISSB score."}</p>
  </Card>;
}
