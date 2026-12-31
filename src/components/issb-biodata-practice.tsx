import { useEffect, useState } from "react";
import { Card, Btn, Field, inputCls } from "@/components/shell";
import { ClipboardList, Save, Trash2 } from "lucide-react";

type Draft = {
  education: string;
  interests: string;
  responsibilities: string;
  achievements: string;
  strengths: string;
  development: string;
  motivation: string;
};

const EMPTY_DRAFT: Draft = {
  education: "",
  interests: "",
  responsibilities: "",
  achievements: "",
  strengths: "",
  development: "",
  motivation: "",
};

function storageKey(userId: string) {
  return `issb-biodata-practice:v1:${userId}`;
}

/**
 * A local-only reflection worksheet, not an official ISSB biodata form.
 * Do not add identity numbers, credentials, medical or sensitive family data.
 */
export function IssbBiodataPractice({ userId }: { userId: string }) {
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey(userId));
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setDraft({ ...EMPTY_DRAFT, ...(parsed as Partial<Draft>) });
        }
      }
    } catch {
      setMessage("This browser could not read the saved local draft.");
    } finally {
      setLoaded(true);
    }
  }, [userId]);

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setMessage("");
  }

  function saveDraft() {
    try {
      window.localStorage.setItem(storageKey(userId), JSON.stringify(draft));
      setMessage("Draft saved on this device only.");
    } catch {
      setMessage("Could not save. Check available browser storage.");
    }
  }

  function clearDraft() {
    try {
      window.localStorage.removeItem(storageKey(userId));
      setDraft(EMPTY_DRAFT);
      setMessage("Local practice draft cleared.");
    } catch {
      setMessage("Could not clear this browser's saved draft.");
    }
  }

  return (
    <Card className="mt-4">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><ClipboardList /></span>
        <div>
          <h2 className="font-display text-lg font-extrabold">ISSB biodata preparation</h2>
          <p className="text-xs text-muted">A private reflection worksheet</p>
        </div>
      </div>
      <div className="mb-4 rounded-xl border border-warn/30 bg-warn/5 p-3">
        <p className="text-sm font-bold">Practice worksheet — not an official ISSB form.</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">Nothing is submitted to ISSB. Your answers are saved only in this browser when you press Save. Do not enter CNIC/Form-B numbers, passwords, medical details or sensitive family information.</p>
      </div>
      {!loaded ? <p className="text-sm text-muted">Loading this device's local draft…</p> : (
        <div className="grid gap-3">
          <Field label="Education history (institutions, subjects and years)">
            <textarea className={inputCls + " min-h-24"} value={draft.education} onChange={(e) => update("education", e.target.value)} maxLength={3000} />
          </Field>
          <Field label="Genuine interests and hobbies">
            <textarea className={inputCls + " min-h-20"} value={draft.interests} onChange={(e) => update("interests", e.target.value)} maxLength={2000} />
          </Field>
          <Field label="Responsibilities and activities">
            <textarea className={inputCls + " min-h-20"} value={draft.responsibilities} onChange={(e) => update("responsibilities", e.target.value)} maxLength={2000} />
          </Field>
          <Field label="Achievements and meaningful experiences">
            <textarea className={inputCls + " min-h-20"} value={draft.achievements} onChange={(e) => update("achievements", e.target.value)} maxLength={2000} />
          </Field>
          <Field label="Strengths — with real examples">
            <textarea className={inputCls + " min-h-20"} value={draft.strengths} onChange={(e) => update("strengths", e.target.value)} maxLength={2000} />
          </Field>
          <Field label="Areas you are actively improving">
            <textarea className={inputCls + " min-h-20"} value={draft.development} onChange={(e) => update("development", e.target.value)} maxLength={2000} />
          </Field>
          <Field label="Why you are interested in serving (your own words)">
            <textarea className={inputCls + " min-h-24"} value={draft.motivation} onChange={(e) => update("motivation", e.target.value)} maxLength={3000} />
          </Field>
          <div className="flex flex-wrap items-center gap-2">
            <Btn type="button" onClick={saveDraft}><Save className="mr-2 size-4" />Save on this device</Btn>
            <Btn type="button" tone="ghost" onClick={clearDraft}><Trash2 className="mr-2 size-4" />Clear local draft</Btn>
          </div>
          <p aria-live="polite" className="text-xs text-muted">{message || "Your entries stay in this browser unless you clear its site data."}</p>
        </div>
      )}
    </Card>
  );
}
