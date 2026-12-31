import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Circle, LockKeyhole } from "lucide-react";
import { courseBySlug } from "@/data/academy";
import { KINDS, type Kind } from "@/data/bank";
import { useMe } from "@/components/me";
import { Card, FeatureGate, PageTitle } from "@/components/shell";
import { listCourses, listCourseProgress, setCourseLessonProgress, type CourseLessonProgress } from "@/lib/issb/api";

export const Route = createFileRoute("/courses/$slug")({ component: CourseDetailGated });

type VisualKind = NonNullable<ReturnType<typeof getVisualKind>>;

function getVisualKind(value: string | undefined) {
  return value === "shape-sequence" || value === "matrix" || value === "rotation" || value === "mirror" || value === "folding" || value === "classification" || value === "cube" ? value : undefined;
}

function NonverbalLessonVisual({ kind }: { kind: VisualKind }) {
  const ink = "#315d55";
  const accent = "#c18b35";
  const panel = "#f4f7f5";
  return <div className="mt-4 rounded-xl border border-line bg-surface-2 p-3">
    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Visual walkthrough</p>
    <svg viewBox="0 0 600 170" role="img" aria-label={kind === "shape-sequence" ? "A sequence of shapes growing from three to six sides" : kind === "matrix" ? "A three by three visual matrix with a missing final cell" : kind === "rotation" ? "An arrow turning clockwise by quarter turns" : kind === "mirror" ? "A figure and its reflection across a vertical mirror line" : kind === "folding" ? "A sheet folded into four layers before a hole is punched" : kind === "cube" ? "A cube divided into smaller cubes" : "A visual classification example comparing shapes"} className="block w-full">
      {kind === "shape-sequence" ? <>
        {[35,175,315,455].map((x,i)=><rect key={x} x={x} y="22" width="110" height="112" rx="10" fill={panel} stroke="#a8b8b1" strokeWidth="2"/>) }
        <polygon points="90,43 58,105 122,105" fill={ink}/><rect x="202" y="51" width="56" height="56" fill={ink}/><polygon points="370,42 402,64 390,104 340,104 328,64" fill={ink}/><text x="510" y="96" fill={accent} fontSize="48" fontWeight="700" textAnchor="middle">?</text>
      </> : null}
      {kind === "matrix" ? <>
        {[0,1,2].map(r=>[0,1,2].map(col=><rect key={r+"-"+col} x={125+col*118} y={8+r*52} width="108" height="46" rx="6" fill={panel} stroke="#a8b8b1" strokeWidth="2"/>))}
        {[0,1,2].map(col=><circle key={"r1"+col} cx={179+col*118} cy="31" r={6+col*5} fill={ink}/>)}
        {[0,1,2].map(col=><rect key={"r2"+col} x={165+col*118} y="65" width={28+col*10} height={18+col*6} fill={ink}/>)}
        {[0,1].map(col=><polygon key={"r3"+col} points={col===0?"179,119 159,148 199,148":"297,112 319,133 297,154 275,133"} fill={ink}/>)}
        <text x="415" y="146" textAnchor="middle" fontSize="30" fontWeight="700" fill={accent}>?</text>
      </> : null}
      {kind === "rotation" ? <>
        {[70,220,370,520].map(x=><rect key={x} x={x-48} y="22" width="96" height="112" rx="10" fill={panel} stroke="#a8b8b1" strokeWidth="2"/>)}
        <path d="M70 48 V108 M220 78 H250 M370 108 V48 M520 78 H490" stroke={ink} strokeWidth="12" strokeLinecap="round"/>
        <path d="M58 64 L70 42 L82 64 M238 66 L260 78 L238 90 M358 92 L370 114 L382 92 M502 66 L480 78 L502 90" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="70" y="157" textAnchor="middle" fontSize="13" fill="currentColor">Up</text><text x="220" y="157" textAnchor="middle" fontSize="13" fill="currentColor">Right</text><text x="370" y="157" textAnchor="middle" fontSize="13" fill="currentColor">Down</text><text x="520" y="157" textAnchor="middle" fontSize="13" fill="currentColor">Left</text>
      </> : null}
      {kind === "mirror" ? <>
        <rect x="30" y="20" width="220" height="125" rx="10" fill={panel} stroke="#a8b8b1" strokeWidth="2"/><rect x="350" y="20" width="220" height="125" rx="10" fill={panel} stroke="#a8b8b1" strokeWidth="2"/><path d="M300 8 V160" stroke={accent} strokeWidth="4" strokeDasharray="8 7"/>
        <path d="M150 45 L95 112 L205 112 Z" fill={ink}/><path d="M450 45 L395 112 L505 112 Z" fill="none" stroke={ink} strokeWidth="5" strokeDasharray="7 5"/><text x="140" y="137" fontSize="12" textAnchor="middle" fill="currentColor">Original</text><text x="460" y="137" fontSize="12" textAnchor="middle" fill="currentColor">Mirror image</text>
      </> : null}
      {kind === "folding" ? <>
        <rect x="55" y="28" width="190" height="112" rx="5" fill={panel} stroke={ink} strokeWidth="3"/><path d="M150 28 V140" stroke={accent} strokeWidth="3" strokeDasharray="7 5"/><path d="M350 28 H545 V140 H350 Z" fill={panel} stroke={ink} strokeWidth="3"/><path d="M447 28 V140 M350 84 H545" stroke={accent} strokeWidth="2" strokeDasharray="6 5"/><circle cx="395" cy="56" r="7" fill={accent}/><circle cx="500" cy="56" r="7" fill={accent}/><circle cx="395" cy="112" r="7" fill={accent}/><circle cx="500" cy="112" r="7" fill={accent}/><text x="150" y="158" fontSize="12" textAnchor="middle" fill="currentColor">Fold once</text><text x="447" y="158" fontSize="12" textAnchor="middle" fill="currentColor">Unfolded result</text>
      </> : null}
      {kind === "classification" ? <>
        {[80,220,360,500].map((x,i)=><rect key={x} x={x-48} y="24" width="96" height="112" rx="9" fill={panel} stroke="#a8b8b1" strokeWidth="2"/>)}
        <circle cx="80" cy="80" r="27" fill={ink}/><ellipse cx="220" cy="80" rx="34" ry="24" fill={ink}/><circle cx="360" cy="80" r="27" fill="none" stroke={ink} strokeWidth="7"/><polygon points="500,49 530,106 470,106" fill={accent}/>
      </> : null}
      {kind === "cube" ? <>
        <path d="M190 48 L300 12 L410 48 L300 86 Z M190 48 V128 L300 166 V86 M410 48 V128 L300 166" fill="none" stroke={ink} strokeWidth="4"/><path d="M245 30 V106 M355 30 V106 M190 88 L300 126 L410 88 M245 67 L355 104" fill="none" stroke={accent} strokeWidth="2"/>
      </> : null}
    </svg>
    <p className="mt-2 text-xs leading-relaxed text-muted">Study the change, describe the rule in your own words, then open the linked practice set to test your understanding.</p>
  </div>;
}

