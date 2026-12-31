import { getSql, getCronSql, type Sql } from "@/lib/db";
import { currentAffairsFeatureEnabled } from "@/lib/current-affairs-feature";
import { decodeCurrentAffairsCursor, encodeCurrentAffairsCursor } from "@/lib/current-affairs-cursor";
import {
  CURRENT_AFFAIRS_FEEDS,
  classifyCurrentAffairsCategory,
  parseRssFeed,
  normalizeCurrentAffairsSearch,
  readBoundedFeedResponse,
  type ParsedCurrentAffairsItem,
} from "@/lib/current-affairs";

type DbArticle = {
  id: number;
  source_key: string;
  source_name: string;
  title: string;
  canonical_url: string;
  published_at: string | null;
  event_date: string | null;
  excerpt: string;
  ai_summary: string;
  key_points: unknown;
  category: string;
  tags: unknown;
  imported_at: string;
};

function stringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string");
  if (typeof value === "string") {
    try {
      const parsed: unknown = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
    } catch {
      return [];
    }
  }
  return [];
}

export type CurrentAffairsArticle = {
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

export type CurrentAffairsPage = {
  articles: CurrentAffairsArticle[];
  nextCursor: string | null;
  lastSync: { status: string; finishedAt: string | null; itemsSaved: number; aiStatus: string; errorMessage: string } | null;
};

function toArticle(row: DbArticle): CurrentAffairsArticle {
  return {
    id: Number(row.id),
    sourceKey: row.source_key,
    sourceName: row.source_name,
    title: row.title,
    canonicalUrl: row.canonical_url,
    publishedAt: row.published_at,
    eventDate: row.event_date,
    excerpt: row.excerpt,
    aiSummary: row.ai_summary,
    keyPoints: stringArray(row.key_points),
    category: row.category,
    tags: stringArray(row.tags),
    importedAt: row.imported_at,
  };
}

export class InvalidCurrentAffairsCursorError extends Error {
  constructor() {
    super("The pagination cursor is invalid. Refresh the archive and try again.");
    this.name = "InvalidCurrentAffairsCursorError";
  }
}

export class CurrentAffairsDisabledError extends Error {
  constructor() {
    super("The Current Affairs section is temporarily unavailable.");
    this.name = "CurrentAffairsDisabledError";
  }
}

async function assertCurrentAffairsEnabled(sql: Sql): Promise<void> {
  const rows = await sql<{ enabled: boolean }>`select enabled from feature_controls where feature_key = 'current-affairs' limit 1`;
  if (!currentAffairsFeatureEnabled(rows[0])) throw new CurrentAffairsDisabledError();
}

export async function listCurrentAffairs(options: {
  category?: string | null;
  cursor?: string | null;
  limit?: number;
  search?: string | null;
} = {}): Promise<CurrentAffairsPage> {
  const sql = await getSql();
  await assertCurrentAffairsEnabled(sql);
  const categories = new Set(["Pakistan", "World", "Economy", "Health & Science"]);
  const category = options.category && categories.has(options.category) ? options.category : null;
  const cursorValue = options.cursor ?? null;
  const cursor = decodeCurrentAffairsCursor(cursorValue);
  if (cursorValue !== null && !cursor) throw new InvalidCurrentAffairsCursorError();
  const search = normalizeCurrentAffairsSearch(options.search);
  const requestedLimit = Number.isFinite(options.limit) ? Number(options.limit) : 20;
  const limit = Math.max(1, Math.min(50, Math.round(requestedLimit)));
  const rows = await sql.query<DbArticle>(
    `select id, source_key, source_name, title, canonical_url,
            published_at::text as published_at, event_date::text as event_date,
            excerpt, ai_summary, key_points, category, tags,
            imported_at::text as imported_at
       from current_affairs_articles
      where ($1::text is null or category = $1)
        and ($2::timestamptz is null
          or (coalesce(published_at, imported_at), id) < ($2::timestamptz, $3::bigint))
        and ($5::text is null or position($5 in lower(concat_ws(' ', title, source_name, excerpt, ai_summary, category, tags::text, key_points::text))) > 0)
      order by coalesce(published_at, imported_at) desc, id desc
      limit $4`,
    [category, cursor?.timestamp ?? null, cursor?.id ?? null, limit + 1, search],
  );
  const hasMore = rows.length > limit;
  const pageRows = hasMore ? rows.slice(0, limit) : rows;
  const last = pageRows.at(-1);
  const syncRows = await sql<{
    status: string;
    finished_at: string | null;
    items_saved: number;
    ai_status: string;
    error_message: string;
  }>`select status, finished_at::text as finished_at, items_saved, ai_status, error_message
      from current_affairs_sync_runs order by sync_date desc limit 1`;

  const sync = syncRows[0];
  return {
    articles: pageRows.map(toArticle),
    nextCursor: hasMore && last ? encodeCurrentAffairsCursor(last.published_at ?? last.imported_at, Number(last.id)) : null,
    lastSync: sync ? {
      status: sync.status,
      finishedAt: sync.finished_at,
      itemsSaved: Number(sync.items_saved),
      aiStatus: sync.ai_status,
      errorMessage: sync.error_message,
    } : null,
  };
}

async function fetchFeed(feed: (typeof CURRENT_AFFAIRS_FEEDS)[number]): Promise<ParsedCurrentAffairsItem[]> {
  const response = await fetch(feed.url, {
    method: "GET",
    headers: {
      Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.1",
      "User-Agent": "ISSB-Master-Academy/1.0 (source-linked educational feed reader)",
    },
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`${feed.key}: feed returned HTTP ${response.status}`);
  const xml = await readBoundedFeedResponse(response).catch((error: unknown) => {
    if (error instanceof Error && error.message.includes("1 MB")) throw new Error(`${feed.key}: feed exceeded the size limit`);
    throw error;
  });
  return parseRssFeed(xml, feed, 20);
}

type AiSummary = { id: number; summary: string; keyPoints: string[] };

async function summariseWithAi(rows: Array<{ id: number; title: string; source_name: string; published_at: string | null; excerpt: string }>): Promise<AiSummary[] | null> {
  const apiKey = process.env.XAI_API_KEY?.trim();
  if (!apiKey || process.env.CURRENT_AFFAIRS_AI_ENABLED !== "true" || !rows.length) return null;

  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(12_000),
    body: JSON.stringify({
      model: "grok-4.7",
      temperature: 0.15,
      max_tokens: 2200,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are a careful educational news summariser. Use ONLY the supplied source titles and excerpts. Do not add background facts, infer missing event dates, speculate, or predict outcomes. Return one JSON object with an items array. Each item must contain id (integer), summary (maximum 65 words) and keyPoints (up to 3 short factual points). If the excerpt is empty or insufficient, write a cautious summary that says details are limited and return no key points. Use clear, neutral English.",
        },
        { role: "user", content: JSON.stringify(rows) },
      ],
    }),
  });
  if (!response.ok) throw new Error(`AI summariser returned HTTP ${response.status}`);
  const body = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
  const content = body.choices?.[0]?.message?.content;
  if (!content) throw new Error("AI summariser returned an empty response.");
  const parsed = JSON.parse(content) as { items?: unknown };
  if (!Array.isArray(parsed.items)) throw new Error("AI summariser returned an invalid result.");

  const validIds = new Set(rows.map((row) => row.id));
  return parsed.items.flatMap((candidate): AiSummary[] => {
    if (!candidate || typeof candidate !== "object") return [];
    const item = candidate as { id?: unknown; summary?: unknown; keyPoints?: unknown };
    if (typeof item.id !== "number" || !validIds.has(item.id) || typeof item.summary !== "string") return [];
    const summary = item.summary.trim().slice(0, 650);
    const keyPoints = Array.isArray(item.keyPoints)
      ? item.keyPoints.filter((point): point is string => typeof point === "string").slice(0, 3).map((point) => point.trim().slice(0, 180)).filter(Boolean)
      : [];
    return summary ? [{ id: item.id, summary, keyPoints }] : [];
  });
}

