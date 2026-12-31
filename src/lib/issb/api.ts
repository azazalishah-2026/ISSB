import { createServerFn } from "@tanstack/react-start";
import { getSql, getAdminSql, dbSource, withAdminTransaction, withUserTransaction, type Sql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import { isConfiguredAdmin, isConfiguredOwner } from "@/lib/issb/admin";
import { validPassword, validUsername } from "@/lib/issb/validation";
import { isProfileUsernameConflict } from "./username-constraint";
import { logicalPlanDayNumber, storedPlanDayNumber } from "@/data/plans";

function asText(value: unknown): string {
  if (value == null) return "";
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

async function identity(userId: string) {
  const sql = await getSql();
  const rows = await sql<{ email: string; name: string; email_verified: boolean }>`
    select email, name, "emailVerified" as email_verified from "user" where id = ${userId}
  `;
  return rows[0] ?? null;
}

async function assertActive(userId: string, featureKey?: string, transactionSql?: Sql) {
  const sql = transactionSql ?? await getSql();
  const rows = await sql<{ status: string; suspension_reason: string }>`
    select status, suspension_reason from profiles where user_id = ${userId}
  `;
  if (rows[0]?.status === "suspended") {
    throw new Error("Your account is suspended. Please contact the academy owner for a review.");
  }
  if (featureKey) {
    const flags = await sql<{ enabled: boolean; lock_message: string }>`
      select enabled, lock_message from feature_controls where feature_key = ${featureKey}
    `;
    if (flags[0] && !flags[0].enabled) {
      throw new Error(flags[0].lock_message || "This section is temporarily unavailable.");
    }
  }
}

async function withLearnerSql<Result>(
  verifiedUserId: string,
  featureKey: string | undefined,
  work: (sql: Sql) => Promise<Result>,
): Promise<Result> {
  return withUserTransaction(verifiedUserId, async (sql) => {
    await assertActive(verifiedUserId, featureKey, sql);
    return work(sql);
  });
}

async function requireAdmin(userId: string) {
  const current = await identity(userId);
  if (!current || !isConfiguredAdmin(userId)) {
    throw new Error("Admin access is not configured for this account.");
  }
  return current;
}

async function requireOwner(userId: string) {
  const current = await identity(userId);
  if (!current || !isConfiguredOwner(userId)) {
    throw new Error("Owner access is available only to server-allowlisted accounts.");
  }
  return current;
}

export type Me = {
  needsProfile: boolean;
  userId: string;
  email: string | null;
  username: string | null;
  fullName: string | null;
  city: string | null;
  service: string | null;
  role: "cadet" | "admin" | "owner";
  status: "active" | "suspended";
  suspensionReason: string;
};

export const getMe = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<Me> => {
    const authUser = await identity(context.userId);
    const profile = await withLearnerSql(context.userId, undefined, async (sql) => {
      const rows = await sql<{
        username: string; full_name: string; email: string | null; city: string; service: string;
        status: string; suspension_reason: string;
      }>`
        select username, full_name, email, city, service, status, suspension_reason
        from profiles where user_id = ${context.userId}
      `;
      return rows[0] ?? null;
    });
    const role: Me["role"] = isConfiguredOwner(context.userId)
      ? "owner"
      : isConfiguredAdmin(context.userId) ? "admin" : "cadet";
    return {
      needsProfile: !profile,
      userId: context.userId,
      email: authUser?.email ?? null,
      username: profile?.username ?? null,
      fullName: profile?.full_name ?? authUser?.name ?? null,
      city: profile?.city ?? null,
      service: profile?.service ?? "Army",
      role,
      status: profile?.status === "suspended" ? "suspended" : "active",
      suspensionReason: profile?.suspension_reason ?? "",
    };
  });

export const checkUsernameAvailable = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: { username: string }) => input)
  .handler(async ({ data }) => {
    const username = validUsername(data.username || "");
    if (!username) return { valid: false as const, available: false as const, message: "Use 3–20 letters, numbers or underscores; begin with a letter." };
    const sql = await getSql();
    const rows = await sql<{ user_id: string }>`select user_id from profiles where lower(username) = lower(${username}) limit 1`;
    return { valid: true as const, available: rows.length === 0, message: rows.length ? "That username is already taken." : "Username is available." };
  });

