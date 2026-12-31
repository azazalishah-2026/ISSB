import test from "node:test";
import assert from "node:assert/strict";
import {
  COMMAND,
  ENGLISH,
  GPE,
  GK,
  INTERVIEW,
  ICT,
  LECTURETTE,
  MATHS,
  NONVERBAL,
  SCIENCE,
  VERBAL,
  type Mcq,
} from "./bank.ts";

const multipleChoiceBanks: [string, Mcq[]][] = [
  ["verbal", VERBAL],
  ["nonverbal", NONVERBAL],
  ["general knowledge", GK],
  ["English", ENGLISH],
  ["mathematics", MATHS],
  ["science", SCIENCE],
  ["ICT", ICT],
];

test("every MCQ has four distinct options and a valid explained answer", () => {
  for (const [bankName, questions] of multipleChoiceBanks) {
    assert.ok(questions.length > 0, bankName);
    for (const [index, question] of questions.entries()) {
      const label = `${bankName} question ${index + 1}`;
      assert.ok(question.q.trim().length > 8, label);
      assert.equal(question.options.length, 4, label);
      assert.ok(question.options.every((option) => option.trim().length > 0), label);
      assert.equal(new Set(question.options).size, 4, `${label}: duplicate options`);
      assert.ok(Number.isInteger(question.answer), label);
      assert.ok(question.answer >= 0 && question.answer < question.options.length, label);
      assert.ok(question.why.trim().length > 10, label);
    }
  }
});

test("every MCQ has a deterministic, subject-scoped stable identifier", () => {
  for (const [bankName, questions] of multipleChoiceBanks) {
    const ids = questions.map((question) => question.id);
    assert.ok(ids.every((id) => typeof id === "string" && id.startsWith(bankName === "general knowledge" ? "gk:" : bankName === "English" ? "english:" : bankName === "mathematics" ? "maths:" : bankName === "science" ? "science:" : bankName === "ICT" ? "ict:" : bankName === "nonverbal" ? "nonverbal:" : "verbal:")), bankName);
    assert.equal(new Set(ids).size, ids.length, `${bankName} IDs must be unique`);
  }
});

test("scenario and interview prompts contain usable instructions", () => {
  for (const [name, items] of [
    ["group planning", GPE],
    ["command", COMMAND],
    ["interview", INTERVIEW],
    ["lecturette", LECTURETTE],
  ] as const) {
    assert.ok(items.length > 0, name);
    for (const [index, item] of items.entries()) {
      const label = `${name} prompt ${index + 1}`;
      assert.ok(item.title.trim().length > 2, label);
      assert.ok(item.prompt.trim().length > 10, label);
      assert.ok(item.teach.trim().length > 15, label);
    }
  }
});


test("interview curriculum includes varied, original and honest self-reflection prompts", () => {
  assert.equal(INTERVIEW.length, 25);
  const prompts = INTERVIEW.map((item) => item.prompt.toLocaleLowerCase().trim());
  assert.equal(new Set(prompts).size, prompts.length, "interview prompts should be unique");
  for (const item of INTERVIEW) {
    assert.ok(item.title.trim().length > 2, item.title);
    assert.ok(item.prompt.trim().length > 15, item.title);
    assert.ok(item.teach.trim().length > 20, item.title);
  }
  for (const title of ["Accountability", "Integrity", "Disagreement", "Adaptability", "Decision-making"]) {
    assert.ok(INTERVIEW.some((item) => item.title === title), `missing interview theme: ${title}`);
  }
  assert.ok(INTERVIEW.some((item) => /real example|genuine example|truthful/i.test(item.teach)));
});

test("expanded academic and reasoning banks have broad coverage and no duplicate question stems", () => {
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  assert.equal(all.length, 564);
  const normalized = all.map((question) => question.q.toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "question stems should be unique across MCQ banks");
  for (const [name, questions] of multipleChoiceBanks) {
    assert.ok(questions.length >= (name === "ICT" ? 10 : 20), name);
  }
});

test("English reading comprehension covers stand-alone and multi-question passages", () => {
  const comprehension = ENGLISH.filter((question) => question.topic === "Reading comprehension");
  assert.equal(comprehension.length, 11);
  const passageBacked = comprehension.filter((question) => question.passage);
  assert.equal(passageBacked.length, 11);
  assert.equal(comprehension.filter((question) => !question.passage).length, 0);
  const passageGroups = new Map<string, Mcq[]>();
  for (const question of passageBacked) {
    assert.ok(question.passage && question.passage.trim().length >= 350, question.q);
    assert.ok(["foundation", "intermediate", "advanced"].includes(question.difficulty ?? ""), question.q);
    const group = passageGroups.get(question.passage) ?? [];
    group.push(question);
    passageGroups.set(question.passage, group);
  }
  assert.equal(passageGroups.size, 5);
  for (const [passage, questions] of passageGroups) {
    assert.ok([1, 3].includes(questions.length), passage.slice(0, 60));
    assert.equal(new Set(questions.map((question) => question.q)).size, questions.length);
  }
});

test("new enriched questions include topic, difficulty and valid reference URLs where supplied", () => {
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  const enriched = all.filter((question) => question.topic || question.difficulty || question.sources);
  assert.equal(enriched.length, 564);
  for (const question of enriched) {
    assert.ok(question.topic && question.topic.length > 2, question.q);
    assert.ok(["foundation", "intermediate", "advanced"].includes(question.difficulty ?? ""), question.q);
    for (const source of question.sources ?? []) {
      assert.ok(source.label.length > 3, question.q);
      assert.ok(source.url.startsWith("https://"), question.q);
    }
  }
  const sourced = enriched.filter((question) => question.sources?.length);
  assert.equal(sourced.length, 159);
});




