import test from "node:test";
import assert from "node:assert/strict";
import {
  COMMAND,
  ENGLISH,
  GPE,
  GK,
  INTERVIEW,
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


test("expanded academic and reasoning banks have broad coverage and no duplicate question stems", () => {
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  assert.equal(all.length, 277);
  const normalized = all.map((question) => question.q.toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
  assert.equal(new Set(normalized).size, normalized.length, "question stems should be unique across MCQ banks");
  for (const [name, questions] of multipleChoiceBanks) {
    assert.ok(questions.length >= 20, name);
  }
});

test("new enriched questions include topic, difficulty and valid reference URLs where supplied", () => {
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  const enriched = all.filter((question) => question.topic || question.difficulty || question.sources);
  assert.equal(enriched.length, 183);
  for (const question of enriched) {
    assert.ok(question.topic && question.topic.length > 2, question.q);
    assert.ok(["foundation", "intermediate", "advanced"].includes(question.difficulty ?? ""), question.q);
    for (const source of question.sources ?? []) {
      assert.ok(source.label.length > 3, question.q);
      assert.ok(source.url.startsWith("https://"), question.q);
    }
  }
  const sourced = enriched.filter((question) => question.sources?.length);
  assert.equal(sourced.length, 53);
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
    ["provincial elections of 1937", "Debates over Congress ministries and Muslim political safeguards"],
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
      source.url.includes("pakemb.de") || source.url.includes("na.gov.pk")
    ), stem);
  }
});

test("new advanced and applied questions have independently checked answer keys", () => {
  const all = multipleChoiceBanks.flatMap(([, questions]) => questions);
  const checks: [string, string][] = [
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

test("expanded English, quantitative aptitude and intelligence banks cover named skills", () => {
  const expected = [
    [ENGLISH, 45, ["Subject-verb agreement", "Articles", "Prepositions", "Active and passive voice", "Reported speech", "Conditionals", "Parts of speech", "Punctuation", "Vocabulary", "Comparison"]],
    [MATHS, 46, ["Percentages", "Fractions", "Unitary method", "Algebra", "Speed, distance and time", "Ratios", "Geometry", "Statistics", "Simple interest", "Work and time", "Probability"]],
    [VERBAL, 49, ["Number series", "Letter series", "Coding and decoding", "Logical deduction", "Alphabetical order", "Blood relations", "Calendar reasoning", "Analogies", "Direction sense"]],
    [NONVERBAL, 40, ["Visual sequences", "Rotation", "Cube reasoning", "Spatial counting", "Paper folding", "Symmetry", "Cube counting", "Position patterns", "Mirror images"]],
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
    ["pass the Indian Independence Act 1947", "18 July 1947"],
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
      source.url.includes("nihcr.edu.pk")
    ), stem);
  }
});
