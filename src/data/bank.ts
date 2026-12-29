import { MATHS as MATHS_RAW } from "./maths-bank.ts";
import { VERBAL as VERBAL_RAW } from "./verbal-bank.ts";
import { NONVERBAL as NONVERBAL_RAW } from "./nonverbal-bank.ts";
import { GK as GK_RAW } from "./gk-bank.ts";
import { ICT as ICT_RAW } from "./ict-bank.ts";
import { SCIENCE as SCIENCE_RAW } from "./science-bank.ts";
import { ENGLISH as ENGLISH_RAW } from "./english-bank.ts";
import type { Mcq } from "./question-types.ts";
import { withQuestionIds } from "./question-ids.ts";
export type { Mcq } from "./question-types.ts";
export const MATHS = withQuestionIds("maths", MATHS_RAW);
export const VERBAL = withQuestionIds("verbal", VERBAL_RAW);
export const NONVERBAL = withQuestionIds("nonverbal", NONVERBAL_RAW);
export const GK = withQuestionIds("gk", GK_RAW);
export const ENGLISH = withQuestionIds("english", ENGLISH_RAW);
export const SCIENCE = withQuestionIds("science", SCIENCE_RAW);
export const ICT = withQuestionIds("ict", ICT_RAW);

export type WatItem = { w: string; hint: string };
export type SrtItem = { s: string; teach: string };
export type TatItem = { title: string; scene: string; teach: string };
export type PromptItem = { title: string; prompt: string; teach: string };








export const WAT: WatItem[] = [
  { w: "Responsibility", hint: "Write one natural sentence about a responsibility you have handled." },
  { w: "Teamwork", hint: "Describe a useful action that helps a group work together." },
  { w: "Leadership", hint: "Use a practical example rather than a slogan." },
  { w: "Time", hint: "Explain how you organise a task or schedule." },
  { w: "Help", hint: "Describe a respectful and realistic way to help someone." },
  { w: "Learning", hint: "Connect the word to a genuine learning habit." },
  { w: "Friendship", hint: "Write about trust, respect or shared effort." },
  { w: "Pakistan", hint: "Use one specific, meaningful idea rather than a speech." },
  { w: "Decision", hint: "Mention evidence, priorities or consequences." },
  { w: "Success", hint: "Connect progress with preparation and effort." },
  { w: "Honesty", hint: "Give a clear example of truthful behaviour." },
  { w: "Mountain", hint: "Use a simple geography fact or a learning example." },
  { w: "Mistake", hint: "Explain how a mistake can improve a future method." },
  { w: "Future", hint: "Write one realistic goal and a next step." },
  { w: "Respect", hint: "Show how you listen to different views." },
  { w: "Curiosity", hint: "Describe how a question can lead to learning." },
  { w: "Communication", hint: "Show how clear words help a team." },
  { w: "Confidence", hint: "Connect confidence with preparation and experience." },
  { w: "Kindness", hint: "Describe one practical and considerate action." },
  { w: "Integrity", hint: "Write about consistency between values and actions." },
  { w: "Patience", hint: "Connect patience with listening or careful work." },
  { w: "Courage", hint: "Describe a sensible action taken despite uncertainty." },
  { w: "Knowledge", hint: "Explain how you check whether information is reliable." },
  { w: "Community", hint: "Mention a constructive contribution to a shared space." },
  { w: "Improvement", hint: "Describe a small step that makes a task better." },
  { w: "Cooperation", hint: "Give a realistic example of sharing work." },
];