test("science and ICT expansion has curated answers and primary references", () => {
  const checks: [Mcq[], string, string][] = [
    [SCIENCE, "SI unit of electric charge", "Coulomb"],
    [SCIENCE, "largest proportion of Earth's dry atmosphere", "Nitrogen"],
    [SCIENCE, "pure water freeze", "0°C"],
    [SCIENCE, "force usually opposes the sliding motion", "Friction"],
    [SCIENCE, "changes a gas into a liquid", "Condensation"],
    [SCIENCE, "filters blood and helps produce urine", "Kidneys"],
    [SCIENCE, "plant structures allow most gas exchange", "Stomata"],
    [SCIENCE, "main source of energy that drives most weather", "The Sun"],
    [SCIENCE, "molten rock cools and solidifies", "Igneous"],
    [SCIENCE, "measure the relative humidity", "Hygrometer"],
    [SCIENCE, "controls the size of the pupil", "Iris"],
    [SCIENCE, "primary role of red blood cells", "Carry oxygen using haemoglobin"],
    [SCIENCE, "wave can travel through a vacuum", "Electromagnetic wave"],
    [SCIENCE, "arrows normally indicate", "The direction of energy transfer"],
    [SCIENCE, "particle in an atom has a positive", "Proton"],
    [ICT, "smallest basic unit of digital information", "Bit"],
    [ICT, "bits are in one byte", "8"],
    [ICT, "symbol commonly begins a formula", "="],
    [ICT, "row normally represent", "A single record"],
    [ICT, "main purpose of SQL", "Query and manage structured data"],
    [ICT, "What does encryption do", "Converts it into a protected form that requires the correct key to recover"],
    [ICT, "primary function of a network firewall", "Filter network traffic according to security rules"],
    [ICT, "purpose of a web browser's cache", "Store temporary copies of resources to help pages load efficiently"],
    [ICT, "best matches cloud computing", "On-demand access to shared computing resources over a network"],
    [ICT, "version-control system help a software team do", "Track changes to files and coordinate work over time"],
    [ICT, "purpose of alternative text", "Describe the image's relevant information for people using assistive technology"],
    [ICT, "spreadsheet cell reference A1", "A refers to the column and 1 refers to the row"],
    [ICT, "benefit of using a unique password", "A breach of one service is less likely to expose other accounts"],
    [ICT, "digital document easier for more people to read", "Use clear headings and meaningful structure"],
    [ICT, "usual role of a presentation slide deck", "Organise key ideas and supporting visuals for an audience"],
  ];

  for (const [bank, stem, expected] of checks) {
    const question = bank.find((item) => item.q.toLowerCase().includes(stem.toLowerCase()));
    assert.ok(question, `missing curated item: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.sources?.length, `missing source: ${stem}`);
    assert.ok(question.sources.every((source) => source.url.startsWith("https://")), stem);
  }
  assert.equal(SCIENCE.length, 51);
  assert.equal(ICT.length, 28);
});

test("every General Knowledge question has a traceable reference source", () => {
  assert.equal(GK.length, 107);
  for (const question of GK) {
    assert.ok(question.sources && question.sources.length > 0, `missing source: ${question.q}`);
    for (const source of question.sources) {
      assert.ok(source.label.length > 8, question.q);
      assert.ok(source.url.startsWith("https://"), question.q);
    }
  }
});

test("Pakistan constitutional rights and institutions questions match the cited official Constitution", () => {
  const checks: [string, string][] = [
    ["Under Article 9", "Only in accordance with law"],
    ["right to a fair trial", "Article 10A"],
    ["Article 14", "Dignity of man and, subject to law, privacy of home"],
    ["freedom of association", "Article 17"],
    ["Article 19A", "Right to information"],
    ["Under Article 20", "Freedom to practise and profess religion and manage religious institutions"],
    ["Article 25 of Pakistan's Constitution", "All citizens are equal before law and entitled to equal protection of law"],
    ["Article 25A", "Five to sixteen years"],
    ["Which constitutional body has the duty under Article 218", "Election Commission of Pakistan"],
    ["Which constitutional body is responsible for conducting elections", "Election Commission of Pakistan"],
  ];
  for (const [stem, expected] of checks) {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing constitutional question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.sources?.some((source) => source.url.includes("pakistancode.gov.pk")), stem);
  }
});


test("federal, provincial and fiscal institutions questions match the official Constitution", () => {
  const checks: [string, string][] = [
    ["Under Article 90", "The Federal Government consisting of the Prime Minister and Federal Ministers"],
    ["According to Article 91", "The Prime Minister"],
    ["Under Article 129", "The Provincial Government, consisting of the Chief Minister and Provincial Ministers"],
    ["What does Article 140A require", "A local government system"],
    ["Who chairs the Council of Common Interests", "The Prime Minister"],
    ["Under Article 154", "Matters in Part II of the Federal Legislative List"],
    ["National Finance Commission under Article 160", "Recommending distribution of specified tax proceeds between the Federation and Provinces"],
    ["Under Article 175", "The Constitution or a law"],
  ];
  for (const [stem, expected] of checks) {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing institutions question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.sources?.some((source) => source.url.includes("pakistancode.gov.pk")), stem);
  }
});


test("Pakistan Movement chronology questions have independently checked answers and official sources", () => {
  const checks: [string, string][] = [
    ["Which educational and social reformer", "Sir Syed Ahmad Khan"],
    ["Simla Deputation of 1906", "To request separate electorates and political safeguards for Muslims"],
    ["All-India Muslim League founded", "Dhaka"],
    ["constitutional reform introduced separate electorates", "Morley–Minto Reforms"],
    ["Lucknow Pact of 1916", "All-India Muslim League and Indian National Congress"],
    ["Ali Brothers during the Khilafat Movement", "Muhammad Ali and Shaukat Ali"],
    ["Jinnah's Fourteen Points of 1929", "Safeguards for Muslim political rights within a constitutional arrangement"],
    ["Allama Muhammad Iqbal deliver his famous presidential address", "Allahabad session of 1930"],
    ["Which Act provided the constitutional framework", "Government of India Act 1935"],
    ["Which political development after the 1937 provincial elections", "Disagreements over coalition arrangements and the policies of Congress-led provincial ministries"],
    ["Lahore Resolution adopted in March 1940", "Minto Park, Lahore"],
    ["Cripps Mission", "Sir Stafford Cripps"],
    ["Cabinet Mission that arrived in India in 1946", "To propose a constitutional framework and transfer-of-power arrangement"],
    ["3 June Plan, announced", "3 June 1947"],
    ["first session of Pakistan's first Constituent Assembly", "10 August 1947"],
  ];
  for (const [stem, expected] of checks) {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing Pakistan Movement question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.sources?.some((source) =>
      source.url.includes("pakemb.de") || source.url.includes("na.gov.pk") || source.url.includes("pakhcnewdelhi.org.pk") || source.url.includes("tile.loc.gov") || source.url.includes("cambridge.org")
    ), stem);
  }
});

test("Pakistan Movement 1928–1949 chronology items retain correct answers and focused sources", () => {
  const checks: [string, string, string][] = [
    ["Who chaired the committee that prepared the Nehru Report of 1928?", "Motilal Nehru", "nihcr.edu.pk"],
    ["How many Round Table Conferences on India's constitutional future", "Three", "pakhcnewdelhi.org.pk"],
    ["Which major political leader represented the Indian National Congress at the Second Round Table Conference", "Mahatma Gandhi", "na.gov.pk"],
    ["Which political organisation reorganised itself under Muhammad Ali Jinnah's leadership after his return to India in 1934?", "All-India Muslim League", "pakhcnewdelhi.org.pk"],
    ["In the 1945–46 elections, how many Muslim seats in the Central Legislature", "All 30", "pakemb.de"],
    ["Where did the All-India Muslim League hold its convention of newly elected central and provincial legislators", "Delhi", "pakemb.de"],
    ["In which month and year was the Interim Government formed", "October 1946", "pakemb.de"],
    ["On what date did the Indian Independence Act 1947 receive Royal Assent?", "18 July 1947", "legislation.gov.uk"],
    ["On 11 August 1947, what office did Muhammad Ali Jinnah assume", "President of the Constituent Assembly", "na.gov.pk"],
    ["Which important national symbol was formally approved by Pakistan's first Constituent Assembly", "The National Flag", "na.gov.pk"],
    ["What special committee did Pakistan's first Constituent Assembly appoint on 12 August 1947?", "Committee on Fundamental Rights of Citizens and Minorities", "na.gov.pk"],
    ["Who was sworn in as Pakistan's first Governor-General on 15 August 1947?", "Muhammad Ali Jinnah", "na.gov.pk"],
    ["Who introduced the Objectives Resolution in Pakistan's first Constituent Assembly on 7 March 1949?", "Liaquat Ali Khan", "na.gov.pk"],
  ];
  for (const [stem, expectedAnswer, domain] of checks) {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing chronology check: ${stem}`);
    assert.equal(question.options[question.answer], expectedAnswer, `${stem}: answer key`);
    assert.ok(question.sources?.some((source) => source.url.includes(domain)), `${stem}: expected source domain ${domain}`);
  }
});

