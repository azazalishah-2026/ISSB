export type PlanOption = { code: "7-day" | "14-day" | "30-day"; title: string; subtitle: string; days: number; workload: string };
export type PlanTask = { key: string; label: string; minutes: number; kind: string; href: string };
export type PlanDay = { day: number; title: string; focus: string; tasks: PlanTask[] };

export const PLAN_OPTIONS: PlanOption[] = [
  { code: "7-day", title: "7-day starter", subtitle: "A manageable first week to build a routine.", days: 7, workload: "2 short tasks a day" },
  { code: "14-day", title: "14-day guided", subtitle: "Balanced coverage of reasoning, academics and awareness.", days: 14, workload: "2–3 tasks a day" },
  { code: "30-day", title: "30-day foundation", subtitle: "A longer cycle with review days and mixed practice.", days: 30, workload: "2–3 tasks a day" },
];

const ROTATION = [
  { title: "Reasoning foundations", focus: "Verbal and non-verbal thinking", tasks: [
    { label: "Complete a verbal reasoning set", minutes: 12, kind: "verbal", href: "/drill?kind=verbal" },
    { label: "Review one non-verbal explanation", minutes: 8, kind: "nonverbal", href: "/drill?kind=nonverbal" },
  ] },
  { title: "English and mathematics", focus: "Core academic skills", tasks: [
    { label: "Practise English grammar and comprehension", minutes: 12, kind: "english", href: "/drill?kind=english" },
    { label: "Solve a short mathematics set", minutes: 12, kind: "maths", href: "/drill?kind=maths" },
  ] },
  { title: "Pakistan and world knowledge", focus: "Stable facts and geography", tasks: [
    { label: "Study one Pakistan affairs topic", minutes: 10, kind: "learn", href: "/knowledge" },
    { label: "Review countries, capitals or oceans", minutes: 10, kind: "knowledge", href: "/knowledge" },
  ] },
  { title: "Communication practice", focus: "Clear writing and listening", tasks: [
    { label: "Complete one short writing prompt", minutes: 10, kind: "wat", href: "/drill?kind=wat" },
    { label: "Prepare a 3-point lecturette outline", minutes: 10, kind: "lecturette", href: "/drill?kind=lecturette" },
  ] },
  { title: "Science and organisations", focus: "Everyday science and global awareness", tasks: [
    { label: "Revise an everyday science lesson", minutes: 10, kind: "science", href: "/knowledge" },
    { label: "Learn one international organisation", minutes: 8, kind: "knowledge", href: "/knowledge" },
  ] },
  { title: "Self-reflection and interview", focus: "Authentic examples and communication", tasks: [
    { label: "Write one genuine self-reflection note", minutes: 10, kind: "piq", href: "/piq" },
    { label: "Practise one interview response", minutes: 10, kind: "interview", href: "/drill?kind=interview" },
  ] },
  { title: "Review and recovery", focus: "Review progress and take a lighter day", tasks: [
    { label: "Review mistakes from earlier practice", minutes: 10, kind: "progress", href: "/progress" },
    { label: "Choose one topic to revisit next week", minutes: 5, kind: "plan", href: "/plan" },
  ] },
];

export function buildPlanDays(code: string): PlanDay[] {
  const option = PLAN_OPTIONS.find((item) => item.code === code) ?? PLAN_OPTIONS[1]!;
  return Array.from({ length: option.days }, (_, index) => {
    const source = ROTATION[index % ROTATION.length]!;
    return {
      day: index + 1,
      title: source.title,
      focus: source.focus,
      tasks: source.tasks.map((task, taskIndex) => ({
        ...task,
        key: `day-${index + 1}-task-${taskIndex + 1}`,
      })),
    };
  });
}
