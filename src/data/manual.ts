export type Chapter = {
  slug: string;
  num: string;
  title: string;
  kicker: string;
  paras: string[];
  points?: string[];
  drill?: string;
};

/** Original English learning notes. This is an independent study guide, not an official ISSB syllabus. */
export const CHAPTERS: Chapter[] = [
  {
    slug: "overview", num: "01", title: "Understanding ISSB", kicker: "Purpose, scope and reliable information",
    paras: [
      "The Inter Services Selection Board (ISSB) assesses candidates for commissioning in the Pakistan Army, Pakistan Navy and Pakistan Air Force. Its purpose is to consider a broad picture of a candidate rather than a single quiz result.",
      "The official board describes a flexible selection system using individual and group assessment methods. Activities may be adjusted to meet service requirements, so an old timetable or a private app should never be treated as a guaranteed sequence.",
      "Use this academy for general learning, original practice and reflection. Your current call letter, official joining instructions and the ISSB website always take priority."
    ],
    points: ["Read the current official candidate guidance before relying on third-party notes.", "Separate factual knowledge from advice, personal opinion and rumours.", "No app score can predict an official recommendation."],
  },
  {
    slug: "selection-areas", num: "02", title: "What the board says it values", kicker: "Understand qualities without memorising a script",
    paras: [
      "The official guidance highlights clear thinking, composure, teamwork, participation, honesty and straightforward communication. It also advises candidates not to show aggression, false projection or superficial behaviour.",
      "Academic ability matters because officer training requires continued learning. Keep English and mathematics strong, and develop general awareness by reading carefully and checking facts.",
      "Self-confidence is built through experience and responsibility. Look for ordinary opportunities to contribute in school, community activities, sport or group projects; reflect on what you learned rather than collecting slogans."
    ],
    points: ["Explain ideas clearly and calmly.", "Listen, participate and share responsibility.", "Use genuine examples; do not invent achievements or rehearse a false personality."],
  },
  {
    slug: "reasoning", num: "03", title: "Reasoning and problem solving", kicker: "Find the rule, then verify it",
    paras: [
      "Verbal reasoning may involve number sequences, analogies, classification, coding, directions and logical statements. Before choosing an answer, describe the relationship or rule in one sentence.",
      "For number sequences, compare differences, ratios, alternating terms, squares or cubes. For analogies, identify whether the link is function, category, location, cause and effect, part and whole, or an opposite.",
      "Non-verbal reasoning uses visual relationships. Track one feature at a time: orientation, number of sides, position, shading, reflection or rotation. A reflection reverses left and right; a rotation turns the whole figure."
    ],
    points: ["Write down the rule before selecting an option.", "Check that the rule explains every term, not only the last two.", "Review the explanation after both correct and incorrect answers."],
    drill: "verbal",
  },
  {
    slug: "english", num: "04", title: "English language skills", kicker: "Accuracy, vocabulary and comprehension",
    paras: [
      "Build a reliable foundation in sentence structure, subject–verb agreement, tenses, articles, prepositions, punctuation and common vocabulary. A correct short sentence is usually clearer than a complicated sentence with errors.",
      "For comprehension, read the question first, identify the passage's main idea, then locate the sentence that supports the answer. Do not select an option simply because it repeats a word from the passage.",
      "Practise speaking with a clear opening, connected points and a short conclusion. When a word is unfamiliar, use context and confirm its meaning in a trusted dictionary."
    ],
    points: ["Check the subject and verb in every sentence.", "Learn synonyms and antonyms with example sentences.", "Support comprehension answers with evidence from the passage."],
    drill: "english",
  },
  {
    slug: "mathematics", num: "05", title: "Mathematics and quantitative reasoning", kicker: "Show the method, not just the result",
    paras: [
      "Revise fractions, decimals, percentages, ratios, averages, simple interest, speed–distance–time, basic algebra and geometry. These topics build useful numerical confidence for general academic tests.",
      "Write the formula first, list the known values, convert units where necessary and substitute carefully. Estimate the answer before finalising it; this can reveal a misplaced decimal or an unreasonable result.",
      "For word problems, translate the wording into a small equation or diagram. If a question has several steps, solve one step at a time and keep the working organised."
    ],
    points: ["Percentage = (part ÷ whole) × 100.", "Average = sum of values ÷ number of values.", "Speed = distance ÷ time; use consistent units."],
    drill: "maths",
  },
  {
    slug: "general-knowledge", num: "06", title: "General knowledge and Pakistan studies", kicker: "Organise facts by subject",
    paras: [
      "Build a topic map for Pakistan's geography, history, constitutional development, provinces, rivers, mountains, neighbouring countries and important national institutions. Learn relationships and context rather than memorising isolated lists.",
      "For world knowledge, study continents, regions, countries and capitals, major oceans, seas, straits, canals, rivers, mountain ranges and international organisations. Some countries use more than one city for different capital functions; keep those distinctions in your notes.",
      "Separate stable facts from changing information. Office holders, economic statistics, appointments and current events can change, so verify them close to the date you need them."
    ],
    points: ["Revise one geographical region at a time.", "Explain why a location or institution matters.", "Record a source and date beside changing facts."],
    drill: "gk",
  },
  {
    slug: "science-technology", num: "07", title: "Everyday science and technology", kicker: "Understand the principle behind the fact",
    paras: [
      "Cover basic physics, chemistry, biology, environmental science and computing. Useful foundations include force and motion, energy, pressure, electricity, matter, mixtures, cells, body systems, ecosystems and the scientific method.",
      "In technology, understand hardware and software, operating systems, memory and storage, computer networks, the internet, browsers, data and everyday cybersecurity. Learn what a term means and how it is used.",
      "When studying a scientific claim, distinguish an observation from an explanation. Ask what evidence supports it and whether the result can be repeated."
    ],
    points: ["Define each term in one clear sentence.", "Use a simple everyday example to test your understanding.", "Do not treat a social-media claim as scientific evidence."],
    drill: "science",
  },
  {
    slug: "psychological-writing", num: "08", title: "Psychological writing exercises", kicker: "Original responses and self-reflection",
    paras: [
      "Word association, sentence completion and story-writing exercises are useful ways to practise concise written communication. Treat each prompt as an invitation to express a clear thought, not as a secret code with a guaranteed answer.",
      "Use ordinary language, keep the response relevant and make sure it reflects your genuine experience or a realistic situation. Avoid memorised slogans, exaggerated claims and copied sample responses.",
      "Automated comments in this app can help with structure and clarity only. They are not a psychological diagnosis, an official assessment or a personality score."
    ],
    points: ["Write naturally and stay connected to the prompt.", "Review clarity, relevance, grammar and realistic detail.", "Never claim an experience that did not happen."],
    drill: "wat",
  },
  {
    slug: "story-writing", num: "09", title: "Picture story and narrative writing", kicker: "A coherent story from an original scene",
    paras: [
      "A short story can be organised into four parts: setting, situation, practical action and outcome. Introduce the people and context briefly, identify the central issue, describe a sensible response and finish with a believable result.",
      "Keep the main character active but realistic. A useful story shows observation, communication, cooperation, planning or learning. Avoid dramatic events that are not supported by the scene.",
      "The app uses its own simple illustrations and original prompts. They are practice material created for this academy, not official test plates or reproductions of a publisher's book."
    ],
    points: ["Describe what can reasonably be inferred from the scene.", "Give each character a believable role.", "Use a clear beginning, middle and ending."],
    drill: "tat",
  },
  {
    slug: "communication", num: "10", title: "Communication and lecturette", kicker: "Clear speech, active listening",
    paras: [
      "Good communication means using accurate words, a suitable pace and a respectful tone. Make one point at a time, support it with a reason or example and check whether the listener has understood.",
      "For a short talk, use a simple structure: introduction, two or three connected points, one example and a conclusion. Do not overload the talk with facts you have not verified.",
      "In a discussion, listen without interrupting, summarise another person's point fairly and then add your own view. Disagreement should focus on ideas, not on a person's character."
    ],
    points: ["Use a clear opening and a short conclusion.", "Speak in both English and Urdu when the setting calls for it.", "Invite other people to contribute and acknowledge useful ideas."],
    drill: "lecturette",
  },
  {
    slug: "group-planning", num: "11", title: "Teamwork and group planning", kicker: "Goals, constraints and fair roles",
    paras: [
      "A planning exercise is easier when the group first agrees on the objective. List the available time, people, location, resources and any dependencies before selecting an approach.",
      "Compare options against the same criteria. Assign manageable roles, confirm who will communicate updates and leave time to review whether the plan is working.",
      "A good contribution is not simply speaking the most. It includes listening, helping the group stay organised, adapting when new information appears and sharing credit fairly."
    ],
    points: ["State the shared objective.", "Distribute tasks clearly and fairly.", "Check assumptions and communicate changes early."],
    drill: "gpe",
  },
  {
    slug: "interview", num: "12", title: "Interview preparation", kicker: "Accurate answers grounded in your experience",
    paras: [
      "Prepare to explain your education, interests, responsibilities, learning experiences and reasons for exploring a service career. A strong answer is direct, specific and consistent with your real history.",
      "Use a simple structure: answer the question, give one relevant example and explain what you learned. Do not turn every response into a speech or repeat memorised lines.",
      "If you do not know a fact, say so respectfully. Guessing confidently can create confusion; it is better to identify what you know and what you would verify."
    ],
    points: ["Keep answers relevant and concise.", "Use genuine examples you can explain in detail.", "Research each service from its official public information."],
    drill: "interview",
  },
  {
    slug: "current-affairs", num: "13", title: "Current affairs and source checking", kicker: "Date the event and verify the claim",
    paras: [
      "A current-affairs note should separate the date an event happened from the date an article was published. Check the author, publisher, location, named sources and whether the report has been updated.",
      "For important claims, prefer primary documents and official statements, then compare reporting from more than one recognised news organisation. A headline alone is not enough evidence.",
      "Summarise what is confirmed, what remains uncertain and why the issue matters. Keep facts, analysis and personal opinion in separate sentences."
    ],
    points: ["Record the event date and publication date separately.", "Keep a link to the source and the date you checked it.", "Update changing facts instead of relying on old static notes."],
    drill: "gk",
  },
  {
    slug: "leadership-qualities", num: "14", title: "Leadership and personal qualities", kicker: "Responsibility in everyday situations",
    paras: [
      "Leadership can appear in ordinary settings: taking responsibility for a task, communicating a plan, asking for help when needed and supporting the people involved. It is not the same as controlling every decision.",
      "Reliability means completing an agreed task or communicating early when circumstances change. Integrity means being truthful, giving fair credit and correcting mistakes.",
      "Reflect on one real example at a time. Explain the situation, your responsibility, what you did and what you would improve next time."
    ],
    points: ["Show responsibility through actions, not slogans.", "Accept feedback and correct mistakes.", "Share credit and treat others fairly."],
  },
  {
    slug: "service-awareness", num: "15", title: "Service awareness and motivation", kicker: "Research before explaining your interest",
    paras: [
      "Learn the broad public responsibilities of the Army, Navy and Air Force from their official websites. Understand their different environments and the types of public service they perform without relying on rumours or unverified social posts.",
      "Motivation is personal. Explain what interests you, what you understand about the responsibilities and which qualities you are working to develop. Avoid copied speeches or statements that do not reflect your own reasons.",
      "Eligibility, recruitment routes and application dates can change. Use the relevant official recruitment portal for current entry requirements."
    ],
    points: ["Use current official service information.", "Compare roles respectfully; do not claim one service is superior.", "Separate your own motivation from facts about eligibility."],
  },
  {
    slug: "healthy-routine", num: "16", title: "A balanced preparation routine", kicker: "Consistency without overloading yourself",
    paras: [
      "A useful routine combines short learning sessions, active recall, review and breaks. Choose a workload that fits your school, family responsibilities and available time.",
      "For learning, rotate subjects so that reasoning, English, mathematics, general knowledge and communication all receive attention. After a quiz, review the explanation and note one concept to revisit.",
      "Physical activity should remain age-appropriate, comfortable and supervised where needed. Do not recreate assessment equipment, chase extreme targets or train through pain or exhaustion."
    ],
    points: ["Choose realistic daily tasks.", "Protect sleep, breaks and time for school.", "Measure learning by understanding and review, not by an app's readiness score."],
    drill: "mock",
  },
];

export function chapterBySlug(slug: string): Chapter | undefined {
  return CHAPTERS.find((chapter) => chapter.slug === slug);
}