test("new advanced and applied questions have independently checked answer keys", () => {
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  const checks: [string, string][] = [
    ["A, B and C are siblings", "Brother"],
    ["This explanation is ___ than the previous one", "clearer"],
    ["Find the next term: 1, 2, 6, 24", "720"],
    ["No poets are careless", "Some students are not careless"],
    ["opposite in the alphabet", "XLWV"],
    ["increases by 20% and then decreases by 20%", "4% decrease"],
    ["complete a job in 12 days and B in 18 days", "7.2 days"],
    ["Two fair six-sided dice", "5/36"],
    ["exactly three painted faces", "8"],
    ["exactly two painted faces", "24"],
    ["If she ___ earlier", "had left"],
    ["Neither the manager nor the assistants", "were"],
    ["12-volt source is connected across a 4-ohm resistor", "3 A"],
    ["mass of 200 g and a volume of 50 cm³", "4 g/cm³"],
    ["main reason Earth experiences seasons", "Earth's axis is tilted as it orbits the Sun"],
    ["Two resistors of 2 Ω and 3 Ω", "2 A"],
  ];
  for (const [stem, expected] of checks) {
    const question = all.find((item) => item.q.includes(stem));
    assert.ok(question, `missing audited question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
  }
});

test("answer options remain distinct after case and whitespace normalization", () => {
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  for (const [index, question] of all.entries()) {
    const normalized = question.options.map((option) => option.toLocaleLowerCase().replace(/\\s+/g, " ").trim());
    assert.equal(new Set(normalized).size, 4, `question ${index + 1}: options collide after normalization`);
  }
});

test("advanced practice exists across core academic and reasoning banks", () => {
  for (const [name, bank] of [
    ["verbal", VERBAL],
    ["non-verbal", NONVERBAL],
    ["English", ENGLISH],
    ["mathematics", MATHS],
    ["science", SCIENCE],
  ] as const) {
    assert.ok(bank.filter((question) => question.difficulty === "advanced").length >= 2, name);
  }
});

test("original non-verbal visual diagrams are mapped to supported accessible renderers", () => {
  const expected: [string, NonNullable<Mcq["visual"]>][] = [
    ["The figures show a triangle", "shape-sequence"],
    ["The arrow turns one quarter-turn clockwise", "arrow-cycle"],
    ["Each cell contains one more dot", "dot-matrix"],
    ["A vertical mirror is placed between the two panels", "mirror-arrow"],
    ["A dot moves clockwise around the four corners", "corner-path"],
    ["The arrow is rotated 90 degrees clockwise", "rotation-arrow"],
    ["Each row follows the same cycle", "shape-matrix"],
    ["A cube net has face A in the centre", "cube-net"],
    ["The target is a right-angled triangle", "embedded-figure"],
    ["A die is shown in two positions", "dice-views"],
    ["In the dot matrix, each row increases", "number-matrix"],
  ];
  assert.equal(NONVERBAL.filter((question) => question.visual).length, expected.length);
  for (const [stem, visual] of expected) {
    const question = NONVERBAL.find((item) => item.q.startsWith(stem));
    assert.ok(question, `missing visual reasoning item: ${stem}`);
    assert.equal(question.visual, visual, stem);
    assert.ok(question.why.trim().length > 20, stem);
    assert.equal(new Set(question.options).size, 4, stem);
  }
});

test("visual sequence prompt does not reveal the missing figure", () => {
  const question = NONVERBAL.find((item) => item.visual === "shape-sequence");
  assert.ok(question, "shape-sequence question must exist");
  assert.match(question.q, /triangle, a square and a pentagon/i);
  assert.match(question.q, /missing shape/i);
  assert.doesNotMatch(question.q, /hexagon/i);
  assert.equal(question.options[question.answer], "Hexagon");
});

test("new verbal intelligence expansion has validated keys and distinct options", () => {
  const checks: [string, string][] = [
    ["Find the next term: 5, 9, 17, 33, 65", "129"],
    ["letters of the word TRAIN", "N"],
    ["each letter is replaced by the letter two places after it", "OKPF"],
    ["All roses are flowers", "No rose is a metal object"],
    ["A clock shows 3:00", "90°"],
    ["Some artists are teachers", "Some artists are readers"],
    ["Bilal is 6th from the front", "14"],
    ["P is before Q", "R"],
  ];
  for (const [stem, expected] of checks) {
    const question = VERBAL.find((item) => item.q.includes(stem));
    assert.ok(question, `missing verbal item: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.equal(new Set(question.options).size, 4, stem);
  }
  assert.equal(VERBAL.length, 86);
});

test("expanded English, quantitative aptitude and intelligence banks cover named skills", () => {
  const expected = [
    [ENGLISH, 55, ["Subject-verb agreement", "Articles", "Prepositions", "Active and passive voice", "Reported speech", "Conditionals", "Parts of speech", "Punctuation", "Vocabulary", "Comparison"]],
    [MATHS, 56, ["Percentages", "Fractions", "Unitary method", "Algebra", "Speed, distance and time", "Ratios", "Geometry", "Statistics", "Simple interest", "Work and time", "Probability"]],
    [VERBAL, 86, ["Number series", "Letter series", "Coding and decoding", "Logical deduction", "Alphabetical order", "Blood relations", "Calendar reasoning", "Analogies", "Direction sense", "Classification", "Clock reasoning", "Ranking", "Logical ordering"]],
    [NONVERBAL, 61, ["Visual sequences", "Rotation", "Cube reasoning", "Spatial counting", "Paper folding", "Symmetry", "Cube counting", "Position patterns", "Mirror images", "Figure matrices", "Cube nets", "Embedded figures", "Dice orientation", "Multi-rule matrices"]],
    [ICT, 13, ["ICT fundamentals", "Hardware and software", "Computer hardware", "Memory and storage", "Operating systems", "Computer networks", "Internet and networking", "Web and internet", "Cyber safety", "Data management and safety"]],
  ] as const;
  for (const [bank, minimum, topics] of expected) {
    assert.ok(bank.length >= minimum);
    const available = new Set(bank.map((question) => question.topic));
    for (const topic of topics) assert.ok(available.has(topic), `missing topic: ${topic}`);
    assert.ok(bank.some((question) => question.difficulty === "foundation"));
    assert.ok(bank.some((question) => question.difficulty === "intermediate"));
  }
});


test("later Pakistan Movement and early state-formation questions have curated answer keys and official sources", () => {
  const checks: [string, string][] = [
    ["Who chaired the committee that prepared the Nehru Report", "Motilal Nehru"],
    ["How many Round Table Conferences", "Three"],
    ["represented the Indian National Congress at the Second Round Table Conference", "Mahatma Gandhi"],
    ["reorganised itself under Muhammad Ali Jinnah", "All-India Muslim League"],
    ["how many Muslim seats in the Central Legislature", "All 30"],
    ["convention of newly elected central and provincial legislators", "Delhi"],
    ["Interim Government formed in British India", "October 1946"],
    ["receive Royal Assent", "18 July 1947"],
    ["what office did Muhammad Ali Jinnah assume by unanimous election", "President of the Constituent Assembly"],
    ["national symbol was formally approved", "The National Flag"],
    ["What special committee did Pakistan's first Constituent Assembly appoint", "Committee on Fundamental Rights of Citizens and Minorities"],
    ["sworn in as Pakistan's first Governor-General", "Muhammad Ali Jinnah"],
    ["introduced the Objectives Resolution", "Liaquat Ali Khan"],
  ];
  for (const [stem, expected] of checks) {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing early state-formation question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.sources?.some((source) =>
      source.url.includes("pakemb.de") ||
      source.url.includes("na.gov.pk") ||
      source.url.includes("senate.gov.pk") ||
      source.url.includes("pakhcnewdelhi.org.pk") ||
      source.url.includes("nihcr.edu.pk") ||
      source.url.includes("legislation.gov.uk")
    ), stem);
  }
});


