create table if not exists profiles (
  user_id text primary key,
  phone text not null unique,
  username text not null unique,
  full_name text not null,
  city text not null default '',
  service text not null default 'Army',
  role text not null default 'cadet',
  recovery_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists attempts (
  id serial primary key,
  user_id text not null,
  kind text not null,
  score integer not null,
  total integer not null,
  detail text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists attempts_user_idx on attempts (user_id, created_at desc);

create table if not exists physical_logs (
  id serial primary key,
  user_id text not null,
  run_min text not null default '',
  pushups integer not null default 0,
  situps integer not null default 0,
  pullups integer not null default 0,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists physical_user_idx on physical_logs (user_id, created_at desc);

create table if not exists piq (
  user_id text primary key,
  payload text not null,
  updated_at timestamptz not null default now()
);

create table if not exists ai_usage (
  user_id text not null,
  day text not null,
  calls integer not null default 0,
  primary key (user_id, day)
);

create table if not exists reset_requests (
  id serial primary key,
  phone text not null,
  username text not null default '',
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table if not exists pin_attempts (
  phone text primary key,
  fails integer not null default 0,
  locked_until timestamptz
);
