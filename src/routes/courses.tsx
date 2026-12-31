import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, LockKeyhole } from "lucide-react";
import { useMe } from "@/components/me";
import { FeatureGate, Btn, Card, IconBadge, PageTitle } from "@/components/shell";
import { enrollCourse, listCourses, type Course } from "@/lib/issb/api";
import { getCourseEnrollmentError, loadCourseCatalog } from "@/lib/issb/course-catalog";

export const Route = createFileRoute("/courses")({ component: CoursesGated });

function Courses() {
  const { signedIn, authPending, userId } = useMe();
  const activeUserId = useRef(userId);
  activeUserId.current = userId;
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const navigate = useNavigate();
  const [items, setItems] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  const [enrollmentError, setEnrollmentError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [busySlug, setBusySlug] = useState("");

  useEffect(() => {
    if (!signedIn || !userId) {
      setItems([]); setLoadedUserId(null); setLoading(false); setBusySlug("");
      return;
    }
    let cancelled = false;
    setLoading(true);
    setLoadedUserId(null);
    setItems([]);
    setBusySlug("");
    setEnrollmentError("");
    setCatalogError("");
    void loadCourseCatalog(listCourses).then((result) => {
      if (cancelled) return;
      setItems(result.courses);
      setCatalogError(result.error);
      setLoadedUserId(userId);
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, [signedIn, userId, reloadKey]);

  async function enroll(slug: string) {
    const requestUserId = userId;
    if (!requestUserId || loadedUserId !== requestUserId || activeUserId.current !== requestUserId) return;
    setBusySlug(slug);
    setEnrollmentError("");
    try {
      await enrollCourse({ data: { slug } });
    } catch (issue) {
      if (activeUserId.current === requestUserId) { setEnrollmentError(getCourseEnrollmentError(issue)); setBusySlug(""); }
      return;
    }
    if (activeUserId.current !== requestUserId) return;
    setBusySlug("");
    try {
      await navigate({ to: "/courses/$slug", params: { slug } });
    } catch {
      if (activeUserId.current === requestUserId) {
        setEnrollmentError("Enrollment succeeded, but the course page could not open. Select Open course or retry navigation.");
        setReloadKey((value) => value + 1);
      }
    }
  }

  if (authPending || (signedIn && (!userId || loadedUserId !== userId || loading))) return <div className="skeleton h-40 rounded-2xl" />;
  if (!signedIn) return <div><PageTitle kicker="COURSES" title="Create an account to save your courses" lede="Your enrollments and lesson progress are private to your account." /><Link to="/login" className="btn-primary">Sign in / create account</Link></div>;

  return <div>
    <PageTitle kicker="ACADEMY COURSES" title="Structured learning paths" lede="Choose a course, join free and continue directly into its lessons. Every course includes original study notes and progress tracking." />
    {enrollmentError ? <div role="alert" className="mb-3 rounded-xl border border-bad/30 bg-bad/10 p-3 text-sm text-bad">{enrollmentError}</div> : null}
    {catalogError ? <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-bad/30 bg-bad/10 p-3 text-sm text-bad"><span>{catalogError}</span><Btn type="button" tone="ghost" onClick={() => setReloadKey((value) => value + 1)}>Retry catalog</Btn></div> : null}
    {loading ? <div role="status" className="skeleton h-36 rounded-2xl" /> : catalogError ? null : <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((course) => <Card key={course.slug} className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-3"><IconBadge><BookOpen className="size-5" /></IconBadge><span className="pill">{course.level}</span></div>
        <h2 className="mt-5 font-display text-xl font-extrabold">{course.title}</h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{course.description}</p>
        {course.enrolled ? <p className="mt-4 flex items-center gap-2 text-xs font-bold text-good"><CheckCircle2 className="size-4" /> Enrolled{course.assignedBy && course.assignedBy !== "self" ? " · Assigned to you" : ""}</p> : course.selfEnroll ? <button type="button" disabled={busySlug === course.slug || Boolean(busySlug)} onClick={() => void enroll(course.slug)} className="btn-primary mt-4 w-full">{busySlug === course.slug ? "Joining…" : "Join free course"} <ArrowRight className="size-4" /></button> : <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted"><LockKeyhole className="size-4" /> Owner assignment required</p>}
        {course.enrolled ? <Link to="/courses/$slug" params={{ slug: course.slug }} className="btn-secondary mt-3 w-full">Open course <ArrowRight className="size-4" /></Link> : null}
      </Card>)}
    </div>}
    {!loading && !catalogError && !items.length ? <Card className="mt-4 text-center"><p className="font-semibold">No published courses yet</p><p className="mt-1 text-sm text-muted">The course catalog will appear here when enabled.</p></Card> : null}
    <Card className="mt-6"><p className="font-semibold">Course access and billing</p><p className="mt-1 text-sm leading-relaxed text-muted">This version has no payment collection or automatic billing. Course enrollment is free or assigned manually by the academy owner.</p></Card>
  </div>;
}

function CoursesGated() { return <FeatureGate feature="courses"><Courses /></FeatureGate>; }