test("every legacy and newly added MCQ now has topic and difficulty metadata", () => {
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  assert.equal(all.length, 564);
  for (const question of all) {
    assert.ok(question.topic && question.topic.trim().length > 2, question.q);
    assert.ok(["foundation", "intermediate", "advanced"].includes(question.difficulty ?? ""), question.q);
  }
});


test("legacy MCQ answer keys have been manually audited against their explanations and calculations", () => {
  const checks: [string, string][] = [
    ["2, 6, 12, 20, 30", "42"],
    ["3, 9, 27, 81", "243"],
    ["1, 4, 9, 16, 25", "36"],
    ["8, 11, 16, 23, 32", "43"],
    ["2, 3, 5, 8, 13", "21"],
    ["4, 9, 19, 39, 79", "159"],
    ["100, 96, 88, 76, 60", "40"],
    ["7, 14, 28, 56", "112"],
    ["Book : Read :: Pen", "Write"],
    ["Doctor : Hospital :: Teacher", "School"],
    ["Fish : Water :: Bird", "Air"],
    ["Brave : Cowardly :: Honest", "Dishonest"],
    ["Clock : Time :: Thermometer", "Temperature"],
    ["ARMY becomes BSNZ", "OBWZ"],
    ["Which number is not prime", "9"],
    ["Odd one out: Lahore, Karachi, Quetta", "Indus"],
    ["You face north, turn right", "East"],
    ["A person travels 3 km north", "5 km"],
    ["code for PAK", "16-1-11"],
    ["average of 10, 20 and 30", "20"],
    ["sequence adds one side each time", "Heptagon"],
    ["arrow sequence points up, right, down, left", "Up"],
    ["A square is rotated 45 degrees", "It may look like a diamond"],
    ["reflected in a vertical mirror", "Left and right orientation"],
    ["fully painted 3 × 3 × 3 cube", "8"],
    ["paper is folded once in half", "2"],
    ["facing you raises their own right hand", "Your left"],
    ["different: circle, ellipse, oval, triangle", "Triangle"],
    ["alternates a black circle and a white square", "Black circle"],
    ["four equally spaced points", "2"],
    ["clock face is rotated 90 degrees clockwise", "Right"],
    ["wheel : rotate", "Door : swing"],
    ["capital of Afghanistan", "Kabul"],
    ["capital of Türkiye", "Ankara"],
    ["capital of Australia", "Canberra"],
    ["capital of Canada", "Ottawa"],
    ["capital of Brazil", "Brasília"],
    ["capital of Saudi Arabia", "Riyadh"],
    ["capital of Japan", "Tokyo"],
    ["capital of Germany", "Berlin"],
    ["largest ocean", "Pacific"],
    ["Pakistan's southern coastline", "Arabian Sea"],
    ["Suez Canal connects", "Red Sea"],
    ["ocean surrounds Antarctica", "Southern"],
    ["Pakistan's federal capital", "Islamabad"],
    ["largest in Pakistan by area", "Balochistan"],
    ["capital of Khyber Pakhtunkhwa", "Peshawar"],
    ["Tirich Mir belongs", "Hindu Kush"],
    ["United Nations come into existence", "1945"],
    ["international public health", "WHO"],
    ["GDP stand for", "Gross Domestic Product"],
    ["renewable energy source", "Wind"],
    ["Choose the correct sentence", "She goes to school."],
    ["correct article: He is", "an"],
    ["correct past tense", "visited"],
    ["synonym of 'concise'", "Brief"],
    ["antonym of 'scarce'", "Abundant"],
    ["briefing starts", "at"],
    ["Each of the students", "has"],
    ["plural of 'analysis'", "Analyses"],
    ["correctly punctuated sentence", "Let's eat, students."],
    ["meaning of 'reluctant'", "Unwilling or hesitant"],
    ["correct passive form", "The project was completed by the team."],
    ["semicolon correctly", "I was tired; I finished the assignment."],
    ["comparative form of 'good'", "Better"],
    ["river flows quietly", "Quietly"],
    ["correct reported speech", "He said that he was ready."],
    ["25% of 240", "60"],
    ["average of 12, 18 and 24", "18"],
    ["120 km in 2 hours", "60 km/h"],
    ["Simplify the ratio 12:18", "2:3"],
    ["5 notebooks cost 500 rupees", "100"],
    ["15% of 200", "30"],
    ["3x + 5 = 20", "5"],
    ["perimeter of a rectangle", "26 cm"],
    ["area of a triangle", "30 cm²"],
    ["simple interest on 1,000 rupees", "100"],
    ["150 km in 3 hours", "50 km/h"],
    ["3/4 expressed as a percentage", "75%"],
    ["Two angles of a triangle", "70°"],
    ["least common multiple of 4 and 6", "12"],
    ["value increases from 80 to 100", "25%"],
    ["SI unit of force", "Newton"],
    ["gas do plants absorb", "Carbon dioxide"],
    ["organ pumps blood", "Heart"],
    ["chemical symbol for water", "H₂O"],
    ["Red Planet", "Mars"],
    ["part of a plant mainly absorbs water", "Root"],
    ["speed of light in a vacuum", "3 × 10⁸ m/s"],
    ["fixed volume but no fixed shape", "Liquid"],
    ["produce in the skin with suitable sunlight", "Vitamin D"],
    ["centre of an atom", "Nucleus"],
    ["instrument measures atmospheric pressure", "Barometer"],
    ["Which of the following is a renewable energy source", "Solar energy"],
  ];
  assert.equal(checks.length, 94);
  for (const [stem, expected] of checks) {
    const question = multipleChoiceBanks.flatMap(([, questions]) => questions).find((item) => item.q.includes(stem));
    assert.ok(question, `missing audited legacy question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
  }
});


test("Pakistan economy and general science expansion has curated answer keys and institutional sources", () => {
  const checks: [string, string][] = [
    ["Which institution is responsible for compiling and disseminating Pakistan's official GDP", "Pakistan Bureau of Statistics"],
    ["Which institution is Pakistan's central bank", "State Bank of Pakistan"],
    ["Which institution formulates and implements monetary policy in Pakistan", "State Bank of Pakistan"],
    ["What does Gross Domestic Product (GDP) measure", "The value of final goods and services produced within a country in a period"],
    ["What does the Consumer Price Index (CPI) primarily track", "Changes in prices paid by consumers for a basket of goods and services"],
    ["Which institution administers federal taxes in Pakistan", "Federal Board of Revenue"],
    ["Which ministry publishes the annual Pakistan Economic Survey", "Ministry of Finance"],
    ["Which statement best describes a fiscal deficit", "Government expenditure exceeds government revenue over a period"],
    ["A trade balance is commonly calculated", "Exports minus imports of goods"],
    ["In economic statistics, remittances usually refer", "Money sent by people working or living abroad to recipients in another country"],
    ["Which of the following is an example of a direct tax", "Personal income tax"],
    ["What is the main economic role of agriculture", "Supporting food supply, livelihoods and links with other industries"],
    ["What is the SI base unit of thermodynamic temperature", "Kelvin"],
    ["What is the SI base unit of electric current", "Ampere"],
    ["Which SI unit is used to measure power", "Watt"],
    ["Which SI unit is used to measure energy", "Joule"],
    ["According to Newton's third law", "Equal in magnitude and opposite in direction"],
    ["Which formula defines average density", "Mass ÷ volume"],
    ["What is the SI unit of frequency", "Hertz"],
    ["Which unit measures electrical resistance", "Ohm"],
    ["What is the SI unit of pressure", "Pascal"],
    ["During the water cycle, what is the name of the process", "Evaporation"],
    ["What is the primary role of DNA", "To store hereditary information"],
    ["Why is a material medium required for sound to propagate", "It requires a material medium"],
  ];
  assert.equal(checks.length, 24);
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  for (const [stem, expected] of checks) {
    const question = all.find((item) => item.q.includes(stem));
    assert.ok(question, `missing economy/science question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.sources?.some((source) => source.url.startsWith("https://")), stem);
  }
});

