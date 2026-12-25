import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { reviewWithCoach } from "@/lib/issb/api";
import { useMe } from "@/components/me";
import { FeatureGate, Btn, PageTitle } from "@/components/shell";

export const Route = createFileRoute("/coach")({ component: CoachGated });

function Coach() {
  const { authPending, signedIn } = useMe();
  const [kind, setKind] = useState("wat");
  const [text, setText] = useState("");
  const [reply, setReply] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  if (authPending) return <p className="text-sm text-muted">Loading…</p>;
  if (!signedIn) {
    return (
      <div>
        <PageTitle kicker="COACH" title="Sign in to use writing feedback" />
        <Link to="/login" className="text-gold">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageTitle
        kicker="COACH"
        title="Review your response"
        lede="Up to 3 short reviews per day. The coach comments on clarity, relevance and structure. It does not assess personality or predict selection."
      />
      <select
        className="mb-3 w-full rounded-xl border border-line bg-bg px-3 py-3 text-sm"
        value={kind}
        onChange={(e) => setKind(e.target.value)}
      >
        <option value="wat">WAT</option>
        <option value="tat">TAT</option>
        <option value="srt">SRT</option>
        <option value="interview">Interview</option>
        <option value="lecturette">Lecturette</option>
      </select>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="min-h-40 w-full rounded-xl border border-line bg-bg px-3 py-3 text-sm outline-none focus:border-gold"
        placeholder="Write your response or story here..."
      />
      <div className="mt-3">
        <Btn
          disabled={busy}
          onClick={() => {
            setBusy(true);
            setErr("");
            setReply("");
            reviewWithCoach({ data: { kind, text } })
              .then((r) => {
                if (r.ok) setReply(r.text);
                else setErr(r.error);
              })
              .catch((error: unknown) => setErr(error instanceof Error ? error.message : "The writing coach is unavailable."))
              .finally(() => setBusy(false));
          }}
        >
          {busy ? "Reviewing…" : "Review response"}
        </Btn>
      </div>
      {err ? <p className="mt-3 text-sm text-bad">{err}</p> : null}
      {reply ? <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{reply}</p> : null}
    </div>
  );
}

function CoachGated() { return <FeatureGate feature="coach"><Coach /></FeatureGate>; }