export async function syncCurrentAffairs(): Promise<{
  status: "completed" | "partial" | "already_completed" | "already_running";
  itemsFound: number;
  itemsSaved: number;
  aiStatus: string;
  feedErrors: string[];
}> {
  const sql = await getCronSql();
  await assertCurrentAffairsEnabled(sql);
  const syncDate = new Date().toISOString().slice(0, 10);
  const started = await sql.query<{ sync_date: string; started_at: string }>(
    `insert into current_affairs_sync_runs (sync_date, status, started_at, error_message)
     values ($1::date, 'running', now(), '')
     on conflict (sync_date) do update
       set status = 'running', started_at = now(), finished_at = null,
           items_found = 0, items_saved = 0, ai_status = 'not_configured', error_message = ''
       where current_affairs_sync_runs.status in ('failed', 'partial')
          or (current_affairs_sync_runs.status = 'running'
              and current_affairs_sync_runs.started_at < now() - interval '10 minutes')
     returning sync_date::text as sync_date, started_at::text as started_at`,
    [syncDate],
  );
  if (!started.length) {
    const existing = await sql<{ status: string; items_saved: number; ai_status: string }>`select status, items_saved, ai_status from current_affairs_sync_runs where sync_date = ${syncDate}::date`;
    return {
      status: existing[0]?.status === "completed" ? "already_completed" : "already_running",
      itemsFound: 0,
      itemsSaved: Number(existing[0]?.items_saved ?? 0),
      aiStatus: existing[0]?.ai_status ?? "not_started",
      feedErrors: [],
    };
  }

  const claimedAt = started[0]!.started_at;

  try {
    const feedResults = await Promise.allSettled(CURRENT_AFFAIRS_FEEDS.map(fetchFeed));
    const feedErrors = feedResults.flatMap((result, index) =>
      result.status === "rejected"
        ? [`${CURRENT_AFFAIRS_FEEDS[index]?.name ?? "Feed"}: ${result.reason instanceof Error ? result.reason.message.slice(0, 180) : "feed unavailable"}`]
        : [],
    );
    const unique = new Map<string, ParsedCurrentAffairsItem>();
    for (const result of feedResults) {
      if (result.status !== "fulfilled") continue;
      for (const item of result.value) unique.set(item.canonicalUrl, item);
    }
    const items = [...unique.values()].map((item) => ({ ...item, category: classifyCurrentAffairsCategory(item) }));
    if (!items.length && feedErrors.length === CURRENT_AFFAIRS_FEEDS.length) {
      throw new Error("All approved news feeds were unavailable during this sync.");
    }

    let stored: Array<{ id: number; title: string; source_name: string; published_at: string | null; excerpt: string }> = [];
    if (items.length) {
      stored = await sql.query<{ id: number; title: string; source_name: string; published_at: string | null; excerpt: string }>(
        `with owned_lease as materialized (
           select sync_date
             from current_affairs_sync_runs
            where sync_date = $2::date and started_at = $3::timestamptz and status = 'running'
            for update
         )
         insert into current_affairs_articles
          (source_key, source_name, title, canonical_url, source_guid, published_at, excerpt, category, tags, last_seen_at, updated_at)
         select incoming.source_key, incoming.source_name, incoming.title, incoming.canonical_url,
                incoming.source_guid, incoming.published_at, incoming.excerpt, incoming.category, incoming.tags, now(), now()
           from jsonb_to_recordset($1::jsonb) as incoming(
             source_key text, source_name text, title text, canonical_url text, source_guid text,
             published_at timestamptz, excerpt text, category text, tags text[]
           )
           cross join owned_lease
         on conflict (canonical_url) do update set
           source_name = excluded.source_name,
           title = excluded.title,
           source_guid = case when excluded.source_guid <> '' then excluded.source_guid else current_affairs_articles.source_guid end,
           published_at = coalesce(excluded.published_at, current_affairs_articles.published_at),
           excerpt = case when excluded.excerpt <> '' then excluded.excerpt else current_affairs_articles.excerpt end,
           category = excluded.category,
           tags = excluded.tags,
           last_seen_at = now(),
           updated_at = now()
         returning id, title, source_name, published_at::text as published_at, excerpt`,
        [JSON.stringify(items), syncDate, claimedAt],
      );
    }

    let aiStatus = "not_configured";
    const aiCandidates = [...stored]
      .sort((left, right) => (Date.parse(right.published_at ?? "") || 0) - (Date.parse(left.published_at ?? "") || 0))
      .slice(0, 12);
    try {
      const summaries = await summariseWithAi(aiCandidates);
      if (summaries?.length) {
        const updates = summaries.map((item) => ({
          id: item.id,
          ai_summary: item.summary,
          key_points: item.keyPoints,
        }));
        const updatedSummaries = await sql.query<{ id: number }>(
          `with owned_lease as materialized (
             select sync_date
               from current_affairs_sync_runs
              where sync_date = $2::date and started_at = $3::timestamptz and status = 'running'
              for update
           )
           update current_affairs_articles as article
              set ai_summary = update_row.ai_summary,
                  key_points = update_row.key_points,
                  updated_at = now()
             from jsonb_to_recordset($1::jsonb) as update_row(
               id bigint, ai_summary text, key_points jsonb
             )
             cross join owned_lease
            where article.id = update_row.id
            returning article.id`,
          [JSON.stringify(updates), syncDate, claimedAt],
        );
        if (updatedSummaries.length !== updates.length) {
          throw new Error("Current Affairs sync lease was replaced before AI summaries could be saved.");
        }
        aiStatus = "completed";
      } else if (process.env.XAI_API_KEY?.trim() && process.env.CURRENT_AFFAIRS_AI_ENABLED === "true") {
        aiStatus = "no_summary_returned";
      }
    } catch {
      aiStatus = "failed_fallback_to_source_excerpt";
    }

    const finalStatus = feedErrors.length ? "partial" : "completed";
    const finished = await sql.query<{ sync_date: string }>(
      `update current_affairs_sync_runs
          set status = $3, items_found = $4, items_saved = $5,
              ai_status = $6, error_message = $7, finished_at = now()
        where sync_date = $1::date and started_at = $2::timestamptz and status = 'running'
        returning sync_date::text as sync_date`,
      [syncDate, claimedAt, finalStatus, items.length, stored.length, aiStatus, feedErrors.join(" | ").slice(0, 1000)],
    );
    if (!finished.length) throw new Error("Current Affairs sync lease was replaced; this older attempt was prevented from updating the ledger.");

    return {
      status: finalStatus,
      itemsFound: items.length,
      itemsSaved: stored.length,
      aiStatus,
      feedErrors,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message.slice(0, 1000) : "Current affairs sync failed.";
    await sql.query(
      `update current_affairs_sync_runs
          set status = 'failed', error_message = $3, finished_at = now()
        where sync_date = $1::date and started_at = $2::timestamptz and status = 'running'`,
      [syncDate, claimedAt, message],
    );
    throw error;
  }
}