test("international affairs and strategic geography questions have curated answer keys and authoritative sources", () => {
  const checks: [string, string][] = [
    ["Which six bodies are established as the principal organs", "General Assembly, Security Council, ECOSOC, Trusteeship Council, ICJ and Secretariat"],
    ["main deliberative, policymaking and representative body", "General Assembly"],
    ["primary responsibility for maintaining international peace and security", "Security Council"],
    ["status of the International Court of Justice", "The principal judicial organ of the United Nations"],
    ["objective is central to the work of the International Monetary Fund", "Promoting international monetary cooperation and financial stability"],
    ["role of the World Bank Group", "Supporting development and poverty reduction through financing, knowledge and expertise"],
    ["institutional focus of the World Trade Organization", "Rules and negotiations governing international trade"],
    ["How many members does the United Nations Security Council", "15"],
    ["Which two bodies of water are connected by the Strait of Hormuz", "Persian Gulf and Gulf of Oman"],
    ["Strait of Malacca is a major sea passage", "South China Sea"],
    ["Bab el-Mandeb Strait connects the Red Sea", "Gulf of Aden"],
    ["Which two seas are connected by the Suez Canal", "Mediterranean Sea and Red Sea"],
    ["Which two oceans are linked by the Panama Canal", "Atlantic and Pacific"],
  ];
  for (const [stem, expected] of checks) {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing international affairs/geography question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.sources?.some((source) => source.url.startsWith("https://")), stem);
  }
});

test("Pakistan international relations questions have curated answer keys and official sources", () => {
  const checks: [string, string][] = [
    ["On which date did Pakistan become a member of the United Nations", "30 September 1947"],
    ["Which article of Pakistan's Constitution sets out guidelines", "Article 40"],
    ["Which principle is explicitly included in Pakistan's stated foreign-policy approach", "Respect for sovereignty and territorial integrity"],
    ["In which year did Pakistan and China establish diplomatic relations", "1951"],
    ["Which description best captures the stated purpose of the China-Pakistan Economic Corridor", "A regional connectivity framework involving infrastructure, transport and energy cooperation"],
    ["Which Pakistani port is specifically addressed through a dedicated area of cooperation", "Gwadar Port"],
    ["Which statement correctly describes SAARC's formal decision-making rule", "Unanimity, with bilateral and contentious issues excluded from deliberations"],
    ["What is the central purpose of the Organisation of Islamic Cooperation", "To strengthen solidarity and coordinate cooperation among member states"],
  ];
  for (const [stem, expected] of checks) {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, "missing Pakistan international relations question: " + stem);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.sources?.some((source) => source.url.startsWith("https://")), stem);
  }
});


test("English expansion covers comprehension, editing, contextual vocabulary and applied grammar with audited answers", () => {
  const checks: [string, string][] = [
    ["Which conclusion is best supported by the library's extended evening hours?", "The longer hours made the library more accessible to some students."],
    ["What was the main purpose of adding mulch in the school garden?", "To reduce moisture loss from the soil"],
    ["Choose the best corrected sentence", "The list of required books is on the desk."],
    ["The detour was therefore a", "prudent"],
    ["Identify the part containing the grammatical error", "have received"],
    ["The team continued its work", "although"],
    ["correct relative clause", "The student who won the debate thanked the team."],
    ["places the modifier clearly", "Walking to the station, Amina noticed the dark clouds."],
    ["By the time the lecture began", "had completed"],
    ["Select the standard formal construction", "Despite the delay, the meeting started on time."],
  ];
  for (const [stem, expected] of checks) {
    const question = ENGLISH.find((item) => item.q.includes(stem));
    assert.ok(question, `missing English skill question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.topic && question.difficulty, stem);
  }
  const requiredTopics = [
    "Reading comprehension", "Sentence correction", "Cloze and context vocabulary",
    "Error identification", "Conjunctions", "Relative clauses", "Modifiers",
    "Tense and aspect", "Mixed grammar application",
  ];
  const available = new Set(ENGLISH.map((question) => question.topic));
  for (const topic of requiredTopics) assert.ok(available.has(topic), `missing English subtopic: ${topic}`);
});


test("quantitative aptitude expansion has independently checked applied answer keys", () => {
  const checks: [string, string][] = [
    ["Calculate 2.75 + 1.6", "4.35"],
    ["3/4 divided by 1/2", "3/2"],
    ["buys an item for Rs. 600", "15%"],
    ["bought for Rs. 1,200", "15%"],
    ["compound interest on Rs. 1,000", "Rs. 210"],
    ["father is three times as old", "10 years"],
    ["20% solution are mixed", "32%"],
    ["cuboid is 5 cm long", "60 cm³"],
    ["reading group records the following books", "50"],
    ["Four identical machines complete a fixed job", "3 hours"],
    ["number is divisible by both 6 and 8", "24"],
    ["highest common factor of 42 and 56", "14"],
    ["Evaluate: 3² + 2³", "17"],
    ["40 questions. A learner answers 34 correctly", "85%"],
    ["2 hours 30 minutes", "150"],
    ["circular garden has radius 7 m", "44 m"],
    ["Solve: x/3 + 4 = 9", "15"],
    ["travels 72 km in 90 minutes", "48"],
    ["NOT selecting a yellow ball", "3/4"],
    ["successive discounts of 10% and then 20%", "Rs. 720"],
  ];
  for (const [stem, expected] of checks) {
    const question = MATHS.find((item) => item.q.includes(stem));
    assert.ok(question, `missing quantitative skill question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.topic && question.difficulty, stem);
  }
  const requiredTopics = [
    "Decimal operations", "Fraction operations", "Profit and loss", "Compound interest",
    "Age problems", "Mixture problems", "Mensuration", "Data interpretation",
  ];
  const available = new Set(MATHS.map((question) => question.topic));
  for (const topic of requiredTopics) assert.ok(available.has(topic), `missing maths subtopic: ${topic}`);
});

