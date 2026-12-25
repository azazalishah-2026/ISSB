-- ISSB Master account, courses, feature controls and feedback.
-- Additive migration: retain existing learner records; no rows are deleted.

alter table profiles alter column phone drop not null;
alter table profiles alter column recovery_hash drop not null;
alter table profiles add column if not exists email text;
alter table profiles add column if not exists status text not null default 'active';
alter table profiles add column if not exists suspended_at timestamptz;
alter table profiles add column if not exists suspension_reason text not null default '';
alter table profiles add column if not exists updated_at timestamptz not null default now();

update profiles p
set email = u.email
from "user" u
where u.id = p.user_id and (p.email is null or p.email = '');

-- Existing legacy usernames may differ only by case. Refuse to create the
-- case-insensitive unique index if any collision exists; do not silently rename
-- or merge existing learner accounts during migration.
do $$
begin
  if exists (
    select lower(username)
    from profiles
    group by lower(username)
    having count(*) > 1
  ) then
    raise exception 'Migration 0003 stopped: profiles contains usernames that differ only by letter case. Review and resolve those accounts before retrying.';
  end if;
end $$;

create unique index if not exists profiles_username_lower_uidx on profiles (lower(username));
do $$
begin
  if exists (
    select lower(email)
    from profiles
    where email is not null
    group by lower(email)
    having count(*) > 1
  ) then
    raise exception 'Migration 0003 stopped: profiles contains email addresses that differ only by letter case. Review and resolve those accounts before retrying.';
  end if;
end $$;

create unique index if not exists profiles_email_lower_uidx on profiles (lower(email)) where email is not null;
create index if not exists profiles_status_idx on profiles (status, created_at desc);

create table if not exists user_study_plans (
  user_id text primary key,
  plan_code text not null,
  started_on date not null default current_date,
  updated_at timestamptz not null default now()
);

create table if not exists courses (
  id serial primary key,
  slug text not null unique,
  title text not null,
  description text not null default '',
  level text not null default 'Foundation',
  feature_key text not null default 'courses',
  is_published boolean not null default true,
  self_enroll boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists course_enrollments (
  id serial primary key,
  course_id integer not null references courses(id) on delete cascade,
  user_id text not null,
  status text not null default 'active',
  assigned_by text not null default 'self',
  note text not null default '',
  enrolled_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (course_id, user_id)
);
create index if not exists course_enrollments_user_idx on course_enrollments (user_id, status, enrolled_at desc);

create table if not exists feature_controls (
  feature_key text primary key,
  enabled boolean not null default true,
  lock_message text not null default '',
  updated_by text not null default '',
  updated_at timestamptz not null default now()
);

insert into feature_controls (feature_key, enabled, lock_message)
values
 ('practice', true, ''), ('courses', true, ''), ('learn', true, ''),
 ('plans', true, ''), ('coach', true, ''), ('progress', true, ''),
 ('piq', true, ''), ('activity-log', true, ''), ('api-center', true, ''), ('feedback', true, '')
on conflict (feature_key) do nothing;

create table if not exists app_feedback (
  id serial primary key,
  user_id text not null,
  category text not null,
  message text not null,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists app_feedback_status_idx on app_feedback (status, created_at desc);

create table if not exists admin_audit_log (
  id serial primary key,
  actor_user_id text not null,
  action text not null,
  target_user_id text not null default '',
  details text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists admin_audit_created_idx on admin_audit_log (created_at desc);

insert into courses (slug, title, description, level, feature_key, is_published, self_enroll)
values
 ('issb-foundations', 'ISSB Foundations', 'Understand the assessment areas, candidate conduct and a realistic preparation workflow.', 'Foundation', 'courses', true, true),
 ('reasoning-lab', 'Reasoning Lab', 'Original verbal, non-verbal, pattern and problem-solving practice with explanations.', 'Core', 'practice', true, true),
 ('general-knowledge-atlas', 'General Knowledge Atlas', 'Countries, capitals, oceans, geography, Pakistan studies, organisations and everyday science.', 'Core', 'learn', true, true),
 ('psychology-reflection', 'Psychology Reflection', 'Original WAT, story, sentence completion and self-reflection activities. Authentic answers only.', 'Core', 'practice', true, true),
 ('communication-and-teamwork', 'Communication & Teamwork', 'Discussion, listening, respectful disagreement, collaboration and planning concepts.', 'Core', 'learn', true, true),
 ('interview-and-piq', 'Interview & PIQ Preparation', 'Build clear, honest answers from your real learning and experiences.', 'Advanced', 'piq', true, true),
 ('english-and-mathematics', 'English & Mathematics', 'Grammar, vocabulary, arithmetic, percentages, ratios and applied reasoning.', 'Foundation', 'practice', true, true),
 ('current-affairs-method', 'Current Affairs Method', 'Learn how to verify a story, date it, summarise it and separate facts from opinions.', 'Core', 'learn', true, true)
on conflict (slug) do nothing;

alter table physical_logs add column if not exists activity_type text not null default 'other';
alter table physical_logs add column if not exists duration_minutes integer not null default 0;

create table if not exists study_plan_checkins (
  user_id text not null,
  plan_code text not null,
  day_number integer not null check (day_number between 1 and 30),
  task_key text not null,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, plan_code, day_number, task_key)
);
create index if not exists study_plan_checkins_user_idx on study_plan_checkins (user_id, plan_code, day_number);

create table if not exists course_progress (
  user_id text not null,
  course_slug text not null,
  lesson_key text not null,
  completed boolean not null default true,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_key)
);
create index if not exists course_progress_user_idx on course_progress (user_id, course_slug);
