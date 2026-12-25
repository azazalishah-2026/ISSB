export type Chapter = {
  slug: string;
  num: string;
  title: string;
  kicker: string;
  paras: string[];
  points?: string[];
  drill?: string;
};

/** Original academy notes. They explain broad preparation areas, not official test scripts. */
export const CHAPTERS: Chapter[] = [
  {
    slug: "overview", num: "01", title: "ISSB ka overview", kicker: "Process samjho, assumptions nahi",
    paras: [
      "ISSB Pakistan ki Armed Forces ke officer-candidate selection mein assessment karta hai. Selection process ki activities, timings aur requirements entry aur current instructions ke mutabiq adjust ho sakti hain. Is liye apna call letter aur official ISSB guidance hamesha pehle dekhein.",
      "Preparation ko chaar learning areas mein organise kar sakte hain: reasoning aur academics, self-reflection, communication aur teamwork, aur interview/general awareness. Ye app ka study structure hai, official fixed timetable nahi.",
      "ISSB Master ek independent learning tool hai. Iske practice questions aur feedback official paper, selection result ya recommendation predict nahi karte. App ka maqsad concepts samjhana aur regular learning ko asaan banana hai."
    ],
    points: ["Call letter and official instructions always take priority.", "Use original practice questions and explain your reasoning.", "Be honest; do not memorise a false personality or scripted biography."]
  },
  {
    slug: "reasoning", num: "02", title: "Reasoning foundations", kicker: "Pattern ko samjho",
    paras: [
      "Verbal reasoning mein number series, word relationships, classification, coding patterns, directions aur basic logic aa sakte hain. Har sawal mein pehle rule identify karo, phir options check karo.",
      "Number series mein differences, multiplication/division, alternating patterns aur squares/cubes examine karo. Analogy mein relationship ko ek sentence mein define karo: tool and use, place and role, part and whole, cause and effect.",
      "Non-verbal reasoning mein shape rotation, mirror position, sequence, counting sides, grids aur paper-folding concepts samjho. Sawal ko chhote visual steps mein todna guessing se behtar hai."
    ],
    points: ["Write the rule before selecting an option.", "After a wrong answer, explain why each distractor is wrong.", "Track accuracy and time separately; do not confuse speed with understanding."],
    drill: "verbal"
  },
  {
    slug: "academics", num: "03", title: "Academic foundations", kicker: "English, maths and science",
    paras: [
      "English preparation mein sentence structure, subject-verb agreement, tenses, prepositions, vocabulary, comprehension aur concise writing shamil karo. Grammar rule ko ek correct example ke saath yaad rakho.",
      "Mathematics mein fractions, percentages, ratio, average, speed-distance-time, simple interest, algebra, area aur basic geometry revise karo. Formula likhne se pehle units aur given values identify karo.",
      "Everyday science mein matter, energy, motion, pressure, electricity, cells, human body basics, environment aur scientific instruments cover karo. Scientific fact ko simple language mein explain karne ki practice karo."
    ],
    points: ["Show calculation steps instead of memorising answers.", "Check units and estimate whether the result is reasonable.", "Use short revision sessions with mixed practice."],
    drill: "maths"
  },
  {
    slug: "general-knowledge", num: "04", title: "General knowledge method", kicker: "Facts ko topic-wise organise karo",
    paras: [
      "General knowledge ko categories mein padho: Pakistan affairs, countries and capitals, continents, oceans and seas, major waterways, mountains and rivers, international organisations, everyday science aur basic civics.",
      "Stable facts aur current affairs ko alag rakho. Country capitals ya geography comparatively stable hoti hai; office holders, appointments, economic figures aur breaking news change hote rehte hain. Current fact ke saath source aur publication date note karo.",
      "Ek short note format use karo: question, verified answer, one-line explanation, source, date checked. Do reliable sources mein difference ho to disagreement note karo; guess ko fact na banao."
    ],
    points: ["Search the General Knowledge Atlas for topic-wise facts.", "Read the date and source before using current-affairs information.", "Revise by retrieval: close the note and answer from memory."],
    drill: "gk"
  },
  {
    slug: "psychology", num: "05", title: "Self-reflection exercises", kicker: "Authenticity over memorisation",
    paras: [
      "Psychological preparation ka safe aur useful tareeqa self-reflection hai: apne real experiences, decisions, learning habits, strengths aur areas for improvement ko samjho. Practice prompts ko kisi hidden personality formula ya guaranteed score ke taur par use na karo.",
      "Word association, sentence completion aur picture/story writing ko clear communication practice samjho. Stimulus ko samjho, natural response likho, aur story mein realistic context, relevant action aur sensible outcome rakho.",
      "Aik response se personality, fitness, leadership ya selection outcome diagnose nahi hota. App ke feedback points sirf writing clarity, structure aur relevance improve karne ke liye hain."
    ],
    points: ["Use experiences that genuinely happened to you.", "Avoid memorised slogans and exaggerated claims.", "Keep personal reflections private; never enter passwords or sensitive identifiers."],
    drill: "wat"
  },
  {
    slug: "communication", num: "06", title: "Communication and teamwork", kicker: "Clear baat, active listening",
    paras: [
      "Effective communication mein concise language, relevant examples, respectful tone aur active listening shamil hain. Group discussion mein point ko evidence se support karo, doosron ko mukammal baat karne do, aur disagreement ko personal na banao.",
      "Teamwork ka matlab role clarity, shared responsibility aur timely updates hai. Agar team ke paas limited time ho to goal define karo, tasks ko manageable parts mein baanto aur progress review karo.",
      "Lecturette ya short presentation ke liye structure banao: opening, two or three connected points, example, conclusion. Fact yaad na ho to clearly uncertainty batao; invented number use na karo."
    ],
    points: ["Listen first, then summarise the other person's point fairly.", "Use a simple opening, supporting points and conclusion.", "Invite quieter members to contribute without putting them on the spot."],
    drill: "lecturette"
  },
  {
    slug: "group-planning", num: "07", title: "Group planning concepts", kicker: "Priorities and coordination",
    paras: [
      "Group planning practice ko everyday coordination scenarios ke zariye samjho: school event schedule, shared study resources, community learning day ya team presentation. Pehle objective aur constraints identify karo.",
      "Phir information ko categories mein rakho: available people, time, location, resources, dependencies aur communication. Possible options compare karo aur reason ke saath ek fair plan choose karo.",
      "Real assessment activities centre aur call letter ke mutabiq change ho sakti hain. Outdoor tasks ya obstacle equipment ko ghar par recreate na karo. Physical assessment sirf authorised facility mein trained staff ki supervision ke under hota hai."
    ],
    points: ["State the goal before discussing methods.", "Make roles clear and distribute work fairly.", "Check assumptions and communicate changes early."],
    drill: "gpe"
  },
  {
    slug: "interview", num: "08", title: "Interview preparation", kicker: "Apni zindagi ko samjho",
    paras: [
      "Interview practice mein apni education, genuine interests, learning experiences, team contributions aur service ke bare mein researched understanding organise karo. Har jawab mein seedha response aur ek relevant example kaafi hota hai.",
      "Agar sawal ka jawab nahi aata, uncertainty ko respectfully acknowledge karo. Guess ko fact ki tarah present karne se trust kam hota hai. Apni baat call letter, documents aur real experience ke mutabiq rakho.",
      "Practice prompts learning ke liye hain. Sample responses ko apni biography bana kar yaad mat karo. Apni actual history se answer tayar karo, aur sensitive information public forms mein enter na karo."
    ],
    points: ["Use a concise point-example-reflection structure.", "Research the service from official sources.", "Do not share CNIC, passwords, private contact details or other sensitive records in the app."],
    drill: "interview"
  },
  {
    slug: "current-affairs", num: "09", title: "Current affairs research", kicker: "Verify before you revise",
    paras: [
      "Current affairs ke liye one-line headline par depend na karo. Article ki publication date, event date, named source, geography aur context check karo. Breaking story ko confirmed fact ke saath mix na karo.",
      "Ek simple research note banao: What happened? When did it happen? Where? Which reliable sources confirm it? Why does it matter? What remains uncertain? Fact aur personal opinion ko separate rakho.",
      "Official announcements, recognised news organisations aur primary reports ko preference do. Old Scribd/guidebook notes current office holders ya statistics ke liye reliable source nahi hote."
    ],
    points: ["Compare at least two trustworthy reports for major claims.", "Keep source links and dates in your notes.", "Update changing facts close to your assessment date."],
    drill: "gk"
  },
  {
    slug: "wellbeing", num: "10", title: "Healthy learning routine", kicker: "Consistency with recovery",
    paras: [
      "A practical study routine short and repeatable hota hai: focused learning block, short break, practice questions, explanations, and a small review. School, sleep, family time aur recreation ko bhi schedule ka hissa rakho.",
      "Physical preparation ke liye age-appropriate, enjoyable activity choose karo aur qualified coach ya trusted adult ki guidance follow karo. Fixed run-time ya maximum repetitions chase karna zaroori nahi. Pain, dizziness ya unusual breathlessness ho to ruk kar trusted adult ko batao.",
      "Progress ko learning milestones se measure karo: topics understood, questions reviewed, feedback applied, and plan tasks completed. App ka progress meter official readiness score nahi."
    ],
    points: ["Choose sustainable study blocks.", "Recovery and regular sleep support learning.", "Never recreate assessment equipment or risky tasks independently."],
    drill: "mock"
  },
  {
    slug: "piq", num: "11", title: "Personal preparation notes", kicker: "Private, accurate and useful",
    paras: [
      "Apni education, interests, responsibilities aur meaningful experiences ke short notes rakho. Agar aap kisi experience ka zikr karte ho to us mein aap ka actual role, what you learned aur next improvement note karo.",
      "PIQ preparation ke liye CNIC, full home address, family income, phone numbers, passwords ya kisi aur ki private identity details is app mein store na karo. Official form apne current instructions aur secure official channel par hi complete karo.",
      "Consistency ka matlab scripted answers nahi. Is ka matlab hai ke aap apni real experience ko har sawal par accurately explain kar sako."
    ],
    points: ["Keep personal notes minimal and private.", "Use examples you can explain honestly.", "Never send sensitive records through feedback forms."],
  },
  {
    slug: "revision", num: "12", title: "Revision and mock practice", kicker: "Mistakes se seekho",
    paras: [
      "Har practice ke baad sirf score mat dekho. Galat sawal ki category identify karo: concept gap, reading error, calculation, rushed answer, ya unclear wording. Us concept ko short note mein likho.",
      "Mini mock mein mixed topics rakho. Attempt ke baad explanation read karo, weak area choose karo, aur agle session mein usay revise karo. Practice result official test pattern ya selection prediction nahi hota.",
      "Study plan ko apni school schedule aur available time ke mutabiq choose karo. Agar plan bohat heavy lag raha ho to workload kam karo; missed tasks ko ek din mein cram mat karo."
    ],
    points: ["Review mistakes before taking another mock.", "Use the plan tracker to mark tasks you genuinely completed.", "Follow your current official call letter over any generic app timetable."],
    drill: "mock"
  },
];

export function chapterBySlug(slug: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.slug === slug);
}
