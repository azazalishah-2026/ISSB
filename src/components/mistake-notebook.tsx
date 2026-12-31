import { useEffect, useState } from "react";
import { BookOpenCheck, Check, RotateCcw, Trash2 } from "lucide-react";
import { Btn, Card, Field, inputCls } from "@/components/shell";
import { createMistakeNote, filterMistakeNotes, parseMistakeNotes, serializeMistakeNotes, type MistakeNote, type MistakeReviewFilter } from "@/data/mistake-notebook";

function storageKey(userId: string) {
  return `issb-mistake-notebook:v1:${userId}`;
}

/** A private, browser-local learning notebook. It never sends notes to the server. */
export function MistakeNotebook({ userId }: { userId: string }) {
  const [notes, setNotes] = useState<MistakeNote[]>([]);
  const [topic, setTopic] = useState("");
  const [prompt, setPrompt] = useState("");
  const [correction, setCorrection] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");
  const [topicFilter, setTopicFilter] = useState("");
  const [reviewFilter, setReviewFilter] = useState<MistakeReviewFilter>("all");

  useEffect(() => {
    try {
      setNotes(parseMistakeNotes(window.localStorage.getItem(storageKey(userId))));
    } catch {
      setMessage("This browser could not read the notebook saved on this device.");
    } finally {
      setLoaded(true);
    }
  }, [userId]);

  function persist(next: MistakeNote[]) {
    try {
      window.localStorage.setItem(storageKey(userId), serializeMistakeNotes(next));
      setNotes(next);
      setMessage("Saved on this device only.");
    } catch {
      setMessage("Could not save. Check available browser storage.");
    }
  }

  function addNote() {
    if (notes.length >= 100) {
      setMessage("The notebook limit is 100 entries. Remove an old entry before adding another.");
      return;
    }
    const note = createMistakeNote({
      id: `mistake-${Date.now()}`,
      topic,
      prompt,
      correction,
      createdAt: new Date().toISOString(),
    });
    if (!note) {
      setMessage("Complete all three fields before saving.");
      return;
    }
    persist([note, ...notes]);
    setTopic("");
    setPrompt("");
    setCorrection("");
  }

  function updateNote(id: string, patch: Partial<Pick<MistakeNote, "reviewed">>) {
    persist(notes.map((note) => note.id === id ? { ...note, ...patch } : note));
  }

  function removeNote(id: string) {
    persist(notes.filter((note) => note.id !== id));
  }

  const topics = [...new Set(notes.map((note) => note.topic))].sort((a, b) => a.localeCompare(b));
  const visibleNotes = filterMistakeNotes(notes, topicFilter, reviewFilter);

  function clearNotebook() {
    try {
      window.localStorage.removeItem(storageKey(userId));
      setNotes([]);
      setMessage("Notebook cleared from this browser.");
    } catch {
      setMessage("Could not clear this browser's saved notebook.");
    }
  }

  return (
    <Card>
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><BookOpenCheck /></span>
        <div>
          <h2 className="font-display text-lg font-extrabold">Mistake Notebook</h2>
          <p className="text-xs text-muted">Turn errors into focused revision</p>
        </div>
      </div>
      <div className="mb-4 rounded-xl border border-warn/30 bg-warn/5 p-3">
        <p className="text-sm font-bold">Private device storage</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">Your notes stay in this browser and are not uploaded. Avoid passwords, identity numbers or sensitive personal information. Clearing browser site data can erase this notebook.</p>
      </div>
      {!loaded ? <p className="text-sm text-muted">Loading your local notebook…</p> : (
        <>
          <div className="grid gap-3">
            <Field label="Topic">
              <input className={inputCls} value={topic} onChange={(event) => setTopic(event.target.value)} maxLength={120} placeholder="e.g. Verbal reasoning — analogies" />
            </Field>
            <Field label="Question or concept I got wrong">
              <textarea className={inputCls + " min-h-20"} value={prompt} onChange={(event) => setPrompt(event.target.value)} maxLength={1200} placeholder="Write a short reference to the question or concept." />
            </Field>
            <Field label="Correct explanation / what I will do differently">
              <textarea className={inputCls + " min-h-24"} value={correction} onChange={(event) => setCorrection(event.target.value)} maxLength={2000} placeholder="Explain the correct method in your own words." />
            </Field>
            <div className="flex flex-wrap items-center gap-2">
              <Btn type="button" onClick={addNote}>Save mistake</Btn>
              <span className="text-xs text-muted">{notes.length}/100 entries</span>
            </div>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <Field label="Filter by topic"><select className={inputCls} value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)}><option value="">All topics</option>{topics.map((item) => <option key={item} value={item}>{item}</option>)}</select></Field>
            <Field label="Review status"><select className={inputCls} value={reviewFilter} onChange={(event) => setReviewFilter(event.target.value as MistakeReviewFilter)}><option value="all">All entries</option><option value="needs-review">Needs review</option><option value="reviewed">Reviewed</option></select></Field>
          </div>
          <p className="mt-2 text-xs text-muted" aria-live="polite">Showing {visibleNotes.length} of {notes.length} saved entries.</p>
          <div className="mt-3 space-y-3">
            {visibleNotes.length ? visibleNotes.map((note) => (
              <article key={note.id} className="rounded-2xl border border-line p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-bold">{note.topic}</p>
                    <p className="mt-1 text-xs text-muted">{new Date(note.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="pill">{note.reviewed ? "Reviewed" : "Needs review"}</span>
                </div>
                <p className="mt-3 text-sm font-semibold">Question / concept</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-muted">{note.prompt}</p>
                <p className="mt-3 text-sm font-semibold">Correction</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-muted">{note.correction}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Btn type="button" tone="ghost" onClick={() => updateNote(note.id, { reviewed: !note.reviewed })}>
                    {note.reviewed ? <RotateCcw className="mr-2 size-4" /> : <Check className="mr-2 size-4" />}
                    {note.reviewed ? "Review again" : "Mark reviewed"}
                  </Btn>
                  <Btn type="button" tone="ghost" onClick={() => removeNote(note.id)}><Trash2 className="mr-2 size-4" />Delete</Btn>
                </div>
              </article>
            )) : <p className="rounded-xl border border-dashed border-line p-4 text-sm text-muted">{notes.length ? "No entries match these filters. Choose All topics and All entries to see the full notebook." : "No mistakes saved yet. Add a question after practice and write the correct explanation in your own words."}</p>}
          </div>
          {notes.length ? <div className="mt-4 flex justify-end"><Btn type="button" tone="ghost" onClick={clearNotebook}>Clear notebook</Btn></div> : null}
          <p aria-live="polite" className="mt-3 text-xs text-muted">{message || "Save entries manually. Review them before your next practice session."}</p>
        </>
      )}
    </Card>
  );
}
