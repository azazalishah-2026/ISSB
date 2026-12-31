export type CurrentAffairsFeed = {
  key: string;
  name: string;
  url: string;
  category: string;
  tags: string[];
};

export type ParsedCurrentAffairsItem = {
  sourceKey: string;
  sourceName: string;
  title: string;
  canonicalUrl: string;
  sourceGuid: string;
  publishedAt: string | null;
  excerpt: string;
  category: string;
  tags: string[];
};

/**
 * Only explicitly reviewed RSS/Atom feeds are fetched by the daily importer.
 * Article links are stored as links; article pages themselves are never scraped
 * or republished by this application.
 */
export const CURRENT_AFFAIRS_FEEDS: CurrentAffairsFeed[] = [
  {
    key: "app",
    name: "Associated Press of Pakistan",
    url: "https://www.app.com.pk/feed/",
    category: "Pakistan",
    tags: ["Pakistan", "National"],
  },
  {
    key: "dawn",
    name: "Dawn",
    url: "https://www.dawn.com/feeds/home",
    category: "Pakistan",
    tags: ["Pakistan", "News"],
  },
  {
    key: "un-news",
    name: "United Nations News",
    url: "https://news.un.org/feed/subscribe/en/news/all/rss.xml",
    category: "World",
    tags: ["World", "International"],
  },
  {
    key: "who",
    name: "World Health Organization",
    url: "https://www.who.int/rss-feeds/news-english.xml",
    category: "Health & Science",
    tags: ["Health", "Science"],
  },
];

function decodeEntities(input: string): string {
  return input.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, code: string) => {
    const lower = code.toLowerCase();
    if (lower === "amp") return "&";
    if (lower === "lt") return "<";
    if (lower === "gt") return ">";
    if (lower === "quot") return '"';
    if (lower === "apos") return "'";
    if (lower === "nbsp") return " ";
    try {
      const point = lower.startsWith("#x")
        ? Number.parseInt(lower.slice(2), 16)
        : Number.parseInt(lower.slice(1), 10);
      return Number.isFinite(point) && point >= 0 && point <= 0x10ffff
        ? String.fromCodePoint(point)
        : entity;
    } catch {
      return entity;
    }
  });
}

/** Reduce untrusted feed markup to plain text before it is rendered or stored. */
export function cleanFeedText(value: string, maxLength = 700): string {
  const plain = decodeEntities(
    value
      .replace(/<!\[CDATA\[/gi, " ")
      .replace(/\]\]>/g, " ")
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " "),
  ).replace(/<[^>]*>/g, " ").replace(/\s+([,.;:!?])/g, "$1").replace(/\s+/g, " ").trim();
  return plain.slice(0, maxLength);
}