export const SRT: SrtItem[] = [
  { s: "Your group has two assignments due on the same afternoon and not enough time for both at once.", teach: "Clarify the deadlines, divide the work fairly, agree on priorities and update the teacher if support is needed." },
  { s: "A classmate is being left out of a group discussion.", teach: "Invite their view, listen respectfully and bring the group back to the shared task." },
  { s: "You notice that a figure in your report may be incorrect shortly before submission.", teach: "Check the source, correct the figure and tell the team what changed." },
  { s: "Two teammates disagree about which topic to present.", teach: "Hear both reasons, compare time and evidence, then agree on a clear decision." },
  { s: "You promised to help with a task but realise your schedule is full.", teach: "Inform the person early, explain honestly and agree on a realistic alternative." },
  { s: "A new student is unsure how to use the library catalogue.", teach: "Show the basic steps, let them try and point them to the librarian for further help." },
  { s: "You receive feedback that your presentation was difficult to follow.", teach: "Ask which part was unclear, organise the points and practise a shorter version." },
  { s: "A team member takes credit for work completed by several people.", teach: "Stay calm, describe each person's contribution factually and ask for fair acknowledgement." },
  { s: "You discover that you entered the wrong date in a form.", teach: "Correct it through the proper process and notify the person receiving the form." },
  { s: "A meeting is about to begin but the agenda has not been shared.", teach: "Suggest a short agenda, confirm the goal and keep the discussion organised." },
  { s: "Your study group has different levels of experience with the topic.", teach: "Start with the basics, invite questions and divide practice according to learning needs." },
  { s: "A friend asks you to confirm a statement that you know is inaccurate.", teach: "Do not repeat it as fact. Explain what you know and check a reliable source together." },
  { s: "You have to speak on a topic that is new to you.", teach: "Identify what is known, verify basic facts and separate facts from uncertainty." },
  { s: "A teammate is quiet after receiving constructive feedback.", teach: "Give them time, ask if they want to discuss it and focus on one practical improvement." },
  { s: "Your group is behind schedule on a community learning plan.", teach: "Review what remains, divide manageable tasks and coordinate with the organiser." },
  { s: "You find that two sources give different dates for an event.", teach: "Check the original source, identify the event date and publication date, then record the uncertainty." },
  { s: "A younger learner asks you to explain a difficult topic.", teach: "Break the topic into simple steps, give an example and check what they understood." },
  { s: "A team has limited books and several people need them before an exam.", teach: "Create a fair schedule, communicate it clearly and make useful shared notes." },
];

export const SCT: string[] = [
  "When I make a mistake, I…",
  "A good teammate…",
  "I feel confident when…",
  "My main learning goal is…",
  "When people disagree, I…",
  "A responsibility I value is…",
  "I improve a weakness by…",
  "A useful lesson I learned was…",
  "When time is limited, I…",
  "I show respect by…",
  "My friends can rely on me to…",
  "A good decision requires…",
  "I learn best when…",
  "When I do not know an answer, I…",
  "My community can benefit when…",
  "One skill I want to develop is…",
  "I handle feedback by…",
  "A fair leader should…",
];

export const TAT: TatItem[] = [
  { title: "Class project", scene: "A small group is gathered around a table with books and notes. One student is explaining a chart while the others review the work.", teach: "Write a realistic story about planning, sharing tasks, checking information and presenting the result together." },
  { title: "Community library", scene: "A volunteer is arranging books while two younger students look at a notice board.", teach: "Show a practical initiative, respectful communication and a useful outcome for the learners." },
  { title: "Sports team meeting", scene: "A team is seated after practice. A coach is listening while one player points to a simple schedule.", teach: "Focus on listening, learning from feedback and agreeing on a fair next step." },
  { title: "Science exhibition", scene: "A display table holds a model and labelled cards. Three students are preparing to explain it to visitors.", teach: "Write about preparation, checking facts, sharing speaking roles and responding to questions." },
  { title: "Study timetable", scene: "A student has a calendar open beside notebooks and is discussing a weekly plan with a classmate.", teach: "Use a clear goal, realistic scheduling and regular review. Avoid an unrealistically perfect ending." },
  { title: "Local heritage project", scene: "A group is looking at old photographs and a map during a school heritage project.", teach: "Show curiosity, source checking, teamwork and respect for local history." },
  { title: "School garden", scene: "Two students are looking at a small school garden and discussing a labelled planting plan.", teach: "Describe a simple plan, care for shared resources and a realistic outcome." },
  { title: "Presentation practice", scene: "A learner is standing beside a board while two classmates listen and offer feedback.", teach: "Show preparation, calm communication, feedback and a practical improvement." },
];