type ProfileInput = { username: string; fullName: string; city: string; service: string };
export const saveProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: ProfileInput) => input)
  .handler(async ({ context, data }) => {
    const username = validUsername(data.username || "");
    const fullName = (data.fullName || "").trim().replace(/\s+/g, " ");
    const city = (data.city || "").trim().slice(0, 80);
    const service = ["Army", "Navy", "PAF", "Not decided"].includes(data.service) ? data.service : "Not decided";
    if (!username) throw new Error("Username must be 3–20 characters and start with a letter.");
    if (fullName.length < 3 || fullName.length > 80) throw new Error("Enter your real name (3–80 characters).");
    const current = await identity(context.userId);
    if (!current?.email) throw new Error("Your sign-in email could not be loaded. Please sign in again.");
    const role = isConfiguredOwner(context.userId) ? "owner" : isConfiguredAdmin(context.userId) ? "admin" : "cadet";
    try {
      return await withLearnerSql(context.userId, undefined, async (sql) => {
        const existing = await sql<{ user_id: string }>`select user_id from profiles where user_id = ${context.userId}`;
        const clash = await sql<{ user_id: string }>`
          select user_id from profiles where lower(username) = lower(${username}) and user_id <> ${context.userId} limit 1
        `;
        if (clash.length) throw new Error("This username is already in use. Choose another one.");
        if (!existing.length) {
          await sql`
            insert into profiles (user_id, email, username, full_name, city, service, role, status)
            values (${context.userId}, ${current.email.toLowerCase()}, ${username}, ${fullName}, ${city}, ${service}, ${role}, 'active')
          `;
        } else {
          await sql`
            update profiles
            set email = ${current.email.toLowerCase()}, username = ${username}, full_name = ${fullName},
                city = ${city}, service = ${service}, role = ${role}, updated_at = now()
            where user_id = ${context.userId}
          `;
        }
        return { ok: true as const, role };
      });
    } catch (error) {
      if (isProfileUsernameConflict(error)) {
        throw new Error("This username is already in use. Choose another one.");
      }
      throw error;
    }
  });

const KIND_OK = new Set(["verbal", "nonverbal", "gk", "english", "maths", "science", "ict", "wat", "tat", "srt", "sct", "interview", "lecturette", "gpe", "mock"]);
export const saveAttempt = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { kind: string; score: number; total: number; detail: string }) => input)
  .handler(async ({ context, data }) => {
    if (!KIND_OK.has(data.kind)) throw new Error("Unknown practice type.");
    const score = Math.max(0, Math.min(100, Math.round(Number(data.score) || 0)));
    const total = Math.max(1, Math.min(200, Math.round(Number(data.total) || 1)));
    const detail = (data.detail || "").slice(0, 2000);
    return withLearnerSql(context.userId, "practice", async (sql) => {
      await sql`insert into attempts (user_id, kind, score, total, detail) values (${context.userId}, ${data.kind}, ${score}, ${total}, ${detail})`;
      return { ok: true as const };
    });
  });

export type Attempt = { id: number; kind: string; score: number; total: number; detail: string; createdAt: string };
export const listAttempts = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<Attempt[]> => {
    return withLearnerSql(context.userId, "practice", async (sql) => {
      const rows = await sql<{ id: number; kind: string; score: number; total: number; detail: string; created_at: string }>`
        select id, kind, score, total, detail, created_at::text as created_at from attempts
        where user_id = ${context.userId} order by id desc limit 100
      `;
      return rows.map((r) => ({ id: Number(r.id), kind: r.kind, score: Number(r.score), total: Number(r.total), detail: r.detail, createdAt: asText(r.created_at) }));
    });
  });

