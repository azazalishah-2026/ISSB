export type PlanOption = { code: "7-day" | "14-day" | "30-day" | "45-day"; title: string; subtitle: string; days: number; workload: string };
export type PlanTask = { key: string; label: string; minutes: number; kind: string; href: string };
export type PlanDay = { day: number; title: string; focus: string; tasks: PlanTask[] };

export const PLAN_OPTIONS: PlanOption[] = [
  { code: "7-day", title: "7-day starter", subtitle: "A manageable first week to build a routine.", days: 7, workload: "2 short tasks a day" },
  { code: "14-day", title: "14-day guided", subtitle: "Build foundations, then apply and review them.", days: 14, workload: "2–3 tasks a day" },
  { code: "30-day", title: "30-day foundation", subtitle: "A progressive month: diagnose, learn, apply, consolidate and assess.", days: 30, workload: "2–3 tasks a day" },
  { code: "45-day", title: "45-day mastery pathway", subtitle: "Build, apply, review and transition into ongoing adaptive practice.", days: 45, workload: "2–3 flexible tasks a day" },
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
  { title: "Pakistan constitutional foundations", focus: "Understand institutions, rights and responsibilities without memorising slogans.", tasks: [task("Study constitutional structure and federal responsibilities", 15, "pakistan-studies", "/knowledge"), task("Practise sourced civics questions", 10, "gk", "/drill?kind=gk")] },
  { title: "Reading for evidence", focus: "Separate a passage's stated facts from assumptions.", tasks: [task("Complete a reading-comprehension set", 15, "english", "/drill?kind=english"), task("Summarise the central claim in three sentences", 8, "writing", "/knowledge")] },
  { title: "Multi-step quantitative reasoning", focus: "Show each step and check whether the answer is reasonable.", tasks: [task("Practise multi-step quantitative questions", 18, "maths", "/drill?kind=maths"), task("Rework one incorrect solution without looking", 8, "review", "/progress")] },
  { title: "Science and evidence", focus: "Use basic scientific reasoning to explain everyday observations.", tasks: [task("Review one physics, chemistry or biology topic", 15, "science", "/knowledge"), task("Complete a science practice set", 10, "science", "/drill?kind=science")] },
  { title: "Consolidation checkpoint", focus: "Use mistakes and recall to choose the next learning targets.", tasks: [task("Review the mistake notebook and spaced-revision queue", 12, "review", "/progress"), task("Complete a short mixed retrieval set", 15, "mixed", "/practice")] },
  { title: "Source-aware current affairs", focus: "Check publication dates and distinguish confirmed facts from developing reports.", tasks: [task("Read one dated current-affairs briefing", 12, "current-affairs", "/current-affairs"), task("Record the source and last-checked date", 5, "source-review", "/current-affairs")] },
  { title: "Advanced spatial reasoning", focus: "Break unfamiliar visual problems into rotation, reflection and position rules.", tasks: [task("Attempt a focused non-verbal set", 15, "nonverbal", "/drill?kind=nonverbal"), task("Explain the rule behind two difficult items", 8, "review", "/progress")] },
  { title: "Verbal logic and inference", focus: "Check what follows from the information given, not what merely sounds plausible.", tasks: [task("Practise syllogisms and logical deductions", 15, "verbal", "/drill?kind=verbal"), task("Review assumptions and distractors", 8, "review", "/progress")] },
  { title: "Clear written communication", focus: "Organise ideas into a concise opening, supporting points and conclusion.", tasks: [task("Write a short balanced response to a current topic", 12, "writing", "/communication"), task("Review clarity, evidence and structure", 8, "review", "/communication")] },
  { title: "Group discussion skills", focus: "Practise listening, relevant contributions and respectful disagreement.", tasks: [task("Study the group-discussion guide", 12, "communication", "/communication"), task("Prepare a balanced outline for one discussion topic", 10, "discussion", "/communication")] },
  { title: "Planning and prioritisation", focus: "Identify objectives, constraints, resources and safe priorities in a scenario.", tasks: [task("Practise a planning exercise", 15, "planning", "/drill?kind=gpe"), task("Review whether priorities are realistic and justified", 8, "review", "/progress")] },
  { title: "Digital and general knowledge", focus: "Strengthen practical ICT literacy and broad factual understanding.", tasks: [task("Complete an ICT practice set", 12, "ict", "/drill?kind=ict"), task("Review one general-knowledge topic", 10, "gk", "/knowledge")] },
  { title: "Mixed timed assessment", focus: "Apply core knowledge across subjects while maintaining careful accuracy.", tasks: [task("Complete a timed mixed mock", 25, "mock", "/drill?kind=mock&level=intermediate"), task("Mark uncertain questions for revision", 8, "review", "/progress")] },
  { title: "Evidence-based review", focus: "Compare your recent results with earlier attempts and identify repeat errors.", tasks: [task("Review progress and repeated mistakes", 12, "review", "/progress"), task("Reattempt questions from two weak topics", 15, "practice", "/practice")] },
  { title: "Transition to ongoing mastery", focus: "Build a sustainable cycle of learning, practice, feedback and rest.", tasks: [task("Choose three priority topics using your progress evidence", 10, "planning", "/progress"), task("Schedule the next spaced-revision reviews", 8, "revision", "/progress"), task("Choose a realistic weekly learning rhythm", 5, "planning", "/plan")] },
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

/**
 * Maps logical 1–45 plan days into the existing database's 1–30 day_number
 * constraint. Versioned task keys retain the original logical day.
 */
export function storedPlanDayNumber(logicalDay: number): number {
  const day = Math.max(1, Math.min(45, Math.round(Number(logicalDay) || 1)));
  return ((day - 1) % 30) + 1;
}

export function logicalPlanDayNumber(taskKey: string, storedDay: number): number {
  const match = taskKey.match(/day-(\d+)-task-/);
  const day = match ? Number(match[1]) : Number(storedDay);
  return Number.isInteger(day) && day >= 1 && day <= 45 ? day : Number(storedDay);
}
