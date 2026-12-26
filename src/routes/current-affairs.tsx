import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownToLine, CalendarDays, Clock3, ExternalLink, Newspaper, RefreshCw, Search } from "lucide-react";
import { CURRENT_AFFAIRS_FEEDS, getPublicationFreshness } from "@/lib/current-affairs";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { Card, PageTitle } from "@/components/shell";

type Article = {
  id: number;
  sourceKey: string;
  sourceName: string;
  title: string;
  canonicalUrl: string;
  publishedAt: string | null;
  eventDate: string | null;
  excerpt: string;
  aiSummary: string;
  keyPoints: string[];
  category: string;
  tags: string[];
  importedAt: string;
};
type PageResponse = {
  articles: Article[];
  nextCursor: string | null;
  lastSync: { status: string; finishedAt: string | null; itemsSaved: number; aiStatus: string; errorMessage: string } | null;
};

export const Route = createFileRoute("/current-affairs")({ component: CurrentAffairs });

const CATEGORIES = ["All", "Pakistan", "World", "Economy", "Health & Science"] as const;

function dateLabel(value: string | null): string {
  if (!value) return "Not independently identified";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi" }).format(date);
}

async function readPage(category: string, cursor?: string | null, search = ""): Promise<PageResponse> {
  const params = new URLSearchParams({ limit: "20" });
  if (category !== "All") params.set("category", category);
  if (cursor) params.set("cursor", cursor);
  if (search.trim()) params.set("q", search.trim());
  const response = await fetch(`/api/current-affairs?${params.toString()}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  const payload = await response.json().catch(() => null) as (PageResponse & { message?: string }) | null;
  if (!response.ok) throw new Error(payload?.message || "Current affairs could not be loaded.");
  return payload ?? { articles: [], nextCursor: null, lastSync: null };
}

function CurrentAffairs() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [search, setSearch] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<PageResponse["lastSync"]>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [moreError, setMoreError] = useState("");
  const debouncedSearch = useDebouncedValue(search, 250);
  const queryVersion = useRef(0);

  useEffect(() => {
    let cancelled = false;
    ++queryVersion.current;
    setLoading(true);
    setLoadingMore(false);
    setError("");
    setArticles([]);
    setNextCursor(null);
    readPage(category, null, debouncedSearch)
      .then((result) => {
        if (cancelled) return;
        setArticles(result.articles);
        setNextCursor(result.nextCursor);
        setLastSync(result.lastSync);
      })
      .catch((reason: unknown) => {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "Current affairs could not be loaded.");
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [category, debouncedSearch]);

  const filtered = articles;

  async function refresh() {
    const version = ++queryVersion.current;
    setLoading(true);
    setError("");
    setMoreError("");
    try {
      const result = await readPage(category, null, debouncedSearch);
      if (version !== queryVersion.current) return;
      setArticles(result.articles);
      setNextCursor(result.nextCursor);
      setLastSync(result.lastSync);
    } catch (reason) {
      if (version === queryVersion.current) setError(reason instanceof Error ? reason.message : "Current affairs could not be refreshed.");
    } finally {
      if (version === queryVersion.current) setLoading(false);
    }
  }

  async function loadMore() {
    if (!nextCursor || loadingMore) return;
    const version = queryVersion.current;
    setLoadingMore(true);
    setMoreError("");
    try {
      const result = await readPage(category, nextCursor, debouncedSearch);
      if (version !== queryVersion.current) return;
      setArticles((current) => {
        const ids = new Set(current.map((article) => article.id));
        return [...current, ...result.articles.filter((article) => !ids.has(article.id))];
      });
      setNextCursor(result.nextCursor);
      setLastSync(result.lastSync);
    } catch (reason) {
      if (version === queryVersion.current) setMoreError(reason instanceof Error ? reason.message : "More articles could not be loaded.");
    } finally {
      if (version === queryVersion.current) setLoadingMore(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageTitle
        kicker="DAILY KNOWLEDGE DESK"
        title="Current Affairs Centre"
        lede="Source-linked news notes for Pakistan, world affairs and science. Publication dates and event dates are kept separate so older events are not mistaken for new developments."
        action={<button type="button" className="btn-secondary" onClick={() => void refresh()} disabled={loading}><RefreshCw className="size-4" /> Refresh archive</button>}
      />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Newspaper className="size-5" /></span>
            <div>
              <p className="font-display text-lg font-extrabold">Daily source archive</p>
              <p className="text-xs text-muted">{lastSync?.finishedAt ? `Last sync: ${dateLabel(lastSync.finishedAt)}` : "Daily import is configured; activation is waiting for the reviewed database setup."}</p>
            </div>
          </div>
          <span className="pill">{lastSync ? `${lastSync.itemsSaved} records stored` : "Archive setup pending"}</span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Articles are represented by headlines, short excerpts, original summaries and links to their publishers. The app does not reproduce full news articles.
        </p>
        <p className="mt-2 text-xs text-muted">
          AI summaries are optional. They appear only after an owner enables the server-side AI setting and configures a provider key; source headlines and links remain available without AI.
        </p>
        {lastSync?.errorMessage ? (
          <p className="mt-3 rounded-lg border border-warn/20 bg-warn/10 p-2 text-xs text-warn">
            Feed health note: {lastSync.errorMessage}
          </p>
        ) : null}
      </Card>

      <div className="flex flex-wrap gap-2" aria-label="Filter current affairs by category">
        {CATEGORIES.map((item) => (
          <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-xl border px-3 py-2 text-sm font-semibold ${category === item ? "border-primary bg-primary/10 text-primary" : "border-line bg-surface text-muted"}`}>
            {item}
          </button>
        ))}
      </div>

      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted" />
        <input className="form-control pl-10" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the full archive: headlines, topics or sources…" />
      </label>

      {error ? <div role="alert" className="rounded-xl border border-warn/30 bg-warn/10 p-4 text-sm text-warn">
        <p className="font-bold">Archive not available yet</p>
        <p className="mt-1">{error}</p>
        <p className="mt-2 text-xs">The owner must review and apply migration 0004 after taking a database backup. Existing learner records are not changed by this page.</p>
      </div> : null}

      {loading ? <div className="grid gap-3 md:grid-cols-2">{[0, 1, 2, 3].map((item) => <div key={item} className="skeleton h-44 rounded-2xl" />)}</div> : null}

      {!loading && !error && filtered.length ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">{filtered.length} {filtered.length === 1 ? "article" : "articles"}{debouncedSearch ? " matching across the archive" : " on this page"}</p>
            {lastSync ? <span className="text-xs text-muted">Sync status: {lastSync.status} · AI: {lastSync.aiStatus}</span> : null}
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            {filtered.map((article) => (
              <Card key={article.id} className="flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="pill">{article.category}</span>
                  <span className="text-xs font-semibold text-muted">{article.sourceName}</span>
                </div>
                <h2 className="mt-3 font-display text-lg font-extrabold leading-snug">{article.title}</h2>
                <div className="mt-3 grid gap-2 text-xs text-muted sm:grid-cols-2">
                  <p className="flex items-start gap-2"><Clock3 className="mt-0.5 size-3.5 shrink-0" /><span><strong className="text-fg">Published:</strong> {dateLabel(article.publishedAt)}<span className="mt-1 block text-[11px] font-semibold text-primary">{({ within_24_hours: "Within 24 hours", within_7_days: "Within 7 days", older_archive: "Older archive", future_timestamp: "Future timestamp — verify source", date_unavailable: "Publication date unavailable" })[getPublicationFreshness(article.publishedAt)]}</span></span></p>
                  <p className="flex items-start gap-2"><CalendarDays className="mt-0.5 size-3.5 shrink-0" /><span><strong className="text-fg">Event date:</strong> {article.eventDate ? dateLabel(article.eventDate) : "Not separately verified"}</span></p>
                </div>
                <div className="mt-4 flex-1">
                  {article.aiSummary ? (
                    <>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-primary">AI study summary</p>
                      <p className="mt-2 text-sm leading-relaxed">{article.aiSummary}</p>
                    </>
                  ) : (
                    <>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-muted">Publisher excerpt</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{article.excerpt || "The publisher has not supplied a short excerpt in its feed."}</p>
                    </>
                  )}
                  {article.keyPoints.length ? <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">{article.keyPoints.map((point, index) => <li key={index}>{point}</li>)}</ul> : null}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                  <span className="text-xs text-muted">Archived {dateLabel(article.importedAt)}</span>
                  <a href={article.canonicalUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary min-h-9 px-3 text-xs">Read at source <ExternalLink className="size-3.5" /></a>
                </div>
              </Card>
            ))}
          </div>
          {moreError ? <p role="alert" className="text-sm text-bad">{moreError}</p> : null}
          {nextCursor ? <div className="flex justify-center"><button type="button" className="btn-secondary" onClick={() => void loadMore()} disabled={loadingMore}><ArrowDownToLine className="size-4" /> {loadingMore ? "Loading…" : "Load older articles"}</button></div> : null}
        </section>
      ) : null}

      {!loading && !error && !filtered.length ? (
        <Card className="py-10 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-surface-2 text-muted"><Newspaper className="size-6" /></span>
          <h2 className="mt-4 font-display text-lg font-extrabold">{search ? "No matching headlines" : "No archived articles yet"}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
            {search ? "Try another keyword or clear the search field." : "The approved RSS feeds will populate this archive after the database migration and daily sync are enabled."}
          </p>
        </Card>
      ) : null}

      <Card>
        <h2 className="font-display text-base font-extrabold">Approved source feeds</h2>
        <p className="mt-1 text-xs text-muted">The importer contacts only these reviewed RSS/Atom feed endpoints. Open each publisher's website for the complete report.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {CURRENT_AFFAIRS_FEEDS.map((feed) => (
            <a key={feed.key} href={feed.url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line bg-surface-2 px-3 py-2 text-sm font-semibold text-primary">
              {feed.name} <ExternalLink className="ml-1 inline size-3.5" />
            </a>
          ))}
        </div>
      </Card>
    </div>
  );
}
