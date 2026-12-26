import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Search } from "lucide-react";
import { KNOWLEDGE_TOPICS, type KnowledgeQuestion } from "@/data/academy";
import { PAKISTAN_HISTORY_TOPIC } from "@/data/pakistan-history";
import { useMe } from "@/components/me";
import { Card, FeatureGate, PageTitle } from "@/components/shell";
import { saveAttempt } from "@/lib/issb/api";
import { useDebouncedValue } from "@/hooks/use-debounced-value";

export const Route = createFileRoute("/knowledge")({
  validateSearch: (search: Record<string, unknown>) => ({ topic: typeof search.topic === "string" ? search.topic : undefined }),
  component: KnowledgeGated,
});

type QuizState = { topicSlug: string; index: number; correct: number; selected: number | null; finished: boolean };
const KNOWLEDGE_LIBRARY = [...KNOWLEDGE_TOPICS, PAKISTAN_HISTORY_TOPIC];

function Knowledge() {
  const { topic: topicParam } = Route.useSearch();
  const { signedIn } = useMe();
  const [topicSlug, setTopicSlug] = useState(topicParam ?? "");
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 180);
  const [quiz, setQuiz] = useState<QuizState | null>(null);
  const [saveMessage, setSaveMessage] = useState("");
  const selectedTopic = KNOWLEDGE_LIBRARY.find((topic) => topic.slug === topicSlug);
  const filteredTopics = useMemo(() => KNOWLEDGE_LIBRARY.filter((topic) => `${topic.title} ${topic.category} ${topic.summary} ${topic.facts.map((fact) => `${fact.term} ${fact.detail}`).join(" ")}`.toLowerCase().includes(debouncedQuery.toLowerCase())), [debouncedQuery]);
  const activeQuizTopic = quiz ? KNOWLEDGE_LIBRARY.find((topic) => topic.slug === quiz.topicSlug) : undefined;
  const currentQuestion: KnowledgeQuestion | undefined = activeQuizTopic?.questions[quiz?.index ?? 0];

  function startQuiz(slug: string) {
    setSaveMessage("");
    setTopicSlug(slug);
    setQuiz({ topicSlug: slug, index: 0, correct: 0, selected: null, finished: false });
  }

  async function nextQuestion() {
    if (!quiz || !activeQuizTopic || quiz.selected === null || !currentQuestion) return;
    const nextCorrect = quiz.correct + (quiz.selected === currentQuestion.answer ? 1 : 0);
    if (quiz.index + 1 < activeQuizTopic.questions.length) {
      setQuiz({ ...quiz, index: quiz.index + 1, correct: nextCorrect, selected: null });
      return;
    }
    const score = Math.round((nextCorrect / activeQuizTopic.questions.length) * 100);
    setQuiz({ ...quiz, correct: nextCorrect, selected: null, finished: true });
    if (signedIn) {
      try {
        await saveAttempt({ data: { kind: "gk", score, total: activeQuizTopic.questions.length, detail: `Knowledge topic: ${activeQuizTopic.title}` } });
        setSaveMessage("Your result has been saved to Progress.");
      } catch {
        setSaveMessage("The quiz is complete, but the result could not be saved right now.");
      }
    } else setSaveMessage("Sign in to save this result to your progress.");
  }

  if (quiz && activeQuizTopic && quiz.finished) {
    const score = Math.round((quiz.correct / activeQuizTopic.questions.length) * 100);
    return <div>
      <PageTitle kicker="KNOWLEDGE QUIZ" title="Topic review complete" lede="This is a practice result, not an official assessment score." />
      <Card className="max-w-xl">
        <p className="metric-value text-primary">{score}%</p>
        <p className="mt-1 text-sm text-muted">{quiz.correct} of {activeQuizTopic.questions.length} questions correct in {activeQuizTopic.title}.</p>
        <div className="mt-4 progress-track"><div className="progress-fill" style={{ width: `${score}%` }} /></div>
        <p className="mt-4 text-sm text-muted">{saveMessage}</p>
        <div className="mt-5 flex flex-wrap gap-2"><button type="button" onClick={() => startQuiz(activeQuizTopic.slug)} className="btn-primary">Try again</button><button type="button" onClick={() => setQuiz(null)} className="btn-secondary">Return to topic</button></div>
      </Card>
    </div>;
  }

  if (quiz && activeQuizTopic && currentQuestion) {
    return <div>
      <PageTitle kicker={`KNOWLEDGE QUIZ · ${activeQuizTopic.title}`} title={`Question ${quiz.index + 1} of ${activeQuizTopic.questions.length}`} lede="Choose an answer, read the explanation and then continue." />
      <div className="mb-3 progress-track"><div className="progress-fill" style={{ width: `${((quiz.index + 1) / activeQuizTopic.questions.length) * 100}%` }} /></div>
      <Card className="max-w-2xl">
        <h2 className="font-display text-xl font-extrabold leading-snug">{currentQuestion.question}</h2>
        <div className="mt-5 grid gap-2">
          {currentQuestion.options.map((option, index) => {
            const show = quiz.selected !== null;
            const correct = show && index === currentQuestion.answer;
            const wrong = show && index === quiz.selected && index !== currentQuestion.answer;
            const style = correct ? "border-good bg-good/10 text-good" : wrong ? "border-bad bg-bad/10 text-bad" : "border-line bg-surface-2";
            return <button key={option} type="button" disabled={show} onClick={() => setQuiz({ ...quiz, selected: index })} className={`min-h-12 rounded-xl border px-4 py-3 text-left text-sm font-semibold ${style}`}>{option}</button>;
          })}
        </div>
        {quiz.selected !== null ? <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-3"><p className="flex items-center gap-2 text-sm font-bold text-primary"><CheckCircle2 className="size-4" /> Explanation</p><p className="mt-2 text-sm leading-relaxed text-muted">{currentQuestion.explanation}</p><button type="button" onClick={() => void nextQuestion()} className="btn-primary mt-4">{quiz.index + 1 === activeQuizTopic.questions.length ? "See result" : "Next question"} <ArrowRight className="size-4" /></button></div> : null}
      </Card>
      <button type="button" onClick={() => setQuiz(null)} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-muted"><ArrowLeft className="size-4" /> Exit quiz</button>
    </div>;
  }

  return <div>
    <PageTitle kicker="KNOWLEDGE ATLAS" title="Build your general awareness" lede="Search original reference notes by country, capital, ocean, waterway, Pakistan affairs, science and international organisation." />
    <label className="relative mb-5 block"><Search className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted" /><input className="form-control pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a country, capital, sea, river or topic…" /></label>
    {selectedTopic ? <section>
      <button type="button" onClick={() => { setTopicSlug(""); setQuiz(null); }} className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-primary"><ArrowLeft className="size-4" /> All topics</button>
      <Card>
        <p className="eyebrow">{selectedTopic.category}</p><h2 className="mt-2 font-display text-2xl font-extrabold">{selectedTopic.title}</h2><p className="mt-2 text-sm text-muted">{selectedTopic.summary}</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">{selectedTopic.facts.filter((fact) => `${fact.term} ${fact.detail}`.toLowerCase().includes(query.toLowerCase())).map((fact) => <div key={fact.term} className="rounded-xl border border-line bg-bg-soft p-3"><p className="font-semibold">{fact.term}</p><p className="mt-1 text-sm leading-relaxed text-muted">{fact.detail}</p></div>)}</div>
        {selectedTopic.sources?.length ? <div className="mt-6 border-t border-line pt-4"><h3 className="font-display text-base font-extrabold">Sources & further reading</h3><p className="mt-1 text-xs text-muted">Use primary parliamentary references to verify dates and constitutional details.</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{selectedTopic.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="rounded-xl border border-line bg-surface-2 px-3 py-2 text-sm font-semibold text-primary">{source.label} <ArrowRight className="ml-1 inline size-3.5" /></a>)}</div></div> : null}
        <button type="button" onClick={() => startQuiz(selectedTopic.slug)} className="btn-primary mt-5"><BookOpen className="size-4" /> Practise this topic</button>
      </Card>
    </section> : <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filteredTopics.map((topic) => <button key={topic.slug} type="button" onClick={() => setTopicSlug(topic.slug)} className="action-card p-4 text-left">
          <p className="eyebrow">{topic.category}</p><p className="mt-2 font-display text-lg font-extrabold">{topic.title}</p><p className="mt-2 min-h-12 text-sm leading-relaxed text-muted">{topic.summary}</p><p className="mt-4 text-xs font-bold text-primary">{topic.facts.length} facts · {topic.questions.length} questions <ArrowRight className="ml-1 inline size-3.5" /></p>
        </button>)}
      </div>
      <Card className="mt-6">
        <p className="font-display text-lg font-extrabold">Current affairs: verify the date</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">Current facts change. Keep the event date separate from the article publication date and compare major claims with more than one recognised source.</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {[ ["ISSB official website", "https://issb.gov.pk/"], ["Associated Press of Pakistan", "https://www.app.com.pk/"], ["Dawn", "https://www.dawn.com/"], ["UN News", "https://news.un.org/"], ["WHO News", "https://www.who.int/news"], ["World Bank News", "https://www.worldbank.org/en/news"] ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer" className="rounded-xl border border-line bg-surface-2 px-3 py-2 text-sm font-semibold text-primary">{label} <ArrowRight className="ml-1 inline size-3.5" /></a>)}
        </div>
      </Card>
    </>}
    {!signedIn ? <p className="mt-4 text-xs text-muted">You can read the library without an account. <Link to="/login" className="font-bold text-primary">Sign in</Link> to save quiz results.</p> : null}
  </div>;
}

function KnowledgeGated() { return <FeatureGate feature="learn"><Knowledge /></FeatureGate>; }
