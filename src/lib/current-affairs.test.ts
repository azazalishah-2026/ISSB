import test from "node:test";
import assert from "node:assert/strict";
import { decodeCurrentAffairsCursor, encodeCurrentAffairsCursor } from "./current-affairs-cursor.ts";
import { readBoundedFeedResponse, CURRENT_AFFAIRS_FEEDS, classifyCurrentAffairsCategory, cleanFeedText, getPublicationFreshness, normalizeCurrentAffairsSearch, parseRssFeed } from "./current-affairs.ts";

test("RSS items are reduced to clean, dated headlines and short excerpts", () => {
  const feed = CURRENT_AFFAIRS_FEEDS.find((item) => item.key === "dawn")!;
  const xml = `<?xml version="1.0"?>
    <rss><channel><item>
      <title>Pakistan &amp; regional update</title>
      <link>https://www.dawn.com/news/12345?utm_source=rss</link>
      <guid>https://www.dawn.com/news/12345</guid>
      <pubDate>Fri, 25 Dec 2026 07:00:00 GMT</pubDate>
      <description><![CDATA[<p>Officials released a <strong>public statement</strong>.</p><script>bad()</script>]]></description>
    </item></channel></rss>`;
  const result = parseRssFeed(xml, feed);
  assert.equal(result.length, 1);
  assert.equal(result[0].title, "Pakistan & regional update");
  assert.equal(result[0].canonicalUrl, "https://www.dawn.com/news/12345");
  assert.equal(result[0].publishedAt, "2026-12-25T07:00:00.000Z");
  assert.equal(result[0].excerpt, "Officials released a public statement.");
  assert.equal(result[0].category, "Pakistan");
});

test("Atom links are accepted only from the reviewed feed host", () => {
  const feed = CURRENT_AFFAIRS_FEEDS.find((item) => item.key === "un-news")!;
  const xml = `<feed>
    <entry><title>UN report</title><link rel="alternate" href="https://news.un.org/en/story/2026/12/123"/>
      <updated>2026-12-25T08:30:00Z</updated><summary>Short report text</summary></entry>
    <entry><title>External redirect</title><link href="https://example.com/redirect"/>
      <summary>Must be ignored</summary></entry>
    <entry><title>Unreviewed subdomain</title><link href="https://untrusted.news.un.org/story"/>
      <summary>Must be ignored</summary></entry>
    <entry><title>Credential URL</title><link href="https://reader@news.un.org/story"/>
      <summary>Must be ignored</summary></entry>
    <entry><title>Non-standard port</title><link href="https://news.un.org:8443/story"/>
      <summary>Must be ignored</summary></entry>
  </feed>`;
  const result = parseRssFeed(xml, feed);
  assert.equal(result.length, 1);
  assert.equal(result[0].title, "UN report");
  assert.equal(result[0].canonicalUrl, "https://news.un.org/en/story/2026/12/123");
});

test("duplicate links are ignored and hostile markup is removed", () => {
  const feed = CURRENT_AFFAIRS_FEEDS.find((item) => item.key === "app")!;
  const xml = `<rss><channel>
    <item><title>Same story</title><link>https://www.app.com.pk/story/1</link><description>First</description></item>
    <item><title>Same story duplicate</title><link>https://www.app.com.pk/story/1</link><description>Second</description></item>
  </channel></rss>`;
  assert.equal(parseRssFeed(xml, feed).length, 1);
  assert.equal(cleanFeedText("<p>Hello <b>world</b></p><script>evil()</script> &amp; all"), "Hello world & all");
});

test("oversized feeds are rejected before parsing", () => {
  const feed = CURRENT_AFFAIRS_FEEDS[0]!;
  assert.throws(() => parseRssFeed("x".repeat(1_000_001), feed), /1 MB/);
});


test("economy headlines are categorised without inventing event dates", () => {
  const feed = CURRENT_AFFAIRS_FEEDS.find((item) => item.key === "app")!;
  const xml = `<rss><channel><item>
    <title>Central bank updates its interest rate outlook</title>
    <link>https://www.app.com.pk/economy/123</link>
    <description>Officials discussed inflation and the national budget.</description>
  </item></channel></rss>`;
  const item = parseRssFeed(xml, feed)[0]!;
  assert.equal(item.publishedAt, null);
  assert.equal(classifyCurrentAffairsCategory(item), "Economy");
});


test("publication freshness uses publisher date and never substitutes import time", () => {
  const now = Date.parse("2026-12-27T12:00:00.000Z");
  assert.equal(getPublicationFreshness("2026-12-27T11:00:00.000Z", now), "within_24_hours");
  assert.equal(getPublicationFreshness("2026-12-23T12:00:00.000Z", now), "within_7_days");
  assert.equal(getPublicationFreshness("2026-12-10T12:00:00.000Z", now), "older_archive");
  assert.equal(getPublicationFreshness("2026-12-28T12:00:00.000Z", now), "future_timestamp");
  assert.equal(getPublicationFreshness(null, now), "date_unavailable");
  assert.equal(getPublicationFreshness("not-a-date", now), "date_unavailable");
});


test("archive search normalization bounds input and preserves wildcard characters literally", () => {
  assert.equal(normalizeCurrentAffairsSearch("  Pakistan   Economy  "), "pakistan economy");
  assert.equal(normalizeCurrentAffairsSearch("  "), null);
  assert.equal(normalizeCurrentAffairsSearch(null), null);
  assert.equal(normalizeCurrentAffairsSearch("%_anything"), "%_anything");
  assert.equal(normalizeCurrentAffairsSearch("A".repeat(150))?.length, 100);
});


test("archive pagination cursors round-trip and reject malformed or unsafe values", () => {
  const encoded = encodeCurrentAffairsCursor("2026-12-27T10:30:00.000Z", 42);
  assert.deepEqual(decodeCurrentAffairsCursor(encoded), { timestamp: "2026-12-27T10:30:00.000Z", id: 42 });
  assert.equal(decodeCurrentAffairsCursor("not-a-cursor"), null);
  assert.equal(decodeCurrentAffairsCursor("A".repeat(501)), null);
  assert.equal(decodeCurrentAffairsCursor(Buffer.from(JSON.stringify({ timestamp: "bad", id: 1 })).toString("base64url")), null);
  assert.equal(decodeCurrentAffairsCursor(Buffer.from(JSON.stringify({ timestamp: "2026-12-27T10:30:00Z", id: 1.5 })).toString("base64url")), null);
  assert.equal(decodeCurrentAffairsCursor(Buffer.from(JSON.stringify({ timestamp: "2026-12-27T10:30:00Z", id: -1 })).toString("base64url")), null);
});


test("feed response byte limit is enforced while streaming without trusting Content-Length", async () => {
  const encoder = new TextEncoder();
  const valid = new Response(new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode("Pakistan "));
      controller.enqueue(encoder.encode("news"));
      controller.close();
    },
  }));
  assert.equal(await readBoundedFeedResponse(valid, 32), "Pakistan news");

  const oversized = new Response(new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new Uint8Array(600_000));
      controller.enqueue(new Uint8Array(400_001));
      controller.close();
    },
  }));
  await assert.rejects(() => readBoundedFeedResponse(oversized, 1_000_000), /1 MB/);
});
