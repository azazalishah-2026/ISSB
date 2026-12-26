import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Bot, Clock3, Send, ShieldCheck, Trash2, WifiOff } from "lucide-react";
import { useMe } from "@/components/me";
import { Card, PageTitle } from "@/components/shell";
import {
  answerOfflineQuestion,
  getOfflineTopicCount,
  OFFLINE_CHAT_STORAGE_PREFIX,
  OFFLINE_CHAT_TTL_MS,
  pruneOfflineChat,
  type OfflineChatMessage,
} from "@/lib/offline-study";

export const Route = createFileRoute("/offline-study")({ component: OfflineStudy });

const CHAT_RETENTION_DAYS = Math.round(OFFLINE_CHAT_TTL_MS / (24 * 60 * 60 * 1000));

const SUGGESTIONS = [
  "When was the Lahore Resolution adopted?",
  "Explain the 1973 Constitution",
  "What is the capital of Khyber Pakhtunkhwa?",
  "What does verbal reasoning test?",
  "Explain the Pakistan Movement",
];

function makeId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function OfflineStudy() {
  const { me } = useMe();
  const storageKey = `${OFFLINE_CHAT_STORAGE_PREFIX}${me?.userId ?? "guest"}`;
  const [messages, setMessages] = useState<OfflineChatMessage[]>([]);
  const [historyReady, setHistoryReady] = useState(false);
  const [loadedStorageKey, setLoadedStorageKey] = useState("");
  const [question, setQuestion] = useState("");
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setHistoryReady(false);
    try {
      const saved = window.localStorage.getItem(storageKey);
      const parsed = saved ? JSON.parse(saved) as OfflineChatMessage[] : [];
      const clean = Array.isArray(parsed) ? pruneOfflineChat(parsed) : [];
      setMessages(clean);
      if (saved && clean.length !== parsed.length) {
        window.localStorage.setItem(storageKey, JSON.stringify(clean));
      }
      setStorageAvailable(true);
    } catch {
      setMessages([]);
      setStorageAvailable(false);
    }
    setLoadedStorageKey(storageKey);
    setHistoryReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (!historyReady || loadedStorageKey !== storageKey) return;
    try {
      const clean = pruneOfflineChat(messages);
      window.localStorage.setItem(storageKey, JSON.stringify(clean));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }, [historyReady, loadedStorageKey, messages, storageKey]);

  const visibleMessages = loadedStorageKey === storageKey ? messages : [];
  const latestUserQuestion = useMemo(
    () => [...visibleMessages].reverse().find((message) => message.role === "user")?.text ?? "",
    [visibleMessages],
  );

  function sendQuestion(value = question) {
    const text = value.trim();
    if (!text || !historyReady || loadedStorageKey !== storageKey) return;
    const answer = answerOfflineQuestion(text, latestUserQuestion);
    const now = Date.now();
    const userMessage: OfflineChatMessage = { id: makeId(), role: "user", text, createdAt: now };
    const assistantMessage: OfflineChatMessage = {
      id: makeId(),
      role: "assistant",
      text: answer.answer,
      createdAt: now,
      references: answer.references,
    };
    setMessages((current) => pruneOfflineChat([...current, userMessage, assistantMessage]).slice(-100));
    setQuestion("");
    setNotice(answer.usedPreviousContext ? "Follow-up linked to your previous question." : "");
  }

  function clearHistory() {
    setMessages([]);
    try {
      window.localStorage.removeItem(storageKey);
      setNotice("This device's study chat was cleared.");
    } catch {
      setNotice("Chat cleared from the screen; browser storage could not be updated.");
    }
  }

  return (
    <div className="space-y-6">
      <PageTitle
        kicker="OFFLINE-FIRST LEARNING"
        title="Study Assistant"
        lede="Ask about the academy's downloaded lessons, Pakistan history, general knowledge and practice explanations. Answers are retrieved from local study material; no API key or internet connection is required."
        action={<span className="inline-flex items-center gap-2 rounded-full border border-good/30 bg-good/10 px-3 py-2 text-xs font-bold text-good"><WifiOff className="size-4" /> On-device mode</span>}
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <Card><BookOpen className="size-5 text-primary" /><p className="mt-2 font-display text-xl font-extrabold">{getOfflineTopicCount()}</p><p className="text-xs text-muted">Study items indexed</p></Card>
        <Card><Clock3 className="size-5 text-primary" /><p className="mt-2 font-display text-xl font-extrabold">{CHAT_RETENTION_DAYS} days</p><p className="text-xs text-muted">Local chat history retention</p></Card>
        <Card><ShieldCheck className="size-5 text-primary" /><p className="mt-2 font-display text-xl font-extrabold">No API key</p><p className="text-xs text-muted">Questions stay on this device</p></Card>
      </div>
      <Card>
        <div className="flex items-start gap-3">
          <span className="rounded-xl bg-primary/10 p-2 text-primary"><Bot className="size-5" /></span>
          <div>
            <h2 className="font-display text-lg font-extrabold">What this assistant can do</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">It searches the bundled ISSB notes, Pakistan-history timeline, Knowledge Atlas and practice explanations. It can connect short follow-up questions to the previous question. It is a local reference search tool, not a generative AI model, and it cannot browse new news or answer beyond the downloaded material.</p>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">Offline preparation: open this page while connected, let it load fully, then reload once while still online. Selected study pages and same-origin app assets will be cached for later offline visits. To add the academy to your phone's Home Screen, open the <a href="/?install=1" className="font-bold text-primary underline">phone installation guide</a>.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {SUGGESTIONS.map((item) => <button key={item} type="button" onClick={() => sendQuestion(item)} className="rounded-xl border border-line bg-surface-2 px-3 py-2 text-left text-xs font-semibold text-primary hover:border-primary/50">{item}</button>)}
        </div>
      </Card>
      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-extrabold">Your study conversation</h2>
          <button type="button" onClick={clearHistory} className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-bad"><Trash2 className="size-3.5" /> Clear</button>
        </div>
        {!historyReady ? <div className="skeleton h-28 rounded-xl" /> : visibleMessages.length === 0 ? <div className="rounded-xl border border-dashed border-line bg-bg-soft p-5 text-center"><p className="font-semibold">Start with a study question</p><p className="mt-1 text-sm text-muted">For example: “What happened on 23 March 1940?”</p></div> : <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
          {visibleMessages.map((message) => <div key={message.id} className={message.role === "user" ? "ml-6 rounded-2xl rounded-br-sm bg-primary p-3 text-sm text-primary-ink" : "mr-3 rounded-2xl rounded-bl-sm border border-line bg-bg-soft p-3 text-sm"}>
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-wider opacity-70">{message.role === "user" ? "You" : "Study library"}</p>
            <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
            {message.references?.length ? <div className="mt-3 space-y-2 border-t border-line/70 pt-2">
              {message.references.map((reference, index) => <div key={`${reference.title}-${index}`} className="rounded-lg border border-line bg-surface p-2">
                <p className="text-xs font-bold">{reference.title}</p>
                <p className="mt-1 text-[11px] text-muted">{reference.category}</p>
                {reference.url && reference.sourceLabel ? <a href={reference.url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs font-bold text-primary">{reference.sourceLabel}</a> : null}
              </div>)}
            </div> : null}
          </div>)}
        </div>}
        {notice ? <p role="status" className="text-xs text-muted">{notice}</p> : null}
        {!storageAvailable ? <p className="text-xs text-warn">Browser storage is unavailable. This conversation may not remain after the page closes.</p> : <p className="text-xs text-muted">Chat history is saved only in this browser on this device. Messages older than 30 days are removed the next time this page opens. Clear the chat before sharing the device, and do not enter passwords or other sensitive information.</p>}
        <form className="flex items-end gap-2" onSubmit={(event) => { event.preventDefault(); sendQuestion(); }}>
          <textarea value={question} onChange={(event) => setQuestion(event.target.value)} rows={2} maxLength={500} placeholder="Ask a question from your study library…" className="form-control min-h-[54px] resize-y" />
          <button type="submit" disabled={!question.trim() || !historyReady || loadedStorageKey !== storageKey} className="btn-primary min-h-[54px] shrink-0 px-4" aria-label="Send question"><Send className="size-4" /></button>
        </form>
      </Card>
      <Card className="border-warn/30">
        <p className="font-display font-extrabold">External AI provider connections</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">This build does not ask learners to paste personal API keys. Provider connections are paused until each provider's age, privacy and pricing rules are confirmed for the academy's audience. Never paste a private API key into a chat or public form.</p>
        <Link to="/knowledge" search={{ topic: undefined }} className="mt-3 inline-flex text-sm font-bold text-primary">Open Knowledge Atlas</Link>
      </Card>
    </div>
  );
}