export type ActivityLog = { id: number; activityType: string; durationMinutes: number; note: string; createdAt: string };
export const savePhysical = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { activityType: string; durationMinutes: number; note: string }) => input)
  .handler(async ({ context, data }) => {
    const activityType = ["walk", "recreation", "team-sport", "mobility", "other"].includes(data.activityType) ? data.activityType : "other";
    const durationMinutes = Math.max(0, Math.min(240, Math.round(Number(data.durationMinutes) || 0)));
    const note = (data.note || "").trim().slice(0, 240);
    return withLearnerSql(context.userId, "activity-log", async (sql) => {
      await sql`insert into physical_logs (user_id, run_min, pushups, situps, pullups, note, activity_type, duration_minutes)
        values (${context.userId}, '', 0, 0, 0, ${note}, ${activityType}, ${durationMinutes})`;
      return { ok: true as const };
    });
  });

export const listPhysical = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<ActivityLog[]> => {
    return withLearnerSql(context.userId, "activity-log", async (sql) => {
      const rows = await sql<{ id: number; activity_type: string; duration_minutes: number; note: string; created_at: string }>`
        select id, activity_type, duration_minutes, note, created_at::text as created_at from physical_logs
        where user_id = ${context.userId} order by id desc limit 40
      `;
      return rows.map((r) => ({ id: Number(r.id), activityType: r.activity_type || "other", durationMinutes: Number(r.duration_minutes) || 0, note: r.note, createdAt: asText(r.created_at) }));
    });
  });

export const savePiq = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { payload: string }) => input)
  .handler(async ({ context, data }) => {
    const payload = (data.payload || "").slice(0, 12000);
    if (payload.length < 2) throw new Error("Nothing to save yet.");
    return withLearnerSql(context.userId, "piq", async (sql) => {
      await sql`insert into piq (user_id, payload, updated_at) values (${context.userId}, ${payload}, now())
        on conflict (user_id) do update set payload = ${payload}, updated_at = now()`;
      return { ok: true as const };
    });
  });

export const getPiq = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return withLearnerSql(context.userId, "piq", async (sql) => {
      const rows = await sql<{ payload: string }>`select payload from piq where user_id = ${context.userId}`;
      return { payload: rows[0]?.payload ?? "" };
    });
  });

export type StudyPlan = { code: string; title: string; startDate: string; days: number };
export const getStudyPlan = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<StudyPlan | null> => {
    return withLearnerSql(context.userId, "plans", async (sql) => {
      const rows = await sql<{ plan_code: string; started_on: string }>`select plan_code, started_on::text as started_on from user_study_plans where user_id = ${context.userId}`;
      const row = rows[0];
      if (!row) return null;
      const days: Record<string, number> = { "7-day": 7, "14-day": 14, "30-day": 30, "45-day": 45 };
      const names: Record<string, string> = { "7-day": "7-day reset", "14-day": "14-day guided plan", "30-day": "30-day mastery plan", "45-day": "45-day mastery pathway" };
      return { code: row.plan_code, title: names[row.plan_code] ?? "Custom study plan", startDate: row.started_on, days: days[row.plan_code] ?? 14 };
    });
  });

export const saveStudyPlan = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { code: string }) => input)
  .handler(async ({ context, data }) => {
    if (!["7-day", "14-day", "30-day", "45-day"].includes(data.code)) throw new Error("Choose a valid plan.");
    return withLearnerSql(context.userId, "plans", async (sql) => {
      await sql`insert into user_study_plans (user_id, plan_code, started_on, updated_at)
        values (${context.userId}, ${data.code}, current_date, now())
        on conflict (user_id) do update set plan_code = ${data.code}, started_on = current_date, updated_at = now()`;
      return { ok: true as const };
    });
  });

export type PlanCheckin = { dayNumber: number; taskKey: string; completed: boolean };