export const INTERVIEW: PromptItem[] = [
  { title: "Personal introduction", prompt: "Tell me about yourself.", teach: "Give a concise introduction, mention a genuine interest and include one real example of responsibility or learning." },
  { title: "Motivation", prompt: "Why are you interested in this service?", teach: "Explain one genuine reason and connect it to accurate research. Avoid copied slogans." },
  { title: "Service awareness", prompt: "What do you understand about the broad responsibilities of this service?", teach: "Use official public information. Explain what you have learned and acknowledge what you still need to research." },
  { title: "Strengths", prompt: "Which personal strength can you demonstrate with a real example?", teach: "Name one strength, describe the situation and explain your action and its outcome." },
  { title: "Development area", prompt: "What is one area you are working to improve?", teach: "Choose a genuine area for development and describe a practical step you are taking." },
  { title: "Academic learning", prompt: "Which subject do you enjoy studying, and why?", teach: "Give a specific example of a topic that interested you and explain what you learned." },
  { title: "Team contribution", prompt: "Describe a time you contributed to a group task.", teach: "Explain the shared goal, your actual role, how you worked with others and what happened." },
  { title: "Handling feedback", prompt: "Tell me about feedback that helped you improve.", teach: "Describe the feedback fairly and explain the change you made." },
  { title: "A challenge", prompt: "Describe a challenge you handled responsibly.", teach: "Use a real example. Keep the facts accurate and explain what you learned." },
  { title: "Current affairs", prompt: "Discuss one recent issue you have researched.", teach: "State the event date, source, confirmed facts, context and what remains uncertain." },
  { title: "Unknown answer", prompt: "What would you do if you were asked a question you could not answer?", teach: "Acknowledge uncertainty respectfully. Do not invent an answer; explain how you would verify it." },
  { title: "Final question", prompt: "Is there anything you would like to add or ask?", teach: "Add a relevant point only if it is useful. A brief, polite response is sufficient." },
  { title: "Responsibility", prompt: "Describe a responsibility you have handled consistently.", teach: "Use a real example. Explain what was expected, how you organised yourself and how you followed through." },
  { title: "Disagreement", prompt: "Tell me about a respectful disagreement in a team or class.", teach: "Describe the different views fairly, explain how you listened and state the actual outcome without blaming others." },
  { title: "Accountability", prompt: "Describe a mistake you recognised and how you responded.", teach: "Be truthful and proportionate. Explain how you took responsibility, corrected what you could and reduced the chance of repeating it." },
  { title: "Initiative", prompt: "Give an example of noticing a need and taking a constructive first step.", teach: "Use an event that genuinely happened. Distinguish your own contribution from the work of the wider group." },
  { title: "Priorities", prompt: "How do you decide what to do first when several tasks are due?", teach: "Explain how you compare urgency, importance, available time and consequences, then communicate if a deadline is at risk." },
  { title: "Integrity", prompt: "What would you do if a friend asked you to hide an important mistake?", teach: "Consider honesty, fairness, safety and appropriate reporting. Do not claim you would take an action you would not actually take." },
  { title: "Community contribution", prompt: "What is one practical way you have helped, or could responsibly help, your community?", teach: "Use a realistic example or clearly label a future idea. Avoid exaggerating impact or claiming work you did not do." },
  { title: "Learning from difficulty", prompt: "Describe a difficult task that taught you something useful.", teach: "Explain the task, the approach you tried, what changed and the lesson you can apply again." },
  { title: "Listening", prompt: "How do you respond when someone gives a view that differs from yours?", teach: "Describe how you listen, clarify the point, assess evidence and respond respectfully while remaining open to correction." },
  { title: "Adaptability", prompt: "Tell me about a time plans changed and you had to adjust.", teach: "Use a genuine example and explain what changed, how you reassessed priorities and what you learned." },
  { title: "Long-term learning", prompt: "Which skill would you most like to develop over the next year, and how?", teach: "Choose a genuine learning goal. Give a manageable practice plan and a way to review progress." },
  { title: "Decision-making", prompt: "Describe how you would make a fair decision when information is incomplete.", teach: "Identify what is known, what is uncertain, who is affected and how you would seek reliable information before deciding." },
  { title: "Personal values", prompt: "Which value guides your decisions when a task becomes difficult?", teach: "Choose a value you genuinely try to practise and connect it to a specific, truthful example." },
];