function CourseDetail() {
  const { slug } = Route.useParams();
  const { signedIn, authPending, userId } = useMe();
  const activeUserId = useRef(userId);
  activeUserId.current = userId;
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const curriculum = courseBySlug(slug);
  const [enrolled, setEnrolled] = useState(false);
  const [courseTitle, setCourseTitle] = useState("");
  const [progress, setProgress] = useState<CourseLessonProgress[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const completedKeys = useMemo(() => new Set(progress.filter((item) => item.completed).map((item) => item.lessonKey)), [progress]);

  useEffect(() => {
    if (!signedIn || !userId) {
      setLoading(false); setLoadedUserId(null); setEnrolled(false); setCourseTitle(""); setProgress([]); setBusy("");
      return;
    }
    if (!curriculum) {
      setLoading(false); setLoadedUserId(userId); setEnrolled(false); setCourseTitle(""); setProgress([]); setBusy("");
      return;
    }
    let cancelled = false;
    setLoading(true); setLoadedUserId(null); setEnrolled(false); setCourseTitle(""); setProgress([]); setError(""); setBusy("");
    Promise.all([listCourses(), listCourseProgress({ data: { slug } })])
      .then(([courses, rows]) => {
        if (cancelled) return;
        const course = courses.find((item) => item.slug === slug);
        setEnrolled(Boolean(course?.enrolled));
        setCourseTitle(course?.title ?? curriculum.slug.replaceAll("-", " "));
        setProgress(rows);
        setLoadedUserId(userId);
      })
      .catch((issue) => { if (!cancelled) { setError(issue instanceof Error ? issue.message : "Course data could not be loaded."); setLoadedUserId(userId); } })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [signedIn, userId, slug, curriculum]);

  async function toggleLesson(lessonKey: string, completed: boolean) {
    const requestUserId = userId;
    if (!requestUserId || loadedUserId !== requestUserId || activeUserId.current !== requestUserId || busy) return;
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
      if (activeUserId.current === requestUserId) {
        setProgress(previous);
        setError(issue instanceof Error ? issue.message : "Progress could not be saved. Your previous progress has been restored.");
      }
    } finally {
      if (activeUserId.current === requestUserId) setBusy("");
    }
  }

  if (authPending || (signedIn && (!userId || loadedUserId !== userId || loading))) return <div className="skeleton h-48 rounded-2xl" />;
  if (!signedIn) return <div><PageTitle kicker="COURSE" title="Sign in to open this course" /><Link to="/login" className="btn-primary">Sign in</Link></div>;
  if (!curriculum) return <div><PageTitle kicker="COURSE" title="Course not found" /><Link to="/courses" className="text-primary">Back to courses</Link></div>;
  if (error && !enrolled) return <div><PageTitle kicker="COURSE" title="Course data could not be loaded" lede={error} /><Link to="/courses" className="btn-secondary"><ArrowLeft className="size-4" /> Course catalog</Link></div>;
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
          {lesson.visual ? <NonverbalLessonVisual kind={lesson.visual} /> : null}
          {lesson.practiceKind && (KINDS as readonly string[]).includes(lesson.practiceKind) ? <Link to="/drill" search={{ kind: lesson.practiceKind as Kind, topic: undefined, level: "intermediate" }} className="mt-4 inline-flex min-h-10 items-center rounded-xl border border-primary/25 bg-primary/5 px-3 text-sm font-bold text-primary">Practice this topic <span className="ml-2" aria-hidden="true">→</span></Link> : null}
          <button type="button" disabled={loadedUserId !== userId || busy !== ""} onClick={() => void toggleLesson(lesson.key, !complete)} className={`mt-4 min-h-10 rounded-xl px-3 text-sm font-bold ${complete ? "btn-secondary" : "btn-primary"}`}>{busy === lesson.key ? "Saving…" : complete ? "Mark as not complete" : "Mark lesson complete"}</button>
        </Card>;
      })}
    </div>
    <Card className="mt-5 flex items-center gap-3"><LockKeyhole className="size-5 text-muted" /><p className="text-xs leading-relaxed text-muted">Your course progress is saved to your account. It is a learning tracker, not a certificate or official selection status.</p></Card>
  </div>;
}

function CourseDetailGated() { return <FeatureGate feature="courses"><CourseDetail /></FeatureGate>; }
