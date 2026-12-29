-- Current Affairs Centre: source-linked summaries and a daily sync ledger.
-- Additive only. Do not run against production until the target database has
-- been confirmed, backed up and this migration has been reviewed.

create table if not exists current_affairs_articles (
  id bigserial primary key,
  source_key text not null,
  source_name text not null,
  title text not null,
  canonical_url text not null unique,
  source_guid text not null default '',
  published_at timestamptz,
  event_date date,
  excerpt text not null default '',
  ai_summary text not null default '',
  key_points jsonb not null default '[]'::jsonb,
  category text not null default 'General',
  tags text[] not null default '{}',
  imported_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists current_affairs_feed_order_idx
  on current_affairs_articles (coalesce(published_at, imported_at) desc, id desc);
create index if not exists current_affairs_category_order_idx
  on current_affairs_articles (category, coalesce(published_at, imported_at) desc, id desc);

create table if not exists current_affairs_sync_runs (
  sync_date date primary key,
  status text not null default 'running',
  items_found integer not null default 0,
  items_saved integer not null default 0,
  ai_status text not null default 'not_configured',
  error_message text not null default '',
  started_at timestamptz not null default now(),
  finished_at timestamptz
);

insert into feature_controls (feature_key, enabled, lock_message)
values ('current-affairs', false, 'Awaiting owner activation after database review')
on conflict (feature_key) do nothing;