export const LECTURETTE: PromptItem[] = [
  { title: "Education", prompt: "Give a short talk on the importance of education.", teach: "Use an opening, two or three connected ideas, one example and a short conclusion." },
  { title: "Water conservation", prompt: "Explain why water conservation matters in Pakistan.", teach: "Discuss everyday use, agriculture, infrastructure and practical conservation without making unsupported claims." },
  { title: "Social media", prompt: "Discuss benefits and challenges of social media.", teach: "Balance communication and learning benefits with privacy, misinformation and time-management concerns." },
  { title: "Youth contribution", prompt: "How can young people contribute to their communities?", teach: "Use practical examples such as learning support, volunteering and responsible participation." },
  { title: "Climate", prompt: "Explain one climate-related challenge and how communities can prepare.", teach: "Separate the scientific explanation from local impacts and preparedness measures." },
  { title: "Leadership", prompt: "Describe a leader you respect and explain why.", teach: "Choose real actions and specific qualities rather than offering general praise." },
  { title: "Time management", prompt: "How can students manage time during examinations?", teach: "Discuss realistic planning, short revision blocks, sleep and breaks." },
  { title: "Science in daily life", prompt: "Explain how science improves everyday life.", teach: "Choose a few examples, explain their use and avoid exaggerated claims." },
  { title: "Reading habits", prompt: "Why is regular reading useful?", teach: "Connect reading with vocabulary, comprehension, curiosity and informed decisions." },
  { title: "Teamwork", prompt: "What makes a group work effectively?", teach: "Discuss shared goals, listening, clear roles, fairness and review." },
];

export const GPE: PromptItem[] = [
  { title: "School event schedule", prompt: "Your class has one afternoon to organise a reading event, a science display and a welcome desk. There are eight volunteers and limited rooms. Prepare a fair schedule.", teach: "Clarify the three goals, allocate roles by interest, check room availability and add a short review point." },
  { title: "Community learning day", prompt: "A community centre can host two learning sessions, but three groups have requested the space. Create a plan that gives each group a fair opportunity.", teach: "Compare group sizes and timing, communicate constraints clearly and rotate access fairly." },
  { title: "Study group resources", prompt: "Ten learners share a small collection of reference books and have different exam dates. Plan how they can use the resources fairly.", teach: "List the deadlines, create a transparent booking schedule and share summaries without restricting access." },
  { title: "Campus information desk", prompt: "A school information day has visitors, a short schedule and volunteers with different language skills. Organise the desk.", teach: "Set clear roles, make directions easy to understand and create a simple escalation path for unanswered questions." },
  { title: "Project deadline", prompt: "A group project is due tomorrow. One section is incomplete and two members are unsure who is responsible for it.", teach: "Confirm the missing work, agree on roles and deadlines, and inform the supervisor early if help is needed." },
  { title: "Shared study space", prompt: "Two student groups need the same quiet room at the same time. Suggest a fair solution.", teach: "Confirm each group's needs, compare alternative times and communicate the agreed schedule." },
];

export const COMMAND: PromptItem[] = [
  { title: "Organise a study circle", prompt: "Coordinate a small study circle with different subjects and learning levels.", teach: "Set a shared goal, invite input, divide short tasks and review progress respectfully." },
  { title: "Prepare a class presentation", prompt: "Your group has one day to prepare a short presentation and members have different strengths.", teach: "Agree on the main message, assign speaking, research and design roles, then rehearse hand-offs." },
  { title: "Resolve a schedule clash", prompt: "Two school activities need the same room at the same time. Coordinate a workable solution.", teach: "Check constraints, ask each organiser what is essential and suggest a fair timetable." },
  { title: "Correct a shared report", prompt: "Your team discovers that a key fact in its report may be outdated.", teach: "Verify the fact, update the report, explain the change and retain the source." },
];

export const OBSTACLES: { n: string; t: string; coach: string }[] = [
  { n: "Supervised assessment activities", t: "Some selection centres may use structured group or individual activities.", coach: "Treat these as supervised assessments only. Do not recreate equipment or physical tasks independently; follow authorised staff instructions." },
];

