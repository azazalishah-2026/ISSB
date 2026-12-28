import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Circle, LockKeyhole } from "lucide-react";
import { courseBySlug } from "@/data/academy";
import { KINDS, type Kind } from "@/data/bank";
import { useMe } from "@/components/me";
import { Card, FeatureGate, PageTitle } from "@/components/shell";
import { listCourses, listCourseProgress, setCourseLessonProgress, type CourseLessonProgress } from "@/lib/issb/api";

export const Route = createFileRoute("/courses/$slug")({ component: CourseDetailGated });

function CourseDetail() {
  const { slug } = Route.useParams();
  const { signedIn, authPending } = useMe();
  const curriculum = courseBySlug(slug);
  const [enrolled, setEnrolled] = useState(false);
  const [courseTitle, setCourseTitle] = useState("");
  const [progress, setProgress] = useState<CourseLessonProgress[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const completedKeys = useMemo(() => new Set(progress.filter((item) => item.completed).map((item) => item.lessonKey)), [progress]);

  useEffect(() => {
    if (!signedIn || !curriculum) return;
    let cancelled = false;
    setLoading(true);
    Promise.all([listCourses(), listCourseProgress({ data: { slug } })])
      .then(([courses, rows]) => {
        if (cancelled) return;
        const course = courses.find((item) => item.slug === slug);
        setEnrolled(Boolean(course?.enrolled));
        setCourseTitle(course?.title ?? curriculum.slug.replaceAll("-", " "));
        setProgress(rows);
      })
      .catch((issue) => { if (!cancelled) setError(issue instanceof Error ? issue.message : "Course data could not be loaded."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [signedIn, slug, curriculum]);

  async function toggleLesson(lessonKey: string, completed: boolean) {
    if (busy) return;
    const previous = progress;
    const updatedAt = new Date().toISOString();
    setBusy(lessonKey);
    setError("");
    setProgress((current) => {
      const next = current.filter((item) => item.lessonKey !== lessonKey);
      if (completed) next.push({ lessonKey, completed: true, completedAt: updatedAt });
      return next;
    });
    try {
      await setCourseLessonProgress({ data: { slug, lessonKey, completed } });
    } catch (issue) {
      setProgress(previous);
      setError(issue instanceof Error ? issue.message : "Progress could not be saved. Your previous progress has been restored.");
    } finally {
      setBusy("");
    }
  }

  if (authPending || loading) return <div className="skeleton h-48 rounded-2xl" />;
  if (!signedIn) return <div><PageTitle kicker="COURSE" title="Sign in to open this course" /><Link to="/login" className="btn-primary">Sign in</Link></div>;
  if (!curriculum) return <div><PageTitle kicker="COURSE" title="Course not found" /><Link to="/courses" className="text-primary">Back to courses</Link></div>;
  if (!enrolled) return <div><PageTitle kicker="COURSE ACCESS" title="This course is not assigned to your account" lede="Join from the course catalog if self-enrollment is available, or ask the academy owner to assign access." /><Link to="/courses" className="btn-secondary"><ArrowLeft className="size-4" /> Course catalog</Link></div>;

  const doneCount = curriculum.lessons.filter((lesson) => completedKeys.has(lesson.key)).length;
  const percentage = Math.round((doneCount / curriculum.lessons.length) * 100);
  return <div>
    <PageTitle kicker="COURSE" title={courseTitle || curriculum.slug.replaceAll("-", " ")} lede="Original learning notes organised into short lessons. Mark a lesson complete when you have studied and reviewed it." action={<Link to="/courses" className="btn-secondary"><ArrowLeft className="size-4" /> All courses</Link>} />
    {error ? <p role="alert" className="mb-4 rounded-xl bg-bad/10 p-3 text-sm text-bad">{error}</p> : null}
    <Card className="mb-5">
      <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-muted">Course progress</p><p className="metric-value mt-1">{percentage}%</p></div><p className="text-sm text-muted">{doneCount} / {curriculum.lessons.length} lessons completed</p></div>
      <div className="progress-track mt-4"><div className="progress-fill" style={{ width: `${percentage}%` }} /></div>
      <h2 className="mt-5 font-display text-base font-extrabold">Learning outcomes</h2>
      <ul className="mt-2 space-y-2 text-sm text-muted">{curriculum.outcomes.map((outcome) => <li key={outcome} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />{outcome}</li>)}</ul>
    </Card>
    <div className="space-y-3">
      {curriculum.lessons.map((lesson, index) => {
        const complete = completedKeys.has(lesson.key);
        return <Card key={lesson.key}>
          <div className="flex items-start gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-xs font-extrabold text-primary">{String(index + 1).padStart(2, "0")}</span><div className="min-w-0 flex-1"><h2 className="font-display text-lg font-extrabold">{lesson.title}</h2><p className="mt-1 text-sm text-muted">{lesson.summary}</p></div><span className="text-primary">{complete ? <CheckCircle2 className="size-5" /> : <Circle className="size-5" />}</span></div>
          <ul className="mt-4 space-y-2 border-l border-line pl-4 text-sm leading-relaxed text-muted">{lesson.points.map((point) => <li key={point}>{point}</li>)}</ul>
          {lesson.practiceKind && (KINDS as readonly string[]).includes(lesson.practiceKind) ? <Link to="/drill" search={{ kind: lesson.practiceKind as Kind, topic: undefined, level: "intermediate" }} className="mt-4 inline-flex min-h-10 items-center rounded-xl border border-primary/25 bg-primary/5 px-3 text-sm font-bold text-primary">Practice this topic <span className="ml-2" aria-hidden="true">→</span></Link> : null}
          <button type="button" disabled={busy !== ""} onClick={() => void toggleLesson(lesson.key, !complete)} className={`mt-4 min-h-10 rounded-xl px-3 text-sm font-bold ${complete ? "btn-secondary" : "btn-primary"}`}>{busy === lesson.key ? "Saving…" : complete ? "Mark as not complete" : "Mark lesson complete"}</button>
        </Card>;
      })}
    </div>
    <Card className="mt-5 flex items-center gap-3"><LockKeyhole className="size-5 text-muted" /><p className="text-xs leading-relaxed text-muted">Your course progress is saved to your account. It is a learning tracker, not a certificate or official selection status.</p></Card>
  </div>;
}

function CourseDetailGated() { return <FeatureGate feature="courses"><CourseDetail /></FeatureGate>; }
