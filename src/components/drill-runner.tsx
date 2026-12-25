import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  COMMAND,
  ENGLISH,
  GK,
  GPE,
  INTERVIEW,
  LECTURETTE,
  MATHS,
  NONVERBAL,
  SCT,
  SRT,
  TAT,
  VERBAL,
  WAT,
  type Kind,
  type Mcq,
} from "@/data/bank";
import { saveAttempt } from "@/lib/issb/api";
import { scoreSrt, scoreStory, scoreWat } from "@/lib/issb/score";
import { Btn, Card } from "@/components/shell";
import { useMe } from "@/components/me";

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j]!;
    copy[j] = tmp!;
  }
  return copy;
}

type Step =
  | { mode: "mcq"; title: string; q: Mcq }
  | { mode: "wat"; title: string; word: string; hint: string; seconds: number }
  | { mode: "write"; title: string; prompt: string; teach: string; seconds: number; minWords: number; scorer: "story" | "srt" | "lines" };

function buildSteps(kind: Kind): Step[] {
  if (kind === "verbal") return shuffle(VERBAL).slice(0, 10).map((q) => ({ mode: "mcq", title: "Verbal", q }));
  if (kind === "nonverbal") return shuffle(NONVERBAL).slice(0, 8).map((q) => ({ mode: "mcq", title: "Non-verbal", q }));
  if (kind === "gk") return shuffle(GK).slice(0, 10).map((q) => ({ mode: "mcq", title: "General knowledge", q }));
  if (kind === "english") return shuffle(ENGLISH).map((q) => ({ mode: "mcq", title: "English", q }));
  if (kind === "maths") return shuffle(MATHS).map((q) => ({ mode: "mcq", title: "Maths", q }));
  if (kind === "wat")
    return shuffle(WAT)
      .slice(0, 10)
      .map((w) => ({ mode: "wat", title: "WAT", word: w.w, hint: w.hint, seconds: 20 }));
  if (kind === "tat") {
    const t = shuffle(TAT)[0]!;
    return [{ mode: "write", title: t.title, prompt: t.scene, teach: t.teach, seconds: 240, minWords: 25, scorer: "story" }];
  }
  if (kind === "srt")
    return shuffle(SRT)
      .slice(0, 6)
      .map((s) => ({ mode: "write", title: "SRT", prompt: s.s, teach: s.teach, seconds: 45, minWords: 4, scorer: "srt" }));
  if (kind === "sct")
    return shuffle(SCT)
      .slice(0, 6)
      .map((s) => ({ mode: "write", title: "Sentence", prompt: s, teach: "Jumla khud complete karo. PIQ se takraane wala jhoot mat likho.", seconds: 40, minWords: 4, scorer: "srt" }));
  if (kind === "interview") {
    const q = shuffle(INTERVIEW)[0]!;
    return [{ mode: "write", title: q.title, prompt: q.prompt, teach: q.teach, seconds: 90, minWords: 12, scorer: "lines" }];
  }
  if (kind === "lecturette") {
    const q = shuffle(LECTURETTE)[0]!;
    return [{ mode: "write", title: q.title, prompt: q.prompt, teach: q.teach, seconds: 180, minWords: 20, scorer: "lines" }];
  }
  if (kind === "gpe") {
    const q = shuffle(GPE)[0]!;
    return [{ mode: "write", title: q.title, prompt: q.prompt, teach: q.teach, seconds: 300, minWords: 30, scorer: "story" }];
  }
  if (kind === "command") {
    const q = shuffle(COMMAND)[0]!;
    return [{ mode: "write", title: q.title, prompt: q.prompt, teach: q.teach, seconds: 180, minWords: 20, scorer: "lines" }];
  }
  const verbal = shuffle(VERBAL).slice(0, 5).map((q) => ({ mode: "mcq" as const, title: "Mock · Verbal", q }));
  const gk = shuffle(GK).slice(0, 4).map((q) => ({ mode: "mcq" as const, title: "Mock · GK", q }));
  const wat = shuffle(WAT)
    .slice(0, 4)
    .map((w) => ({ mode: "wat" as const, title: "Mock · WAT", word: w.w, hint: w.hint, seconds: 20 }));
  const srt = shuffle(SRT)
    .slice(0, 2)
    .map((s) => ({ mode: "write" as const, title: "Mock · SRT", prompt: s.s, teach: s.teach, seconds: 40, minWords: 4, scorer: "srt" as const }));
  return [...verbal, ...gk, ...wat, ...srt];
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, "0")}` : `${s}s`;
}

export function DrillRunner({ kind }: { kind: Kind }) {
  const steps = useMemo(() => buildSteps(kind), [kind]);
  const { signedIn } = useMe();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [left, setLeft] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [notes, setNotes] = useState<string[]>([]);
  const [teach, setTeach] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const saved = useRef(false);
  const step = steps[i];

  useEffect(() => {
    if (!step || done) return;
    const secs = step.mode === "mcq" ? 0 : step.seconds;
    setLeft(secs);
    if (!secs) return;
    const id = window.setInterval(() => {
      setLeft((n) => (n <= 1 ? 0 : n - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [i, done, step]);

  function pushScore(score: number, note?: string) {
    const next = [...scores, score];
    setScores(next);
    if (note) setNotes((n) => [...n, note]);
    setText("");
    setPicked(null);
    setTeach(null);
    if (i + 1 >= steps.length) finish(next);
    else setI(i + 1);
  }

  async function finish(all: number[]) {
    setDone(true);
    if (saved.current) return;
    saved.current = true;
    const avg = all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : 0;
    if (!signedIn) {
      setSaveMsg("Score yahin hai. Save ke liye phone se sign in karein.");
      return;
    }
    try {
      await saveAttempt({
        data: { kind, score: avg, total: all.length, detail: notes.slice(0, 6).join(" ") },
      });
      setSaveMsg("Record mein save ho gaya.");
    } catch {
      setSaveMsg("Save nahi hua. Dobara sign in karke try karein.");
    }
  }

  if (done) {
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    return (
      <Card>
        <p className="text-xs tracking-widest text-gold">RESULT</p>
        <p className="mt-2 font-display text-4xl">{avg}%</p>
        <p className="mt-2 text-sm text-muted">
          {scores.length} qadam. Ye official ISSB score nahi — ye aap ki aaj ki practice hai.
        </p>
        {notes.length ? (
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {notes.slice(0, 5).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
        <p className="mt-4 text-sm">{saveMsg}</p>
        <div className="mt-4 grid gap-2">
          <Link to="/practice" className="min-h-11 rounded-xl bg-gold px-4 py-3 text-center text-sm font-semibold text-gold-ink">
            Practice list
          </Link>
          <Link to="/progress" className="min-h-11 rounded-xl border border-line px-4 py-3 text-center text-sm">
            Record
          </Link>
        </div>
      </Card>
    );
  }

  if (!step) return null;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-xs text-muted">
        <span>
          {step.title} · {i + 1}/{steps.length}
        </span>
        {step.mode !== "mcq" ? (
          <span className={left <= 5 ? "text-bad" : "text-gold"}>{fmt(left)}</span>
        ) : null}
      </div>
      <div className="mb-4 h-1 overflow-hidden rounded bg-surface-2">
        <div className="h-full bg-gold" style={{ width: `${(i / steps.length) * 100}%` }} />
      </div>

      {step.mode === "mcq" ? (
        <Card>
          <p className="font-display text-xl leading-snug">{step.q.q}</p>
          <div className="mt-4 grid gap-2">
            {step.q.options.map((opt, idx) => {
              const show = picked != null;
              const correct = idx === step.q.answer;
              const mine = idx === picked;
              const cls = !show
                ? "border-line bg-surface-2"
                : correct
                  ? "border-good bg-surface-2 text-good"
                  : mine
                    ? "border-bad bg-surface-2 text-bad"
                    : "border-line opacity-60";
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked != null}
                  onClick={() => setPicked(idx)}
                  className={`min-h-11 rounded-xl border px-3 py-3 text-left text-sm ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {picked != null ? (
            <>
              <p className="mt-4 text-sm text-muted">{step.q.why}</p>
              <div className="mt-4">
                <Btn onClick={() => pushScore(picked === step.q.answer ? 100 : 0)}>Agla</Btn>
              </div>
            </>
          ) : null}
        </Card>
      ) : null}

      {step.mode === "wat" ? (
        <Card>
          <p className="text-xs text-muted">Pehla positive jumla. 5–12 alfaaz.</p>
          <p className="mt-2 font-display text-3xl">{step.word}</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-4 min-h-24 w-full rounded-xl border border-line bg-bg px-3 py-3 text-sm outline-none focus:border-gold"
            placeholder="Main ..."
          />
          <div className="mt-3">
            <Btn
              onClick={() => {
                const r = scoreWat(text, step.word);
                setNotes((n) => [...n, ...r.notes.map((x) => `${step.word}: ${x}`)]);
                pushScore(text.trim() ? r.score : 0);
              }}
            >
              {left === 0 ? "Waqt khatam — save" : "Save jumla"}
            </Btn>
          </div>
          <p className="mt-3 text-xs text-muted">{step.hint}</p>
        </Card>
      ) : null}

      {step.mode === "write" ? (
        <Card>
          <p className="font-display text-xl">{step.title}</p>
          <p className="mt-3 text-sm leading-relaxed">{step.prompt}</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-4 min-h-36 w-full rounded-xl border border-line bg-bg px-3 py-3 text-sm outline-none focus:border-gold"
            placeholder="Yahan likhein..."
          />
          {teach ? <p className="mt-3 text-sm text-muted">{teach}</p> : null}
          <div className="mt-3">
            <Btn
              onClick={() => {
                if (!teach) {
                  setTeach(step.teach);
                  return;
                }
                const words = text.trim().split(/\s+/).filter(Boolean).length;
                if (step.scorer === "story") {
                  const r = scoreStory(text);
                  setNotes((n) => [...n, ...r.notes]);
                  pushScore(words >= step.minWords ? r.score : Math.min(r.score, 40));
                } else if (step.scorer === "srt") {
                  const r = scoreSrt(text);
                  setNotes((n) => [...n, ...r.notes]);
                  pushScore(text.trim() ? r.score : 0);
                } else {
                  const score = words >= step.minWords ? 80 : words >= 8 ? 55 : 30;
                  pushScore(score, words < step.minWords ? "Thora aur likhein agle round mein." : undefined);
                }
              }}
            >
              {teach ? "Score save karein" : "Coaching dekhein, phir save"}
            </Btn>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
