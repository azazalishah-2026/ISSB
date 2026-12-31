/**
 * Canonical preparation-track configuration.
 *
 * This is presentation metadata only. It does not grant CSS access, change
 * enrolments, or write to learner records. Access must also be enforced by
 * server-side route/feature controls before CSS is released.
 */
export type PreparationTrackId = "issb" | "css";
export type TrackReleaseState = "active" | "locked";

export type PreparationTrack = {
  id: PreparationTrackId;
  title: string;
  shortTitle: string;
  subtitle: string;
  releaseState: TrackReleaseState;
  visualTheme: "service" | "civil-service";
  focusAreas: string[];
  sharedTopicIds: string[];
};

export const PREPARATION_TRACKS: Record<PreparationTrackId, PreparationTrack> = {
  issb: {
    id: "issb",
    title: "ISSB Preparation",
    shortTitle: "ISSB",
    subtitle: "Officer-selection readiness through learning, reasoning and authentic self-development.",
    releaseState: "active",
    visualTheme: "service",
    focusAreas: [
      "Verbal, non-verbal and numerical reasoning",
      "Psychological-test literacy and personal reflection",
      "Group communication, lecturette and interview preparation",
      "Pakistan and world knowledge",
      "Official entry guidance, biodata preparation and readiness",
    ],
    sharedTopicIds: [
      "english-language",
      "quantitative-reasoning",
      "pakistan-affairs",
      "world-geography",
      "world-history",
      "international-organisations",
      "general-science",
      "current-affairs",
      "critical-thinking",
    ],
  },
  css: {
    id: "css",
    title: "CSS Preparation",
    shortTitle: "CSS",
    subtitle: "A separate civil-service pathway with its own syllabus, subjects and examination stages.",
    releaseState: "locked",
    visualTheme: "civil-service",
    focusAreas: [
      "FPSC eligibility, MPT and application guidance",
      "Compulsory and optional subject syllabi",
      "Essay, précis, comprehension and analytical writing",
      "Pakistan Affairs, Current Affairs and General Science & Ability",
      "Written examination, medical, psychological assessment and viva guidance",
    ],
    sharedTopicIds: [
      "english-language",
      "quantitative-reasoning",
      "pakistan-affairs",
      "world-geography",
      "world-history",
      "international-organisations",
      "general-science",
      "current-affairs",
      "critical-thinking",
    ],
  },
};

export const DEFAULT_PREPARATION_TRACK: PreparationTrackId = "issb";

/**
 * Shared knowledge is authored once and mapped into track-specific curricula.
 * These records are IDs, not duplicated lesson/question content.
 */
export const SHARED_KNOWLEDGE_TOPICS = [
  { id: "english-language", title: "English language and comprehension" },
  { id: "quantitative-reasoning", title: "Mathematics and quantitative reasoning" },
  { id: "pakistan-affairs", title: "Pakistan history, geography and governance" },
  { id: "world-geography", title: "World geography" },
  { id: "world-history", title: "World history" },
  { id: "international-organisations", title: "International organisations" },
  { id: "general-science", title: "General science and technology" },
  { id: "current-affairs", title: "Current affairs and global issues" },
  { id: "critical-thinking", title: "Critical thinking and source evaluation" },
] as const;

export type OfficialSourceCategory =
  | "schedule"
  | "eligibility"
  | "selection-guidance"
  | "candidate-documents"
  | "downloads"
  | "rules"
  | "syllabus"
  | "application-portal"
  | "announcements";

export type OfficialSource = {
  id: string;
  track: PreparationTrackId;
  category: OfficialSourceCategory;
  title: string;
  url: string;
  publisher: "ISSB" | "FPSC";
  updatePolicy: "check-before-display";
  note: string;
};

/**
 * Public official sources only. Dates are intentionally not hard-coded here:
 * a separate verified notice record must carry exam year, dates and checkedAt.
 */
