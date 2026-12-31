# Current Affairs Centre — deployment and activation

## What this feature does

- Shows a public, searchable archive at `/current-affairs`.
- Imports headlines and short source excerpts from four reviewed RSS/Atom feeds: Associated Press of Pakistan, Dawn, UN News and WHO.
- Keeps the publisher name, canonical source URL, publication timestamp, optional separately verified event date, excerpt, category, tags and import timestamp.
- Uses an idempotent URL upsert and one sync ledger row per UTC day.
- Uses per-feed 8-second timeouts, a 1 MB response cap, a maximum of 20 entries per feed and feed-specific error reporting.
- Optionally creates original AI summaries and up to three key points for no more than 12 latest items in one daily batch. If AI is unavailable or disabled, the article remains available with its source excerpt.

The importer does not scrape full article pages, rehost publisher images, or copy full copyrighted articles. Event dates are not inferred from publication dates. The AI summariser is instructed to use only the supplied excerpt and headline; generated notes remain study aids and must be checked against the source.

## Important activation gate

**Migration 0004 has been committed but has NOT been applied to the production database.** The daily schedule is configured in `vercel.json`, but the server route returns a successful `disabled` response until the production environment variable `CURRENT_AFFAIRS_SYNC_ENABLED` is explicitly set to `true`. This prevents scheduled requests from touching a table that may not yet exist.

The production-only, encrypted `CRON_SECRET` has been configured in the Vercel project. Its value is intentionally not copied into source control or printed in logs. The endpoint checks the exact `Authorization: Bearer <CRON_SECRET>` header after the enable flag is turned on.

### Safe activation sequence

1. Confirm the exact production PostgreSQL project and branch.
2. Take a provider backup/snapshot and verify a restore path.
3. Review the complete `migrations/0004_current_affairs.sql` file. CI also runs an isolated PGLite test of the migration's SQL, uniqueness constraint, feature-flag preservation, disabled fresh-install default and re-application behavior; this does not replace the provider-backed rehearsal in step 4.
4. Apply the migration explicitly to a non-production database first. Test the article archive and sync-run tables there.
5. Only after the non-production test succeeds, apply migration 0004 to the intended production database using the separately approved migration process. The normal `npm run build` does not apply migrations. The manual runner is `MIGRATIONS_APPROVED=true npm run db:migrate`; it refuses a configured `DATABASE_URL` unless that exact acknowledgement is supplied. This acknowledgement does not replace target verification, backup/restore confirmation or explicit production authorization.
6. Enable the owner feature-control row for `current-affairs` only after the migration and non-production archive/sync checks pass.
7. In Vercel Project Settings → Environment Variables, set `CURRENT_AFFAIRS_SYNC_ENABLED=true` for **Production** only, then redeploy the production branch.
8. Confirm the next scheduled POST is accepted and check the latest row in `current_affairs_sync_runs`.

The schedule runs at 01:00 UTC (06:00 Pakistan Standard Time). It is one daily schedule on the existing Hobby project; no plan upgrade or paid infrastructure has been added.

## Optional AI summaries

AI summarisation is intentionally off by default. To enable it:
- Add `XAI_API_KEY` as an encrypted server-only Production variable in Vercel. Never use a `VITE_` prefix and never paste the key into chat or source control.
- Set `CURRENT_AFFAIRS_AI_ENABLED=true` as a server-only Production variable.
- Confirm the AI provider's pricing/quota before enabling it. One scheduled batch request is attempted per successful daily sync; the batch contains at most 12 recent headline/excerpt records. If the provider fails, source excerpts remain visible.

No AI secret is currently embedded in this repository. The Current Affairs Centre still displays publisher sources without an AI key.

## Read-only verification queries

After activation, these SELECT-only checks can verify table availability and the last sync:

```sql
select count(*) as archived_articles
from current_affairs_articles;

select sync_date, status, items_found, items_saved, ai_status, started_at, finished_at
from current_affairs_sync_runs
order by sync_date desc
limit 7;

select source_key, source_name, count(*) as articles,
       max(imported_at) as last_imported
from current_affairs_articles
group by source_key, source_name
order by source_name;
```

A source may occasionally fail or publish no new items. Partial source failures are recorded in the sync ledger; articles successfully fetched from other sources remain stored.