export const listPlanCheckins = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<PlanCheckin[]> => {
    return withLearnerSql(context.userId, "plans", async (sql) => {
      const plan = await sql<{ plan_code: string }>`select plan_code from user_study_plans where user_id = ${context.userId}`;
      if (!plan[0]) return [];
      const rows = await sql<{ day_number: number; task_key: string; completed: boolean }>`
        select day_number, task_key, completed from study_plan_checkins
        where user_id = ${context.userId} and plan_code = ${plan[0].plan_code}
        order by day_number, task_key
      `;
      return rows.map((r) => ({ dayNumber: logicalPlanDayNumber(r.task_key, Number(r.day_number)), taskKey: r.task_key, completed: r.completed }));
    });
  });

export const setPlanCheckin = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { dayNumber: number; taskKey: string; completed: boolean }) => input)
  .handler(async ({ context, data }) => {
    const dayNumber = Math.max(1, Math.min(45, Math.round(Number(data.dayNumber) || 1)));
    const taskKey = (data.taskKey || "").trim().slice(0, 60);
    if (!/^[a-z0-9-]{2,60}$/.test(taskKey)) throw new Error("Invalid task identifier.");
    return withLearnerSql(context.userId, "plans", async (sql) => {
      const plan = await sql<{ plan_code: string; plan_days: number }>`
        select plan_code, case plan_code when '7-day' then 7 when '14-day' then 14 when '30-day' then 30 when '45-day' then 45 else 30 end as plan_days
        from user_study_plans where user_id = ${context.userId}
      `;
      const taskDay = logicalPlanDayNumber(taskKey, dayNumber);
      if (!plan[0] || dayNumber > Number(plan[0].plan_days) || taskDay !== dayNumber) throw new Error("Choose a day inside your active study plan.");
      // Keep the legacy 1–30 storage constraint; encode logical days 31–45 in versioned task keys.
      const storageDayNumber = storedPlanDayNumber(dayNumber);
      await sql`insert into study_plan_checkins (user_id, plan_code, day_number, task_key, completed, updated_at)
        values (${context.userId}, ${plan[0].plan_code}, ${storageDayNumber}, ${taskKey}, ${Boolean(data.completed)}, now())
        on conflict (user_id, plan_code, day_number, task_key) do update set completed = ${Boolean(data.completed)}, updated_at = now()`;
      return { ok: true as const };
    });
  });

export type Course = { id: number; slug: string; title: string; description: string; level: string; selfEnroll: boolean; enrolled: boolean; assignedBy: string | null };
export const listCourses = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<Course[]> => {
    return withLearnerSql(context.userId, "courses", async (sql) => {
      const rows = await sql<{ id: number; slug: string; title: string; description: string; level: string; self_enroll: boolean; enrollment_status: string | null; assigned_by: string | null }>`
        select c.id, c.slug, c.title, c.description, c.level, c.self_enroll,
               e.status as enrollment_status, e.assigned_by
        from courses c left join course_enrollments e on e.course_id = c.id and e.user_id = ${context.userId}
        where c.is_published = true and (c.self_enroll = true or e.status = 'active') order by c.id
      `;
      return rows.map((r) => ({ id: Number(r.id), slug: r.slug, title: r.title, description: r.description, level: r.level, selfEnroll: r.self_enroll, enrolled: r.enrollment_status === "active", assignedBy: r.assigned_by }));
    });
  });

export const enrollCourse = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { slug: string }) => input)
  .handler(async ({ context, data }) => {
    return withLearnerSql(context.userId, "courses", async (sql) => {
      const rows = await sql<{ id: number; self_enroll: boolean }>`select id, self_enroll from courses where slug = ${data.slug} and is_published = true`;
      const course = rows[0];
      if (!course || !course.self_enroll) throw new Error("This course requires an owner assignment.");
      await sql`insert into course_enrollments (course_id, user_id, status, assigned_by)
        values (${course.id}, ${context.userId}, 'active', 'self')
        on conflict (course_id, user_id) do update set status = 'active', updated_at = now()`;
      return { ok: true as const };
    });
  });