function tagValue(block: string, names: string[]): string {
  for (const name of names) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}\\s*>`, "i").exec(block);
    if (match?.[1]) return match[1].trim();
  }
  return "";
}

function entryLink(block: string): string {
  const links = [...block.matchAll(/<link\b([^>]*)\/?\s*>/gi)];
  for (const match of links) {
    const attributes = match[1] ?? "";
    const rel = /\brel=["']([^"']+)["']/i.exec(attributes)?.[1]?.toLowerCase();
    const href = /\bhref=["']([^"']+)["']/i.exec(attributes)?.[1];
    if (href && (!rel || rel === "alternate")) return href;
  }
  return tagValue(block, ["link"]);
}

function normalizeArticleUrl(raw: string, feedUrl: string): string | null {
  try {
    const url = new URL(decodeEntities(raw.trim()));
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.username || url.password || url.port) return null;
    const feedHost = new URL(feedUrl).hostname.replace(/^www\./i, "").toLowerCase();
    const articleHost = url.hostname.replace(/^www\./i, "").toLowerCase();
    if (articleHost !== feedHost) return null;
    url.hash = "";
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|fbclid$|gclid$|mc_cid$|mc_eid$)/i.test(key)) url.searchParams.delete(key);
    }
    return url.toString();
  } catch {
    return null;
  }
}

function parsePublishedAt(value: string): string | null {
  if (!value) return null;
  const timestamp = Date.parse(cleanFeedText(value, 120));
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null;
}

/**
 * Parse a bounded RSS 2.0 or Atom feed. The parser keeps a headline, source URL,
 * publication timestamp and short excerpt only. It deliberately does not infer
 * an event date from the article publication date.
 */
export function parseRssFeed(
  xml: string,
  feed: CurrentAffairsFeed,
  maxItems = 20,
): ParsedCurrentAffairsItem[] {
  if (xml.length > 1_000_000) throw new Error("Feed exceeded the 1 MB import limit.");
  const entries = [...xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi)].slice(0, maxItems);
  const unique = new Set<string>();
  const output: ParsedCurrentAffairsItem[] = [];

  for (const match of entries) {
    const block = match[2] ?? "";
    const title = cleanFeedText(tagValue(block, ["title"]), 240);
    const rawLink = entryLink(block);
    const canonicalUrl = normalizeArticleUrl(rawLink, feed.url);
    if (!title || !canonicalUrl || unique.has(canonicalUrl)) continue;
    unique.add(canonicalUrl);

    const published = tagValue(block, ["pubDate", "published", "updated", "dc:date"]);
    const excerpt = cleanFeedText(
      tagValue(block, ["description", "summary", "content:encoded", "content"]),
      700,
    );
    const sourceGuid = cleanFeedText(tagValue(block, ["guid", "id"]), 400);
    output.push({
      sourceKey: feed.key,
      sourceName: feed.name,
      title,
      canonicalUrl,
      sourceGuid,
      publishedAt: parsePublishedAt(published),
      excerpt,
      category: feed.category,
      tags: feed.tags,
    });
  }

  return output;
}


/** Read an untrusted feed response with a hard byte limit, even when Content-Length is absent or false. */
export async function readBoundedFeedResponse(response: Response, maxBytes = 1_000_000): Promise<string> {
  const declaredLength = Number(response.headers.get("content-length") ?? 0);
  if (declaredLength > maxBytes) throw new Error("Feed exceeded the 1 MB import limit.");
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let bytesRead = 0;
  let output = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytesRead += value.byteLength;
      if (bytesRead > maxBytes) {
        await reader.cancel("Feed exceeded the 1 MB import limit.");
        throw new Error("Feed exceeded the 1 MB import limit.");
      }
      output += decoder.decode(value, { stream: true });
    }
    output += decoder.decode();
    return output;
  } finally {
    reader.releaseLock();
  }
}

/** Classify economy-related headlines without attempting to infer missing facts. */
export function classifyCurrentAffairsCategory(item: ParsedCurrentAffairsItem): string {
  const content = (item.title + " " + item.excerpt).toLowerCase();
  const economyTerms = [
    "economy", "economic", "inflation", "currency", "rupee", "budget",
    "fiscal", "trade deficit", "exports", "imports", "interest rate",
    "central bank", "state bank", "finance ministry",
  ];
  return economyTerms.some((term) => content.includes(term)) ? "Economy" : item.category;
}


export type PublicationFreshness = "within_24_hours" | "within_7_days" | "older_archive" | "future_timestamp" | "date_unavailable";

/** Classify publication age without treating an import timestamp as a publication date. */
export function getPublicationFreshness(
  publishedAt: string | null,
  nowMs = Date.now(),
): PublicationFreshness {
  if (!publishedAt) return "date_unavailable";
  const publishedMs = Date.parse(publishedAt);
  if (!Number.isFinite(publishedMs)) return "date_unavailable";
  const ageMs = nowMs - publishedMs;
  if (ageMs < -5 * 60 * 1000) return "future_timestamp";
  if (ageMs <= 24 * 60 * 60 * 1000) return "within_24_hours";
  if (ageMs <= 7 * 24 * 60 * 60 * 1000) return "within_7_days";
  return "older_archive";
}


/** Normalize and bound a search term before using it as a literal SQL substring. */
export function normalizeCurrentAffairsSearch(value: string | null | undefined): string | null {
  const normalized = value?.trim().replace(/\s+/g, " ").toLowerCase() ?? "";
  return normalized ? normalized.slice(0, 100) : null;
}
