export type PlanOption = { code: "7-day" | "14-day" | "30-day"; title: string; subtitle: string; days: number; workload: string };
export type PlanTask = { key: string; label: string; minutes: number; kind: string; href: string };
export type PlanDay = { day: number; title: string; focus: string; tasks: PlanTask[] };

export const PLAN_OPTIONS: PlanOption[] = [
  { code: "7-day", title: "7-day starter", subtitle: "A manageable first week to build a routine.", days: 7, workload: "2 short tasks a day" },
  { code: "14-day", title: "14-day guided", subtitle: "Build foundations, then apply and review them.", days: 14, workload: "2–3 tasks a day" },
  { code: "30-day", title: "30-day foundation", subtitle: "A progressive month: diagnose, learn, apply, consolidate and assess.", days: 30, workload: "2–3 tasks a day" },
];

type DayTemplate = Omit<PlanDay, "day" | "tasks"> & { tasks: Omit<PlanTask, "key">[] };
const task = (label: string, minutes: number, kind: string, href: string): Omit<PlanTask, "key"> =>
  ({ label, minutes, kind, href });

const DAYS: DayTemplate[] = [
  { title: "Baseline and reasoning", focus: "Find your starting point and practise clear patterns.", tasks: [task("Attempt a short verbal reasoning diagnostic", 15, "verbal", "/drill?kind=verbal"), task("Record two reasoning strengths and one gap", 8, "reflection", "/progress")] },
  { title: "Visual pattern foundations", focus: "Observe shape, sequence and spatial relationships.", tasks: [task("Practise a non-verbal reasoning set", 15, "nonverbal", "/drill?kind=nonverbal"), task("Explain the rule behind missed questions", 8, "review", "/progress")] },
  { title: "English baseline", focus: "Check grammar, vocabulary and comprehension.", tasks: [task("Complete an English practice set", 15, "english", "/drill?kind=english"), task("Create a vocabulary list from mistakes", 8, "vocabulary", "/knowledge")] },
  { title: "Numerical foundations", focus: "Work carefully with arithmetic and estimation.", tasks: [task("Solve a short mathematics set", 15, "maths", "/drill?kind=maths"), task("Review calculation errors", 8, "review", "/progress")] },
  { title: "Pakistan knowledge baseline", focus: "Map what you know and identify gaps.", tasks: [task("Study one Pakistan affairs topic", 12, "knowledge", "/knowledge"), task("Answer a short general-knowledge set", 10, "gk", "/drill?kind=gk")] },
  { title: "Communication baseline", focus: "Practise authentic, clear expression.", tasks: [task("Complete a short WAT practice", 10, "wat", "/drill?kind=wat"), task("Outline a one-minute lecturette", 8, "lecturette", "/drill?kind=lecturette")] },
  { title: "Week-one review", focus: "Review evidence, not just completion.", tasks: [task("Review your weakest three areas", 12, "review", "/progress"), task("Write a realistic next-week target", 5, "reflection", "/piq")] },
  { title: "Verbal accuracy", focus: "Improve inference, analogy and word relationships.", tasks: [task("Practise verbal analogies and classification", 15, "verbal", "/drill?kind=verbal"), task("Explain why each incorrect option is wrong", 8, "review", "/progress")] },
  { title: "Non-verbal sequences", focus: "Recognise transformations and sequence rules.", tasks: [task("Practise figure series and matrices", 15, "nonverbal", "/drill?kind=nonverbal"), task("Reattempt missed visual patterns", 8, "nonverbal", "/drill?kind=nonverbal")] },
  { title: "Grammar in context", focus: "Apply grammar in sentences and short passages.", tasks: [task("Practise sentence correction", 12, "english", "/drill?kind=english"), task("Read and summarise a short passage", 10, "reading", "/knowledge")] },
  { title: "Applied mathematics", focus: "Use percentages, ratios and everyday calculations.", tasks: [task("Practise arithmetic word problems", 15, "maths", "/drill?kind=maths"), task("Write down the method for two difficult items", 8, "review", "/progress")] },
  { title: "Geography foundations", focus: "Connect Pakistan geography with world geography.", tasks: [task("Study rivers, mountains and regions", 12, "geography", "/knowledge"), task("Review countries, capitals and oceans", 10, "geography", "/knowledge")] },
  { title: "Science in daily life", focus: "Understand concepts rather than memorise isolated terms.", tasks: [task("Study one everyday science topic", 12, "science", "/knowledge"), task("Complete a science question set", 10, "science", "/drill?kind=science")] },
  { title: "Week-two mixed practice", focus: "Combine subjects under a modest time limit.", tasks: [task("Complete a mixed academic practice set", 18, "mixed", "/practice"), task("Update your mistake notebook", 10, "review", "/progress")] },
  { title: "WAT reflection", focus: "Practise concise, constructive and genuine responses.", tasks: [task("Complete a WAT practice set", 12, "wat", "/drill?kind=wat"), task("Reflect on clarity and relevance", 8, "reflection", "/piq")] },
  { title: "TAT observation", focus: "Build coherent stories from visible information.", tasks: [task("Practise a TAT picture prompt", 15, "tat", "/drill?kind=tat"), task("Review story structure and realism", 8, "review", "/progress")] },
  { title: "SRT practical judgement", focus: "Consider safe, responsible and realistic decisions.", tasks: [task("Practise situation-reaction prompts", 15, "srt", "/drill?kind=srt"), task("Review reasoning and consequences", 8, "review", "/progress")] },
  { title: "Interview self-awareness", focus: "Use real examples and acknowledge areas to improve.", tasks: [task("Draft a genuine self-introduction", 10, "interview", "/piq"), task("Practise one interview question", 10, "interview", "/drill?kind=interview")] },
  { title: "Pakistan affairs", focus: "Connect institutions, history and civic knowledge.", tasks: [task("Study a Pakistan affairs chapter", 12, "knowledge", "/knowledge"), task("Answer related GK questions", 10, "gk", "/drill?kind=gk")] },
  { title: "Week-three review", focus: "Compare current performance with your baseline.", tasks: [task("Reattempt your baseline weak areas", 18, "mixed", "/practice"), task("Set two measurable improvement goals", 8, "reflection", "/progress")] },
  { title: "Timed verbal practice", focus: "Balance pace with accuracy.", tasks: [task("Complete a timed verbal set", 12, "verbal", "/drill?kind=verbal"), task("Analyse accuracy and skipped items", 8, "review", "/progress")] },
  { title: "Timed visual practice", focus: "Use a consistent approach to unfamiliar patterns.", tasks: [task("Complete a timed non-verbal set", 12, "nonverbal", "/drill?kind=nonverbal"), task("Review two difficult explanations", 8, "review", "/progress")] },
  { title: "English and mathematics mix", focus: "Switch between language and numerical tasks.", tasks: [task("Complete a mixed English set", 10, "english", "/drill?kind=english"), task("Complete a mixed mathematics set", 10, "maths", "/drill?kind=maths")] },
  { title: "Current and general awareness", focus: "Separate stable knowledge from facts that change.", tasks: [task("Review a dated current-affairs briefing", 12, "current-affairs", "/current-affairs"), task("Revise one stable GK topic", 10, "gk", "/knowledge")] },
  { title: "Group discussion preparation", focus: "Practise listening, structure and respectful participation.", tasks: [task("Prepare a balanced group-discussion outline", 10, "discussion", "/drill?kind=lecturette"), task("Practise a concise spoken summary", 8, "communication", "/drill?kind=interview")] },
  { title: "Leadership and teamwork reflection", focus: "Use real experiences, not rehearsed claims.", tasks: [task("Reflect on a genuine teamwork experience", 10, "reflection", "/piq"), task("Identify one lesson and one improvement", 8, "reflection", "/piq")] },
  { title: "Full mixed assessment", focus: "Check retention across core academic areas.", tasks: [task("Complete a mixed practice assessment", 22, "mixed", "/practice"), task("Mark uncertain answers for review", 8, "review", "/progress")] },
  { title: "Mistake correction", focus: "Turn repeated errors into targeted revision.", tasks: [task("Relearn your three most common error types", 15, "review", "/progress"), task("Attempt fresh questions in those areas", 12, "practice", "/practice")] },
  { title: "Interview and communication review", focus: "Check clarity, sincerity and consistency.", tasks: [task("Practise two interview prompts", 12, "interview", "/drill?kind=interview"), task("Review your personal reflection notes", 8, "reflection", "/piq")] },
  { title: "Final consolidation and next steps", focus: "Measure progress and continue with an adaptive cycle.", tasks: [task("Repeat a short baseline-style assessment", 20, "assessment", "/practice"), task("Choose the next three weak topics to study", 10, "planning", "/progress")] },
];

export function buildPlanDays(code: string): PlanDay[] {
  const option = PLAN_OPTIONS.find((item) => item.code === code) ?? PLAN_OPTIONS[1]!;
  return DAYS.slice(0, option.days).map((source, index) => ({
    day: index + 1,
    title: source.title,
    focus: source.focus,
    tasks: source.tasks.map((item, taskIndex) => ({
      ...item,
      // Versioned keys prevent old repeating-plan check-ins from being assigned
      // to different tasks after this curriculum upgrade.
      key: `progressive-v2-day-${index + 1}-task-${taskIndex + 1}`,
    })),
  }));
}