export type CourseLessonProgress = { lessonKey: string; completed: boolean; completedAt: string };

export const listCourseProgress = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: { slug: string }) => input)
  .handler(async ({ context, data }): Promise<CourseLessonProgress[]> => {
    const slug = (data.slug || "").trim().toLowerCase();
    return withLearnerSql(context.userId, "courses", async (sql) => {
      const access = await sql<{ id: number }>`
        select c.id from courses c join course_enrollments e on e.course_id = c.id
        where c.slug = ${slug} and c.is_published = true and e.user_id = ${context.userId} and e.status = 'active'
        limit 1
      `;
      if (!access.length) throw new Error("You are not enrolled in this course.");
      const rows = await sql<{ lesson_key: string; completed: boolean; completed_at: string }>`
        select lesson_key, completed, completed_at::text as completed_at from course_progress
        where user_id = ${context.userId} and course_slug = ${slug} order by lesson_key
      `;
      return rows.map((r) => ({ lessonKey: r.lesson_key, completed: r.completed, completedAt: asText(r.completed_at) }));
    });
  });

export const setCourseLessonProgress = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { slug: string; lessonKey: string; completed: boolean }) => input)
  .handler(async ({ context, data }) => {
    const slug = (data.slug || "").trim().toLowerCase();
    const lessonKey = (data.lessonKey || "").trim().toLowerCase();
    if (!/^[a-z0-9-]{3,60}$/.test(slug) || !/^[a-z0-9-]{3,60}$/.test(lessonKey)) throw new Error("Invalid lesson reference.");
    return withLearnerSql(context.userId, "courses", async (sql) => {
      const access = await sql<{ id: number }>`
        select c.id from courses c join course_enrollments e on e.course_id = c.id
        where c.slug = ${slug} and c.is_published = true and e.user_id = ${context.userId} and e.status = 'active'
        limit 1
      `;
      if (!access.length) throw new Error("You are not enrolled in this course.");
      await sql`insert into course_progress (user_id, course_slug, lesson_key, completed, completed_at)
        values (${context.userId}, ${slug}, ${lessonKey}, ${Boolean(data.completed)}, now())
        on conflict (user_id, course_slug, lesson_key) do update set completed = ${Boolean(data.completed)}, completed_at = now()`;
      return { ok: true as const };
    });
  });

export const submitFeedback = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { category: string; message: string }) => input)
  .handler(async ({ context, data }) => {
    const category = ["idea", "content", "correction", "bug", "accessibility", "other"].includes(data.category) ? data.category : "other";
    const message = (data.message || "").trim().slice(0, 1200);
    if (message.length < 10) throw new Error("Please write at least 10 characters.");
    return withLearnerSql(context.userId, "feedback", async (sql) => {
      await sql`insert into app_feedback (user_id, category, message) values (${context.userId}, ${category}, ${message})`;
      return { ok: true as const };
    });
  });

export const listMyFeedback = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return withLearnerSql(context.userId, "feedback", (sql) => sql<{ id: number; category: string; message: string; status: string; created_at: string }>`
      select id, category, message, status, created_at::text as created_at from app_feedback where user_id = ${context.userId} order by id desc limit 30
    `);
  });

export const getFeatureControls = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return withLearnerSql(context.userId, undefined, async (sql) => {
      const rows = await sql<{ feature_key: string; enabled: boolean; lock_message: string }>`select feature_key, enabled, lock_message from feature_controls`;
      return Object.fromEntries(rows.map((r) => [r.feature_key, { enabled: r.enabled, message: r.lock_message }]));
    });
  });