test("advanced quantitative aptitude set has checked calculations and topic coverage", () => {
  const checks: [string, string][] = [
    ["marks an item 25% above its cost price", "12.5%"],
    ["becomes Rs. 1,331 after 3 years", "Rs. 1,000"],
    ["average of 8 numbers is 15", "14"],
    ["first 60 km at 30 km/h", "40 km/h"],
    ["15 workers finish a task in 12 days", "20"],
    ["scale of 1:50,000", "2 km"],
    ["rectangular tank is 2 m long", "3,000 L"],
    ["4 white, 3 black and 5 red balls", "3/4"],
    ["simultaneous equations: 2x + y = 11", "4"],
    ["decreased by 10% and then increased by 10%", "1% decrease"],
    ["ratio of the ages of A and B is 4:5", "25 years"],
    ["data set contains 4, 7, 7, 9, 13 and 20", "7"],
  ];
  for (const [stem, expected] of checks) {
    const question = MATHS.find((item) => item.q.includes(stem));
    assert.ok(question, stem);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.why.length > 25, stem);
  }
  for (const topic of ["Scale and proportion", "Mensuration", "Ratios and ages"]) {
    assert.ok(MATHS.some((question) => question.topic === topic), topic);
  }
  assert.equal(MATHS.length, 130);
});

test("latest quantitative aptitude batch has independently checked calculations", () => {
  const checks: [string, string][] = [
    ["fair coin is tossed twice", "1/2"],
    ["Tap A can fill a tank in 6 hours", "2 hours"],
    ["train 180 metres long passes a stationary pole", "12 seconds"],
    ["side of a square is 10 cm", "10√2 cm"],
    ["20 students have an average score of 60", "66"],
    ["increases by 20% and then decreases by 20%", "4% decrease"],
    ["Rs. 2,400 is divided", "Rs. 1,500"],
    ["Solve 3(2x − 1) = 21", "4"],
  ];
  for (const [stem, expected] of checks) {
    const question = MATHS.find((item) => item.q.includes(stem));
    assert.ok(question, "missing new quantitative item: " + stem);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.why.length > 35, stem);
    assert.ok(question.topic && question.difficulty, stem);
  }
});

test("quantitative curriculum retains coverage across core and extended aptitude topics", () => {
  const requiredTopics = [
    "Arithmetic", "Fractions", "Decimal operations", "Percentages", "Ratios",
    "Averages", "Statistics", "Algebra", "Algebraic inequalities", "Geometry",
    "Mensuration", "Speed, distance and time", "Work and time", "Probability",
    "Simple interest", "Compound interest", "Profit and loss", "Data interpretation",
    "Sets", "Coordinate geometry", "Direct proportion", "Trigonometry",
  ];
  const present = new Set(MATHS.map((question) => question.topic));
  for (const topic of requiredTopics) {
    assert.ok(present.has(topic) || [...present].some((value) => value?.startsWith(topic)), "missing quantitative topic: " + topic);
  }
});

test("new quantitative extension questions have independently checked answer keys", () => {
  const checks: [string, string][] = [
    ["Sets A = {1, 2, 3, 4}", "2"],
    ["Find the midpoint of the line segment", "(4, 6)"],
    ["Solve the inequality 3x + 2", "x < 4"],
    ["Five kilograms of rice cost", "Rs. 1,200"],
    ["A data set contains 4, 7, 9, 13 and 17", "13"],
    ["the side opposite a 30° angle", "1/2"],
    ["A student's savings were Rs. 2,500", "60%"],
  ];
  for (const [stem, expected] of checks) {
    const question = MATHS.find((item) => item.q.includes(stem));
    assert.ok(question, "missing quantitative extension item: " + stem);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.why.length > 25, stem);
  }
});

test("multi-table data-interpretation questions have checked calculations", () => {
  const checks: [string, string][] = [
    ["A school records attendance in three classes", "Class A"],
    ["A school records attendance: Class A 36/40", "Class C"],
    ["A shop records weekly sales: Monday Rs. 4,500", "Rs. 20,000"],
    ["By what percentage did sales rise from Wednesday to Thursday", "100%"],
    ["A transport survey records 18 learners travelling by bus", "3/10"],
  ];
  for (const [stem, expected] of checks) {
    const question = MATHS.find((item) => item.q.includes(stem));
    assert.ok(question, "missing multi-table data item: " + stem);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.why.length > 25, stem);
    assert.equal(question.topic, "Data interpretation", stem);
  }
});

test("monthly data-interpretation set has checked totals, comparisons and percentages", () => {
  const checks: [string, string][] = [
    ["A library records books borrowed as follows", "600"],
    ["Using the library data (January 120", "March"],
    ["Library borrowing rose from 120 books", "50%"],
    ["The library borrowed 120, 150, 180 and 150 books", "150"],
    ["In the library data, February had 150 books", "1:1"],
  ];
  for (const [stem, expected] of checks) {
    const question = MATHS.find((item) => item.q.includes(stem));
    assert.ok(question, "missing data-interpretation item: " + stem);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.why.length > 25, stem);
    assert.equal(question.topic, "Data interpretation", stem);
  }
});

test("English reading-comprehension passages and answer keys are complete", () => {
  const reading = ENGLISH.filter((question) => question.passage);
  assert.equal(ENGLISH.length, 101);
  assert.equal(reading.length, 11);
  assert.equal(new Set(reading.map((question) => question.passage)).size, 5);
  for (const question of reading) {
    assert.ok(question.passage && question.passage.length > 350);
    assert.ok(question.q.length > 20);
    assert.ok(question.why.length > 25);
    assert.ok(["foundation", "intermediate", "advanced"].includes(question.difficulty ?? ""));
  }
  const checks: [string, string][] = [
    ["library's first practical change", "It reorganised shelves by reading level"],
    ["How did the library team learn what readers wanted?", "By asking readers and reviewing the register"],
    ["Which lesson best summarises the library initiative?", "Practical improvements benefit from listening and review"],
    ["What problem did the science club identify?", "A hose was sometimes left running between tasks"],
    ["Why did the club discuss its suggestions with school staff?", "To obtain agreement before changing the routine"],
    ["Which action helped the club assess whether its idea worked?", "Comparing water-use records after a trial"],
  ];
  for (const [stem, expected] of checks) {
    const question = reading.find((item) => item.q.includes(stem));
    assert.ok(question, stem);
    assert.equal(question.options[question.answer], expected, stem);
  }
});

test("latest English and quantitative additions have curated answer keys", () => {
  const mathsChecks: [string, string][] = [
    ["5 notebooks cost Rs. 450", "Rs. 720"],
    ["simultaneous equations x + y = 14", "9"],
  ];
  for (const [stem, answer] of mathsChecks) {
    const question = MATHS.find((item) => item.q.includes(stem));
    assert.ok(question, stem);
    assert.equal(question.options[question.answer], answer, stem);
  }
  const englishChecks: [string, string][] = [
    ["correct subject-verb agreement", "The list of items is on the desk."],
    ["committee has reached", "its"],
    ["Had I known about the delay", "would have left"],
    ["semicolon joins two complete independent clauses", "I was tired; I finished the report."],
    ["closest meaning of 'concise'", "Brief and clear"],
    ["He said, 'I am studying.'", "He said that he was studying."],
    ["Identify the adverb", "Carefully"],
    ["meeting begins", "at"],
    ["punctuates a direct address", "Let's eat, everyone."],
    ["evidence was", "persuasive"],
    ["correctly placed modifier", "Walking to school, Amina noticed the rain."],
    ["correct relative pronoun", "who"],
  ];
  for (const [stem, answer] of englishChecks) {
    const question = ENGLISH.find((item) => item.q.includes(stem));
    assert.ok(question, stem);
    assert.equal(question.options[question.answer], answer, stem);
  }
});