export const OFFICIAL_PREPARATION_SOURCES: OfficialSource[] = [
  {
    id: "issb-schedule",
    track: "issb",
    category: "schedule",
    title: "ISSB Test Schedule",
    url: "https://www.issb.gov.pk/issb-schedule",
    publisher: "ISSB",
    updatePolicy: "check-before-display",
    note: "Tentative schedules can change; candidate call letter takes priority.",
  },
  {
    id: "issb-selection-system",
    track: "issb",
    category: "selection-guidance",
    title: "ISSB Selection System",
    url: "https://www.issb.gov.pk/selection-system",
    publisher: "ISSB",
    updatePolicy: "check-before-display",
    note: "Official overview of the flexible selection system.",
  },
  {
    id: "issb-guidelines",
    track: "issb",
    category: "selection-guidance",
    title: "Candidate Guidelines",
    url: "https://www.issb.gov.pk/guidelines",
    publisher: "ISSB",
    updatePolicy: "check-before-display",
    note: "Use official guidance; do not substitute coaching rumours.",
  },
  {
    id: "issb-eligibility",
    track: "issb",
    category: "eligibility",
    title: "Eligibility Criteria",
    url: "https://www.issb.gov.pk/eligibility",
    publisher: "ISSB",
    updatePolicy: "check-before-display",
    note: "Entry-specific recruitment advertisements may add requirements.",
  },
  {
    id: "issb-ineligibility",
    track: "issb",
    category: "eligibility",
    title: "Ineligibility Conditions",
    url: "https://issb.gov.pk/ineligibility",
    publisher: "ISSB",
    updatePolicy: "check-before-display",
    note: "Verify current official wording before relying on a condition.",
  },
  {
    id: "issb-joining-instructions",
    track: "issb",
    category: "candidate-documents",
    title: "Joining Instructions",
    url: "https://www.issb.gov.pk/documents/Joining-Instructions.pdf",
    publisher: "ISSB",
    updatePolicy: "check-before-display",
    note: "The candidate's current call letter and instructions take precedence.",
  },
  {
    id: "issb-downloads",
    track: "issb",
    category: "downloads",
    title: "Official Forms and Downloads",
    url: "https://issb.gov.pk/downloads",
    publisher: "ISSB",
    updatePolicy: "check-before-display",
    note: "Only list a form as official after verifying its publisher and version.",
  },
  {
    id: "fpsc-css-rules",
    track: "css",
    category: "rules",
    title: "CSS Rules",
    url: "https://www.fpsc.gov.pk/MPTandMAIN?section=CSS+Rules",
    publisher: "FPSC",
    updatePolicy: "check-before-display",
    note: "Rules must be checked for the relevant examination year.",
  },
  {
    id: "fpsc-mpt-rules",
    track: "css",
    category: "rules",
    title: "MPT Rules",
    url: "https://fpsc.gov.pk/MPTandMAIN?section=MPT+Rules",
    publisher: "FPSC",
    updatePolicy: "check-before-display",
    note: "Check current amendments and annual notice.",
  },
  {
    id: "fpsc-css-syllabus",
    track: "css",
    category: "syllabus",
    title: "CSS Syllabus",
    url: "https://www.fpsc.gov.pk/Syllabuses?section=CSS+Syllabi",
    publisher: "FPSC",
    updatePolicy: "check-before-display",
    note: "Store syllabus snapshots with their examination-year version.",
  },
  {
    id: "fpsc-announcements",
    track: "css",
    category: "announcements",
    title: "FPSC Official Announcements",
    url: "https://www.fpsc.gov.pk/",
    publisher: "FPSC",
    updatePolicy: "check-before-display",
    note: "Verify all dates and changes against the full official notice.",
  },
  {
    id: "fpsc-candidate-portal",
    track: "css",
    category: "application-portal",
    title: "FPSC Candidate Portal",
    url: "https://online.fpsc.gov.pk/",
    publisher: "FPSC",
    updatePolicy: "check-before-display",
    note: "The academy must not collect portal credentials or submit applications.",
  },
];

/**
 * These are practice worksheet prompts, not an official ISSB biodata form.
 * Personal identifiers and sensitive answers must remain local-only unless a
 * learner explicitly exports them. Never send these values to analytics.
 */
export type PracticeFormSection = {
  id: string;
  title: string;
  description: string;
  prompts: string[];
  privacy: "non-sensitive" | "local-only";
};

export const ISSB_BIODATA_PRACTICE_SECTIONS: PracticeFormSection[] = [
  {
    id: "identity-checklist",
    title: "Identity and contact checklist",
    description: "Use your official documents to check spelling and consistency. Do not enter identity numbers into this practice worksheet.",
    prompts: ["Name spelling matches identity document", "Date-of-birth consistency checked", "Contact details checked", "City and domicile documents reviewed"],
    privacy: "local-only",
  },
  {
    id: "education-history",
    title: "Education history",
    description: "Prepare a factual timeline of your education and keep certificates available for official verification.",
    prompts: ["School and college names", "Examination boards or universities", "Subjects and years", "Results and current study status", "Equivalence documents, if applicable"],
    privacy: "local-only",
  },
  {
    id: "activities-interests",
    title: "Activities and interests",
    description: "Record genuine activities and examples. Do not invent roles, awards or achievements.",
    prompts: ["Hobbies and how long you have practised them", "Sports and team participation", "Clubs, volunteering or responsibilities", "A real achievement and what it taught you"],
    privacy: "local-only",
  },
  {
    id: "self-reflection",
    title: "Self-reflection",
    description: "Use honest examples to understand your strengths and areas for growth; there are no memorised ideal answers.",
    prompts: ["Personal strengths with real examples", "Skills you are improving", "A challenge and what you learned", "Motivation and realistic goals"],
    privacy: "local-only",
  },
];

export const CSS_PROFILE_PREPARATION_SECTIONS: PracticeFormSection[] = [
  {
    id: "css-eligibility",
    title: "Eligibility preparation",
    description: "A checklist only. Final eligibility depends on the current FPSC rules and the relevant examination-year notice.",
    prompts: ["Degree and result documents reviewed", "Date-of-birth reference date checked against current notice", "Domicile and applicable documents reviewed", "MPT qualification status checked"],
    privacy: "local-only",
  },
  {
    id: "css-application",
    title: "Application preparation",
    description: "Prepare information before visiting FPSC. Do not store CNIC numbers, portal passwords, PSID or banking credentials here.",
    prompts: ["Candidate profile details checked", "Current syllabus and rules downloaded", "Optional-subject groups cross-checked", "Required documents checklist reviewed", "Application history and admission certificate checklist reviewed"],
    privacy: "local-only",
  },
];