export type AdminUser = { userId: string; email: string; username: string; fullName: string; city: string; service: string; role: string; status: string; createdAt: string; tests: number; avgScore: number };
export const adminOverview = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getAdminSql();
    const users = await sql<{ user_id: string; email: string; username: string; full_name: string; city: string; service: string; role: string; status: string; created_at: string; tests: number; avg_score: string | number | null }>`
      select p.user_id, p.email, p.username, p.full_name, p.city, p.service, p.role, p.status, p.created_at::text as created_at,
        (select count(*) from attempts a where a.user_id = p.user_id) as tests,
        (select avg(score) from attempts a where a.user_id = p.user_id) as avg_score
      from profiles p order by p.created_at desc limit 200
    `;
    const courses = await sql<{ id: number; slug: string; title: string; description: string; level: string; is_published: boolean; self_enroll: boolean; enrollments: number }>`
      select c.id, c.slug, c.title, c.description, c.level, c.is_published, c.self_enroll,
      (select count(*) from course_enrollments e where e.course_id = c.id and e.status = 'active') as enrollments
      from courses c order by c.id
    `;
    const feedback = await sql<{ id: number; category: string; message: string; status: string; created_at: string; username: string }>`
      select f.id, f.category, f.message, f.status, f.created_at::text as created_at, p.username
      from app_feedback f left join profiles p on p.user_id = f.user_id order by f.id desc limit 60
    `;
    const flags = await sql<{ feature_key: string; enabled: boolean; lock_message: string }>`select feature_key, enabled, lock_message from feature_controls order by feature_key`;
    return {
      users: users.map((u) => ({ userId: u.user_id, email: u.email, username: u.username, fullName: u.full_name, city: u.city, service: u.service, role: u.role, status: u.status, createdAt: asText(u.created_at), tests: Number(u.tests) || 0, avgScore: u.avg_score == null ? 0 : Math.round(Number(u.avg_score)) })),
      courses: courses.map((c) => ({ id: Number(c.id), slug: c.slug, title: c.title, description: c.description, level: c.level, published: c.is_published, selfEnroll: c.self_enroll, enrollments: Number(c.enrollments) || 0 })),
      feedback: feedback.map((f) => ({ id: Number(f.id), category: f.category, message: f.message, status: f.status, createdAt: asText(f.created_at), username: f.username ?? "candidate" })),
      flags: flags.map((f) => ({ key: f.feature_key, enabled: f.enabled, message: f.lock_message })),
    };
  });

export const adminSetUserStatus = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { username: string; suspended: boolean; reason: string }) => input)
  .handler(async ({ context, data }) => {
    await requireOwner(context.userId);
    const username = validUsername(data.username || "");
    if (!username) throw new Error("Enter a valid username.");
    return withAdminTransaction(async (sql) => {
      const targetRows = await sql<{ user_id: string; email: string }>`
        select p.user_id, u.email from profiles p join "user" u on u.id = p.user_id where lower(p.username) = lower(${username}) limit 1 for update of p
      `;
      const target = targetRows[0];
      if (!target) throw new Error("User not found.");
      if (target.user_id === context.userId || isConfiguredOwner(target.user_id)) throw new Error("The owner account cannot be suspended from this console.");
      const reason = (data.reason || "").trim().slice(0, 240);
      await sql`update profiles set status = ${data.suspended ? "suspended" : "active"}, suspended_at = ${data.suspended ? new Date().toISOString() : null}, suspension_reason = ${reason}, updated_at = now() where user_id = ${target.user_id}`;
      await sql`insert into admin_audit_log (actor_user_id, action, target_user_id, details) values (${context.userId}, ${data.suspended ? "suspend-user" : "restore-user"}, ${target.user_id}, ${reason})`;
      return { ok: true as const };
    });
  });

export const adminSetFeature = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { key: string; enabled: boolean; message: string }) => input)
  .handler(async ({ context, data }) => {
    await requireOwner(context.userId);
    const key = (data.key || "").trim().toLowerCase().slice(0, 60);
    const allowedKeys = new Set(["practice", "courses", "learn", "plans", "coach", "progress", "piq", "activity-log", "api-center", "feedback"]);
    if (!allowedKeys.has(key)) throw new Error("Choose a supported section.");
    const message = (data.message || "").trim().slice(0, 200);
    return withAdminTransaction(async (sql) => {
      await sql`insert into feature_controls (feature_key, enabled, lock_message, updated_by, updated_at)
        values (${key}, ${data.enabled}, ${message}, ${context.userId}, now())
        on conflict (feature_key) do update set enabled = ${data.enabled}, lock_message = ${message}, updated_by = ${context.userId}, updated_at = now()`;
      await sql`insert into admin_audit_log (actor_user_id, action, details) values (${context.userId}, 'feature-control', ${key + ":" + String(data.enabled)})`;
      return { ok: true as const };
    });
  });