test("English grammar and comprehension answer keys pass an expanded independent spot-check", () => {
  const englishChecks: [string, string][] = [
    ["correct relative clause", "The student who won the debate thanked the team."],
    ["places the modifier clearly", "Walking to the station, Amina noticed the dark clouds."],
    ["By the time the lecture began", "had completed"],
    ["standard formal construction for this contrast", "Despite the delay, the meeting started on time."],
    ["The committee has reached", "its"],
    ["word closest in meaning to 'diligent'", "Hard-working"],
    ["antonym of 'temporary'", "Permanent"],
    ["correct verb: The information", "is"],
    ["Had I known about the delay", "would have left"],
    ["evidence was", "persuasive"],
    ["correct relative pronoun: The student", "who"],
  ];
  for (const [stem, expected] of englishChecks) {
    const question = ENGLISH.find((item) => item.q.includes(stem));
    assert.ok(question, `missing English review item: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
  }

  const passageChecks: [string, string][] = [
    ["library's extended evening hours", "The longer hours made the library more accessible to some students."],
    ["main purpose of adding mulch", "To reduce moisture loss from the soil"],
    ["transport committee collected feedback", "To understand how the existing timings affected students"],
    ["evidence did the committee use to review the trial schedule", "Arrival records and further feedback"],
    ["principle is best illustrated by the committee's approach", "Test a practical change and review evidence before deciding"],
  ];
  for (const [stem, expected] of passageChecks) {
    const question = ENGLISH.find((item) => item.q.includes(stem));
    assert.ok(question, `missing English passage item: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.passage && question.passage.length > 350, stem);
  }
});

test("general-knowledge geography, institutions and dated census keys are internally consistent", () => {
  const checks: [string, string][] = [
    ["largest ocean", "Pacific"],
    ["southern coastline", "Arabian Sea"],
    ["Suez Canal connects the Mediterranean Sea", "Red Sea"],
    ["ocean surrounds Antarctica", "Southern"],
    ["capital of Khyber Pakhtunkhwa", "Peshawar"],
    ["Tirich Mir belongs", "Hindu Kush"],
    ["United Nations come into existence", "1945"],
    ["capital of Türkiye", "Ankara"],
    ["central bank", "State Bank of Pakistan"],
    ["institution formulates and implements monetary policy", "State Bank of Pakistan"],
    ["Consumer Price Index", "Changes in prices paid by consumers for a basket of goods and services"],
    ["fiscal deficit", "Government expenditure exceeds government revenue over a period"],
    ["six bodies are established as the principal organs", "General Assembly, Security Council, ECOSOC, Trusteeship Council, ICJ and Secretariat"],
    ["Security Council have", "15"],
    ["Pakistan become a member of the United Nations", "30 September 1947"],
    ["Strait of Hormuz", "Persian Gulf and Gulf of Oman"],
    ["Bab el-Mandeb Strait", "Gulf of Aden"],
    ["Pakistan and China establish diplomatic relations", "1951"],
    ["SAARC's formal decision-making rule", "Unanimity, with bilateral and contentious issues excluded from deliberations"],
  ];
  for (const [stem, expected] of checks) {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing general-knowledge review item: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
  }

  const census = GK.find((item) => item.q.includes("2023 census") && item.q.includes("Khyber Pakhtunkhwa"));
  assert.ok(census);
  assert.equal(census.options[census.answer], "40,856,097");
  assert.match(census.why, /2023 census report/);
  assert.match(census.why, /not a current estimate/);
  assert.ok(census.sources?.some((source) => source.url.includes("pbs.gov.pk")));
});

test("new verbal and non-verbal reasoning additions have curated answer keys", () => {
  const verbalChecks: [string, string][] = [
    ["3, 7, 15, 31", "63"],
    ["EAST is coded as FBTU", "XFTU"],
    ["A is the father of B. C is the mother of A", "Grandmother"],
    ["1 January is a Monday in a non-leap year", "Thursday"],
    ["Author : Book :: Composer", "Symphony"],
    ["All engineers are graduates", "No engineer is under 18"],
    ["Sara is 8th from the left", "18"],
    ["walks 6 km south, then 8 km east", "10 km"],
    ["comes first in dictionary order: careful", "careful"],
    ["2, 6, 12, 20, 30, 42", "56"],
  ];
  for (const [stem, answer] of verbalChecks) {
    const question = VERBAL.find((item) => item.q.includes(stem));
    assert.ok(question, stem);
    assert.equal(question.options[question.answer], answer, stem);
  }
  const visualChecks: [string, string][] = [
    ["one, two, three and four dots", "5"],
    ["points north-east", "South-east"],
    ["'↗'", "↖"],
    ["5 × 5 × 5 equal cubes", "27"],
    ["folded once along its vertical centre line", "Its width"],
    ["capital letter has horizontal line symmetry", "B"],
    ["top-left, bottom-left, bottom-right, top-right", "Bottom-left"],
    ["3 × 3 grid has all nine cells", "1"],
    ["cut into 5 × 5 × 5 equal cubes. How many small cubes have exactly one painted face", "54"],
    ["rotated 360 degrees around its centre", "Same as its starting orientation"],
    ["A die is shown in two positions", "4"],
    ["In the dot matrix, each row increases", "5"],
  ];
  for (const [stem, answer] of visualChecks) {
    const question = NONVERBAL.find((item) => item.q.includes(stem));
    assert.ok(question, stem);
    assert.equal(question.options[question.answer], answer, stem);
  }
});

test("ICT bank answer keys, explanations, metadata and source references are complete", () => {
  const checks: [string, string][] = [
    ["What does the abbreviation ICT stand for?", "Information and Communication Technology"],
    ["distinguishes computer hardware from software", "Hardware is physical equipment; software is the instructions and programs it runs."],
    ["primary role of a computer's CPU", "To execute instructions and process data"],
    ["best fits RAM", "Temporary working memory used by active programs"],
    ["normally performed by an operating system", "Managing hardware resources, files and running applications"],
    ["designed to retain files", "Solid-state drive (SSD)"],
    ["school connects computers in one building", "LAN"],
    ["main purpose of the Domain Name System", "To translate human-readable domain names into information used to locate internet services"],
    ["what does HTTP define", "Rules for request-and-response communication between web clients and servers"],
    ["additional protection is normally provided", "It protects the connection using TLS, helping provide confidentiality and integrity in transit."],
    ["safest interpretation", "It may be a phishing attempt; verify through the service's official app or website instead of using the link."],
    ["What does multi-factor authentication", "A second or additional type of evidence to verify the user's identity"],
    ["Why should important files be backed up", "A backup can help restore information if the original is lost, damaged or unavailable."],
  ];
  for (const [stem, expected] of checks) {
    const question = ICT.find((item) => item.q.includes(stem));
    assert.ok(question, `missing ICT question: ${stem}`);
    assert.equal(question.options[question.answer], expected, stem);
    assert.ok(question.why.length > 20, stem);
    assert.ok(question.topic && question.difficulty, stem);
  }
  assert.equal(ICT.length, 28);
  assert.ok(ICT.filter((question) => question.sources?.length).length >= 7);
});