export const OLQS: { name: string; means: string }[] = [
  { name: "Effective intelligence", means: "Applying understanding to a new problem rather than repeating memorised words." },
  { name: "Reasoning", means: "Connecting evidence, causes and conclusions logically." },
  { name: "Organising ability", means: "Arranging people, time and resources around a shared goal." },
  { name: "Power of expression", means: "Communicating ideas clearly and appropriately." },
  { name: "Social adaptability", means: "Working respectfully with people in different settings." },
  { name: "Cooperation", means: "Sharing work and recognising other people's contributions." },
  { name: "Sense of responsibility", means: "Following through on agreed tasks and communicating changes early." },
  { name: "Initiative", means: "Taking a sensible first step when action is needed." },
  { name: "Self-confidence", means: "Expressing a considered view without dismissing others." },
  { name: "Decision making", means: "Comparing options, evidence and likely consequences." },
  { name: "Influence", means: "Helping a group understand a clear and reasoned suggestion." },
  { name: "Liveliness", means: "Taking a constructive and engaged part in shared work." },
  { name: "Determination", means: "Continuing steadily while adapting the method when necessary." },
  { name: "Courage", means: "Doing the responsible thing even when it is uncomfortable." },
  { name: "Stamina", means: "Maintaining a balanced approach to sustained learning and responsibilities." },
];

export const DAY_MAP: { day: string; title: string; body: string }[] = [
  { day: "01", title: "Understand the process", body: "Read official candidate guidance and understand the broad assessment areas. Procedures can change by entry." },
  { day: "02", title: "Reasoning and academics", body: "Practise verbal, non-verbal, English, mathematics and everyday science with explanations." },
  { day: "03", title: "Reflection and communication", body: "Use original writing prompts, organise real experiences and practise respectful discussion." },
  { day: "04", title: "General awareness", body: "Study Pakistan affairs, geography, countries, oceans, organisations and source verification." },
  { day: "05", title: "Review and next steps", body: "Review mistakes, prepare clear interview notes and choose topics to revisit." },
];

export const PHYSICAL_TARGETS: { k: string; target: string; note: string }[] = [
  { k: "Everyday movement", target: "Comfortable and age-appropriate", note: "Choose enjoyable activity that fits your day. This is not an ISSB target." },
  { k: "Rest and recovery", target: "Regular", note: "Sleep, breaks and recovery are part of a balanced routine." },
  { k: "Mobility", target: "Gentle", note: "Avoid pain, forced ranges or training to exhaustion. Ask a trusted adult or qualified coach for guidance." },
];

export const WEEK_PLAN: { d: string; t: string }[] = [
  { d: "Mon", t: "Review one lesson and complete a short reasoning quiz. Take a break afterwards." },
  { d: "Tue", t: "Study English or mathematics basics and note one question to revisit." },
  { d: "Wed", t: "Complete an original writing prompt and review clarity and structure." },
  { d: "Thu", t: "Study geography, Pakistan affairs or science. Verify important facts." },
  { d: "Fri", t: "Review mistakes and adjust the study plan. Leave time for rest." },
  { d: "Sat", t: "Try a mixed practice set and read every explanation." },
  { d: "Sun", t: "Rest, read for interest and choose one realistic learning goal for next week." },
];

export const MISTAKES = [
  "Memorising scripted personal answers instead of reflecting on real experiences.",
  "Studying only one subject and ignoring the rest of a balanced plan.",
  "Interrupting others instead of listening during a discussion.",
  "Using outdated current-affairs facts without checking dates.",
  "Treating an app practice score as an official selection result.",
  "Ignoring instructions in the current call letter.",
  "Sharing passwords, API keys or sensitive identity details in forms.",
  "Forgetting that rest and balanced routines support learning.",
];

export const KINDS = [
  "verbal", "nonverbal", "gk", "english", "maths", "science", "ict",
  "wat", "tat", "srt", "sct", "interview", "lecturette", "gpe", "command", "mock",
] as const;
export type Kind = (typeof KINDS)[number];