export const adminAssignCourse = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { username: string; slug: string; note: string }) => input)
  .handler(async ({ context, data }) => {
    await requireOwner(context.userId);
    const username = validUsername(data.username || "");
    if (!username) throw new Error("Enter a valid username.");
    return withAdminTransaction(async (sql) => {
      const users = await sql<{ user_id: string; status: string }>`select user_id, status from profiles where lower(username) = lower(${username}) limit 1 for update`;
      const courses = await sql<{ id: number }>`select id from courses where slug = ${data.slug} and is_published = true limit 1`;
      if (!users[0] || !courses[0]) throw new Error("User or published course was not found.");
      if (users[0].status === "suspended") throw new Error("Restore the learner account before assigning a course.");
      const note = (data.note || "").trim().slice(0, 200);
      await sql`insert into course_enrollments (course_id, user_id, status, assigned_by, note)
        values (${courses[0].id}, ${users[0].user_id}, 'active', ${context.userId}, ${note})
        on conflict (course_id, user_id) do update set status = 'active', assigned_by = ${context.userId}, note = ${note}, updated_at = now()`;
      await sql`insert into admin_audit_log (actor_user_id, action, target_user_id, details) values (${context.userId}, 'assign-course', ${users[0].user_id}, ${data.slug})`;
      return { ok: true as const };
    });
  });

export const adminSetEnrollmentStatus = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { username: string; slug: string; active: boolean }) => input)
  .handler(async ({ context, data }) => {
    await requireOwner(context.userId);
    const username = validUsername(data.username || "");
    const slug = (data.slug || "").trim().toLowerCase();
    return withAdminTransaction(async (sql) => {
      const users = await sql<{ user_id: string; email: string; status: string }>`
        select p.user_id, u.email, p.status from profiles p join "user" u on u.id = p.user_id
        where lower(p.username) = lower(${username}) limit 1 for update of p
      `;
      const courses = await sql<{ id: number }>`select id from courses where slug = ${slug} limit 1`;
      if (!users[0] || !courses[0]) throw new Error("User or course not found.");
      if (isConfiguredOwner(users[0].user_id)) throw new Error("Owner course access cannot be changed from this console.");
      const status = data.active ? "active" : "revoked";
      if (data.active && users[0].status === "suspended") {
        throw new Error("Restore the learner account before restoring course access.");
      }
      const updated = await sql<{ id: number }>`update course_enrollments set status = ${status}, updated_at = now()
        where user_id = ${users[0].user_id} and course_id = ${courses[0].id} returning id`;
      if (!updated.length) throw new Error("Enrollment not found.");
      await sql`insert into admin_audit_log (actor_user_id, action, target_user_id, details)
        values (${context.userId}, ${data.active ? "restore-course" : "revoke-course"}, ${users[0].user_id}, ${slug})`;
      return { ok: true as const };
    });
  });

export const adminRecentAudit = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getAdminSql();
    return sql<{ id: number; action: string; target_user_id: string; details: string; created_at: string }>`
      select id, action, target_user_id, details, created_at::text as created_at
      from admin_audit_log order by id desc limit 50
    `;
  });