test("foundational GK references are mapped to claim-relevant government and primary sources", () => {
  const sourceFor = (stem: string) => {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing GK source-check item: ${stem}`);
    assert.ok(question.sources?.length, `missing GK source: ${stem}`);
    return question.sources;
  };

  assert.ok(sourceFor("capital of Afghanistan")[0].url.includes("icisleri.gov.tr"));
  assert.ok(sourceFor("capital of Türkiye")[0].url.includes("icisleri.gov.tr"));
  assert.ok(sourceFor("capital of Brazil")[0].url.includes("gov.br/g20"));
  assert.ok(sourceFor("largest ocean")[0].url.includes("noaa.gov"));
  assert.ok(sourceFor("Suez Canal connects")[0].url.includes("suezcanal.gov.eg"));
  assert.ok(sourceFor("federal capital")[0].url.includes("mofa.gov.pk"));
  assert.ok(sourceFor("largest in Pakistan by area")[0].url.includes("pakistan.gov.pk/provinces"));
  assert.ok(sourceFor("capital of Khyber Pakhtunkhwa")[0].url.includes("Provincial-Census-Report-2023-KP.pdf"));
  assert.ok(sourceFor("Tirich Mir belongs")[0].url.includes("Provincial-Census-Report-2023-KP.pdf"));
  assert.ok(sourceFor("example of a direct tax")[0].url.includes("FBRREVENUEDIVISIONYEARBOOK2024-25.pdf"));
  assert.ok(sourceFor("Aligarh Movement")[0].url.includes("pakemb.de"));
  for (const stem of ["Simla Deputation", "Muslim League founded in December 1906", "separate electorates for Muslims", "Lucknow Pact of 1916", "Ali Brothers"]) {
    assert.ok(sourceFor(stem).some((source) => source.url.includes("pakhcnewdelhi.org.pk/history")), stem);
  }

  const parliament = sourceFor("Article 50 of Pakistan's Constitution");
  assert.ok(parliament[0].label.includes("consolidated text"));
  assert.ok(parliament[0].url.includes("pakistancode.gov.pk"));
  assert.ok(!parliament[0].label.includes("Article 9"));

  for (const stem of ["right to a fair trial", "Article 14", "guidelines for strengthening relations", "Article 90", "Article 91", "Article 129", "Article 140A", "Article 153", "Article 154", "Article 160", "Article 175"]) {
    const sources = sourceFor(stem);
    assert.ok(sources.some((source) => source.url === "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf"), stem);
    assert.ok(sources.some((source) => source.label.includes("27th Amendment 2025")), stem);
  }

  for (const [index, question] of GK.slice(0, 20).entries()) {
    assert.ok(question.sources?.length, `foundational GK item ${index + 1} lacks a source`);
    assert.ok(question.sources.every((source) => source.label.length > 8 && source.url.startsWith("https://")));
  }
});


test("1937 Congress–League relations question uses neutral wording and focused sources", () => {
  const question = GK.find((item) => item.q.includes("important point of disagreement between the Congress and the Muslim League"));
  assert.ok(question);
  assert.equal(question.options[question.answer], "Disagreements over coalition arrangements and the policies of Congress-led provincial ministries");
  assert.ok(question.why.includes("one factor"));
  assert.ok(question.sources?.some((source) => source.url.includes("tile.loc.gov")));
  assert.ok(question.sources?.some((source) => source.url.includes("cambridge.org")));
});

test("GK institutional and maritime facts retain claim-matched primary-source references", () => {
  const sourceFor = (stem: string) => {
    const question = GK.find((item) => item.q.includes(stem));
    assert.ok(question, `missing source-audit question: ${stem}`);
    assert.ok(question.sources?.length, `missing source reference: ${stem}`);
    return question.sources!.map((source) => source.url);
  };
  const includes = (stem: string, fragment: string) => {
    assert.ok(sourceFor(stem).some((url) => url.includes(fragment)), `${stem}: expected source ${fragment}`);
  };

  includes("Article 25A", "pakistancode.gov.pk/pdffiles/");
  includes("Article 218", "pakistancode.gov.pk/pdffiles/");
  includes("official GDP and national accounts data", "pbs.gov.pk/docs/national-accounts");
  includes("Consumer Price Index", "pbs.gov.pk/price-statistics");
  includes("fiscal deficit", "finance.gov.pk");
  includes("Pakistan Economic Survey", "finance.gov.pk");
  includes("direct tax", "fbr.gov.pk");
  includes("principal organs of the United Nations", "un.org/en/about-us/un-charter/chapter-3");
  includes("main deliberative, policymaking", "un.org/en/about-us/main-bodies");
  includes("Security Council have", "un.org/en/about-us/main-bodies");
  includes("International Court of Justice", "un.org/en/about-us/un-charter/full-text");
  includes("International Monetary Fund", "imf.org");
  includes("World Bank Group", "worldbank.org");
  includes("World Trade Organization", "wto.org");
  includes("Strait of Hormuz", "eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints");
  includes("Strait of Malacca", "eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints");
  includes("Bab el-Mandeb Strait", "eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints");
  includes("Suez Canal connects the Mediterranean Sea", "suezcanal.gov.eg");
  includes("Panama Canal", "pancanal.com");
  includes("Pakistan become a member of the United Nations", "un.org/en/about-us/member-states");
  includes("Pakistan and China establish diplomatic relations", "mofa.gov.pk/china");
  includes("China-Pakistan Economic Corridor", "cpec.gov.pk");
  includes("SAARC's formal decision-making rule", "saarc-sec.org");
  includes("Organisation of Islamic Cooperation", "oic-oci.org");
});


test("new Science and ICT items cite directly relevant primary references", () => {
  const checks: [Mcq[], string, string][] = [
    [SCIENCE, "Why can sound not travel through a perfect vacuum?", "science.nasa.gov/ems/02_anatomy"],
    [ICT, "An email claims to be from a trusted service", "cisa.gov/sites/default/files/2024-09/Secure-Our-World-Phishing-Tip-Sheet.pdf"],
    [ICT, "symbol commonly begins a formula", "support.microsoft.com/en-us/excel/enter-a-formula"],
    [ICT, "spreadsheet cell reference A1", "support.microsoft.com/en-us/excel/create-or-change-a-cell-reference"],
    [ICT, "usual role of a presentation slide deck", "support.microsoft.com/en-us/powerpoint/basic-tasks-for-creating-a-powerpoint-presentation"],
  ];

  for (const [bank, stem, expectedSource] of checks) {
    const question = bank.find((item) => item.q.toLowerCase().includes(stem.toLowerCase()));
    assert.ok(question, `missing source-backed item: ${stem}`);
    assert.ok(
      question.sources?.some((source) => source.url.includes(expectedSource)),
      `${stem}: expected direct source ${expectedSource}`,
    );
  }
});
