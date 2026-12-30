import { timingSafeEqual } from "node:crypto";
import { createFileRoute } from "@tanstack/react-router";
import { CurrentAffairsDisabledError, InvalidCurrentAffairsCursorError, listCurrentAffairs, syncCurrentAffairs } from "@/lib/current-affairs.server";

function matchesCronSecret(header: string | null, secret: string): boolean {
  if (!header) return false;
  const received = Buffer.from(header);
  const expected = Buffer.from(`Bearer ${secret}`);
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export const Route = createFileRoute("/api/current-affairs")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // Vercel Cron sends an authenticated GET request. Keep ordinary archive
        // reads public while requiring the server-only bearer secret for sync.
        const secret = process.env.CRON_SECRET?.trim();
        if (secret && matchesCronSecret(request.headers.get("authorization"), secret)) {
          if (process.env.CURRENT_AFFAIRS_SYNC_ENABLED !== "true") {
            return Response.json({ status: "disabled", message: "Current Affairs sync is waiting for database setup." });
          }
          try {
            return Response.json(await syncCurrentAffairs());
          } catch (error) {
            if (error instanceof CurrentAffairsDisabledError) {
              return Response.json({ error: "feature_disabled", message: error.message }, { status: 503 });
            }
            return Response.json({ error: "current_affairs_sync_failed" }, { status: 500 });
          }
        }

        const url = new URL(request.url);
        const category = url.searchParams.get("category");
        const cursor = url.searchParams.get("cursor");
        const limit = Number(url.searchParams.get("limit") ?? 20);
        const search = url.searchParams.get("q");
        try {
          const result = await listCurrentAffairs({ category, cursor, limit, search });
          return Response.json(result, {
            headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" },
          });
        } catch (error) {
          if (error instanceof CurrentAffairsDisabledError) {
            return Response.json({ error: "feature_disabled", message: error.message }, { status: 503 });
          }
          if (error instanceof InvalidCurrentAffairsCursorError) {
            return Response.json({ error: "invalid_cursor", message: error.message }, { status: 400 });
          }
          return Response.json({
            error: "archive_not_ready",
            message: "The Current Affairs archive is waiting for its reviewed database migration.",
            articles: [],
            nextCursor: null,
            lastSync: null,
          }, { status: 503 });
        }
      },
      POST: async ({ request }) => {
        // Keep the same authenticated trigger available for controlled manual calls.
        if (process.env.CURRENT_AFFAIRS_SYNC_ENABLED !== "true") {
          return Response.json({ status: "disabled", message: "Current Affairs sync is waiting for database setup." });
        }
        const secret = process.env.CRON_SECRET?.trim();
        if (!secret) {
          return Response.json({ error: "cron_secret_not_configured" }, { status: 503 });
        }
        if (!matchesCronSecret(request.headers.get("authorization"), secret)) {
          return Response.json({ error: "unauthorized" }, { status: 401 });
        }
        try {
          return Response.json(await syncCurrentAffairs());
        } catch (error) {
          if (error instanceof CurrentAffairsDisabledError) {
            return Response.json({ error: "feature_disabled", message: error.message }, { status: 503 });
          }
          return Response.json({ error: "current_affairs_sync_failed" }, { status: 500 });
        }
      },
    },
  },
});