export const adminSetCourse = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { slug: string; title: string; description: string; level: string; published: boolean; selfEnroll: boolean }) => input)
  .handler(async ({ context, data }) => {
    await requireOwner(context.userId);
    const slug = (data.slug || "").trim().toLowerCase();
    const title = (data.title || "").trim().slice(0, 90);
    const description = (data.description || "").trim().slice(0, 360);
    const supportedCourses = new Set([
      "issb-foundations", "reasoning-lab", "general-knowledge-atlas", "psychology-reflection",
      "communication-and-teamwork", "interview-and-piq", "english-and-mathematics", "current-affairs-method",
    ]);
    if (!supportedCourses.has(slug) || title.length < 4) {
      throw new Error("Choose one of the prepared academy courses and enter a valid title.");
    }
    const level = (data.level || "Foundation").trim().slice(0, 40);
    return withAdminTransaction(async (sql) => {
      await sql`insert into courses (slug, title, description, level, is_published, self_enroll, updated_at)
        values (${slug}, ${title}, ${description}, ${level}, ${data.published}, ${data.selfEnroll}, now())
        on conflict (slug) do update set title = ${title}, description = ${description}, level = ${level}, is_published = ${data.published}, self_enroll = ${data.selfEnroll}, updated_at = now()`;
      await sql`insert into admin_audit_log (actor_user_id, action, details) values (${context.userId}, 'save-course', ${slug})`;
      return { ok: true as const };
    });
  });

export const adminUpdateFeedback = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; status: string }) => input)
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const status = ["open", "reviewing", "done"].includes(data.status) ? data.status : "open";
    return withAdminTransaction(async (sql) => {
      const id = Math.max(0, Math.round(data.id));
      const updated = await sql<{ id: number }>`update app_feedback set status = ${status}, updated_at = now() where id = ${id} returning id`;
      if (!updated.length) throw new Error("Feedback item not found.");
      await sql`insert into admin_audit_log (actor_user_id, action, details) values (${context.userId}, 'review-feedback', ${String(id) + ":" + status})`;
      return { ok: true as const };
    });
  });

export const adminApiStatus = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireOwner(context.userId);
    return {
      xaiConfigured: Boolean(process.env.XAI_API_KEY?.trim()),
      database: dbSource === "postgres" ? "PostgreSQL configured" : "Local preview database",
      authEnabled: true,
      secretsVisible: false,
    };
  });

export const reviewWithCoach = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { kind: string; text: string }) => input)
  .handler(async ({ context, data }) => {
    const text = (data.text || "").trim().slice(0, 3000);
    const kind = ["wat", "tat", "srt", "sct", "interview", "lecturette"].includes(data.kind) ? data.kind : "general";
    if (text.length < 12) return { ok: false as const, error: "Write a little more so the coach can review it." };
    const apiKey = process.env.XAI_API_KEY?.trim();
    if (!apiKey) return { ok: false as const, error: "AI Coach is not configured in this deployment yet." };
    const reserved = await withLearnerSql(context.userId, "coach", async (sql) => {
      const today = new Date().toISOString().slice(0, 10);
      return sql<{ calls: number }>`
        insert into ai_usage (user_id, day, calls) values (${context.userId}, ${today}, 1)
        on conflict (user_id, day) do update set calls = ai_usage.calls + 1
        where ai_usage.calls < 3
        returning calls
      `;
    });
    if (!reserved.length) return { ok: false as const, error: "Daily review limit reached. Try again tomorrow." };
    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "grok-4.5",
        messages: [
          { role: "system", content: "You are an educational writing coach. Give concise, kind, specific feedback on clarity, relevance, structure and authenticity. Do not score or diagnose personality, do not predict selection, and do not suggest memorised answers. Use clear English with occasional Roman Urdu explanations. Avoid violent or physically dangerous examples." },
          { role: "user", content: `Review this ${kind} practice response. Give 2 strengths, 2 improvements and one original example of a clearer approach.\n\n${text}` },
        ],
        max_tokens: 700,
        temperature: 0.35,
      }),
    });
    if (!response.ok) return { ok: false as const, error: `AI provider returned ${response.status}. No key was exposed.` };
    const body = await response.json() as { choices?: { message?: { content?: string } }[] };
    return { ok: true as const, text: body.choices?.[0]?.message?.content ?? "No review was returned." };
  });
