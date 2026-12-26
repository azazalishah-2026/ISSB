export type Mcq = {
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
  topic?: string;
  difficulty?: "foundation" | "intermediate" | "advanced";
  sources?: { label: string; url: string }[];
};
export type WatItem = { w: string; hint: string };
export type SrtItem = { s: string; teach: string };
export type TatItem = { title: string; scene: string; teach: string };
export type PromptItem = { title: string; prompt: string; teach: string };

export const VERBAL: Mcq[] = [
  { q: "2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "38"], answer: 1, why: "The differences are 4, 6, 8 and 10. The next difference is 12, so the answer is 42." },
  { q: "3, 9, 27, 81, ?", options: ["162", "243", "324", "108"], answer: 1, why: "Each term is multiplied by 3. 81 × 3 = 243." },
  { q: "1, 4, 9, 16, 25, ?", options: ["30", "36", "49", "35"], answer: 1, why: "These are square numbers: 1², 2², 3², 4² and 5². The next is 6² = 36." },
  { q: "8, 11, 16, 23, 32, ?", options: ["43", "41", "45", "39"], answer: 0, why: "The differences are 3, 5, 7 and 9. The next difference is 11; 32 + 11 = 43." },
  { q: "2, 3, 5, 8, 13, ?", options: ["18", "20", "21", "24"], answer: 2, why: "Each term is the sum of the previous two. 8 + 13 = 21." },
  { q: "4, 9, 19, 39, 79, ?", options: ["119", "159", "139", "99"], answer: 1, why: "Multiply by 2 and add 1. 79 × 2 + 1 = 159." },
  { q: "100, 96, 88, 76, 60, ?", options: ["40", "44", "48", "36"], answer: 0, why: "The differences are −4, −8, −12 and −16. The next is −20, giving 40." },
  { q: "7, 14, 28, 56, ?", options: ["84", "112", "108", "96"], answer: 1, why: "Each term is doubled. 56 × 2 = 112." },
  { q: "Book : Read :: Pen : ?", options: ["Ink", "Write", "Paper", "Draw only"], answer: 1, why: "A book is used for reading; a pen is used for writing." },
  { q: "Doctor : Hospital :: Teacher : ?", options: ["Student", "School", "Book", "Exam"], answer: 1, why: "The relationship is a professional and a common workplace." },
  { q: "Fish : Water :: Bird : ?", options: ["Nest", "Air", "Tree", "Sky colour"], answer: 1, why: "The relationship is the environment in which each animal moves." },
  { q: "Brave : Cowardly :: Honest : ?", options: ["Truthful", "Dishonest", "Kind", "Bold"], answer: 1, why: "The second word is the opposite of the first." },
  { q: "Clock : Time :: Thermometer : ?", options: ["Heat", "Temperature", "Weather", "Mercury"], answer: 1, why: "A clock measures time; a thermometer measures temperature." },
  { q: "If each letter moves one position forward, ARMY becomes BSNZ. What does NAVY become?", options: ["OBWZ", "MZUX", "OBXY", "NAWY"], answer: 0, why: "N→O, A→B, V→W and Y→Z." },
  { q: "Which number is not prime?", options: ["3", "5", "9", "11"], answer: 2, why: "9 = 3 × 3, so it has factors other than 1 and itself." },
  { q: "Odd one out: Lahore, Karachi, Quetta, Indus.", options: ["Lahore", "Karachi", "Quetta", "Indus"], answer: 3, why: "The first three are cities; the Indus is a river." },
  { q: "You face north, turn right, turn right again, then turn left. Which direction are you facing?", options: ["North", "East", "South", "West"], answer: 1, why: "North → East → South → East." },
  { q: "A person travels 3 km north and then 4 km east. What is the straight-line distance from the starting point?", options: ["7 km", "5 km", "12 km", "1 km"], answer: 1, why: "The route forms a 3–4–5 right triangle." },
  { q: "If A = 1, B = 2, C = 3 and so on, what is the code for PAK?", options: ["16-1-11", "15-1-11", "16-2-11", "17-1-10"], answer: 0, why: "P is the 16th letter, A is 1 and K is 11." },
  { q: "What is the average of 10, 20 and 30?", options: ["15", "20", "25", "30"], answer: 1, why: "(10 + 20 + 30) ÷ 3 = 20." },
  { q: "5, 10, 20, 40, ?", options: ["60","70","80","100"], answer: 2, why: "Each term is doubled: 40 × 2 = 80.", topic: "Number series", difficulty: "foundation" },
  { q: "2, 5, 11, 23, 47, ?", options: ["94","95","96","97"], answer: 1, why: "Each term is multiplied by 2 and then increased by 1: 47 × 2 + 1 = 95.", topic: "Number series", difficulty: "intermediate" },
  { q: "A, C, F, J, O, ?", options: ["T","U","V","W"], answer: 1, why: "The letter gaps increase by one: +2, +3, +4, +5, then +6. O + 6 = U.", topic: "Letter series", difficulty: "intermediate" },
  { q: "14, 17, 23, 32, 44, ?", options: ["56","57","58","59"], answer: 3, why: "The differences are +3, +6, +9 and +12. The next difference is +15, giving 59.", topic: "Number series", difficulty: "intermediate" },
  { q: "All squares are rectangles. All rectangles have four sides. Which statement must be true?", options: ["All four-sided shapes are squares","Every square has four sides","Every rectangle is a square","No square is a rectangle"], answer: 1, why: "The two statements together mean every square is a rectangle with four sides.", topic: "Logical deduction", difficulty: "foundation" },
  { q: "If the day after tomorrow is Friday, what day is today?", options: ["Monday","Tuesday","Wednesday","Thursday"], answer: 2, why: "If the day after tomorrow is Friday, tomorrow is Thursday and today is Wednesday.", topic: "Calendar reasoning", difficulty: "foundation" },
  { q: "A is taller than B. C is taller than A. D is shorter than B. Who is the tallest?", options: ["A","B","C","D"], answer: 2, why: "C is taller than A, and A is taller than B; D is shorter than B. Therefore C is tallest.", topic: "Ordering", difficulty: "foundation" },
  { q: "A bus leaves every 15 minutes. One bus leaves at 10:00 a.m. At what time does the fourth bus leave, counting the 10:00 bus as the first?", options: ["10:30 a.m.","10:45 a.m.","11:00 a.m.","11:15 a.m."], answer: 1, why: "The departures are 10:00, 10:15, 10:30 and 10:45. The fourth is 10:45.", topic: "Time reasoning", difficulty: "intermediate" },
];

export const NONVERBAL: Mcq[] = [
  { q: "A sequence adds one side each time: triangle, square, pentagon, hexagon. What comes next?", options: ["Circle", "Heptagon", "Octagon", "Rectangle"], answer: 1, why: "The number of sides increases from 3 to 4, 5 and 6. The next has 7 sides." },
  { q: "An arrow sequence points up, right, down, left. What is the next direction?", options: ["Right", "Up", "Down", "Left"], answer: 1, why: "The arrow rotates 90 degrees clockwise at each step." },
  { q: "A square is rotated 45 degrees. Which description is most accurate?", options: ["It becomes a circle", "It may look like a diamond", "It becomes a triangle", "It loses a side"], answer: 1, why: "The shape remains a square but its orientation changes." },
  { q: "A shape is reflected in a vertical mirror. What changes?", options: ["Top and bottom only", "Left and right orientation", "Its number of sides", "Its colour necessarily"], answer: 1, why: "A vertical mirror reverses left and right." },
  { q: "A fully painted 3 × 3 × 3 cube is cut into 27 equal small cubes. How many have exactly three painted faces?", options: ["6", "8", "12", "1"], answer: 1, why: "Only the eight corner cubes have three outside faces." },
  { q: "A paper is folded once in half and one hole is punched away from the fold. How many holes appear when it is opened?", options: ["1", "2", "3", "4"], answer: 1, why: "One fold creates two layers, so the punch passes through two layers." },
  { q: "A person facing you raises their own right hand. On which side of your view does that hand appear?", options: ["Your right", "Your left", "Directly above", "It cannot be determined"], answer: 1, why: "The other person's right is on your left when you face them." },
  { q: "Which item is different: circle, ellipse, oval, triangle?", options: ["Circle", "Ellipse", "Oval", "Triangle"], answer: 3, why: "The first three have curved boundaries; a triangle has straight sides." },
  { q: "A sequence alternates a black circle and a white square. What should follow a white square?", options: ["Black circle", "White circle", "Black square", "Triangle"], answer: 0, why: "The two shapes alternate in a fixed order." },
  { q: "A line of four equally spaced points is labelled A, B, C and D. How many intervals are there from B to D?", options: ["1", "2", "3", "4"], answer: 1, why: "B to C is one interval and C to D is another." },
  { q: "A clock face is rotated 90 degrees clockwise without changing the time. Where does the 12 mark move?", options: ["Right", "Left", "Bottom", "It stays at the top"], answer: 0, why: "The top of the dial rotates to the right." },
  { q: "Which pair shows the same relationship as wheel : rotate?", options: ["Door : swing", "Book : read", "Lamp : light", "Pen : ink"], answer: 0, why: "Both describe the movement associated with the object." },
  { q: "A cube is painted on all outer faces and cut into 4 × 4 × 4 equal cubes. How many small cubes have exactly two painted faces?", options: ["12","16","24","32"], answer: 2, why: "Exactly two painted faces occur on edge cubes excluding corners. There are 12 edges, with 4 − 2 = 2 such cubes per edge: 24.", topic: "Spatial reasoning", difficulty: "advanced" },
  { q: "A sheet is folded in half twice. One hole is punched through all layers, away from the folds. How many holes appear when fully unfolded?", options: ["2","3","4","8"], answer: 2, why: "Two folds create four layers. A punch through all layers makes four corresponding holes.", topic: "Paper folding", difficulty: "intermediate" },
  { q: "A shape is rotated 180 degrees. Which property must remain unchanged?", options: ["Its orientation","Its position on the page","Its size and shape","The direction it points"], answer: 2, why: "Rotation changes orientation and position, but preserves size and shape.", topic: "Rotation", difficulty: "foundation" },
  { q: "A vertical mirror is placed beside an arrow pointing to the right. Which way does its mirror image point?", options: ["Right","Left","Up","Down"], answer: 1, why: "Reflection across a vertical mirror reverses the left-right direction.", topic: "Mirror images", difficulty: "foundation" },
  { q: "A pattern adds one side at each step: square, pentagon, hexagon, heptagon. What is next?", options: ["Octagon","Nonagon","Decagon","Triangle"], answer: 0, why: "The number of sides increases by one, so the next shape has eight sides: an octagon.", topic: "Visual sequences", difficulty: "foundation" },
  { q: "A rectangle is turned one quarter-turn clockwise. What happens to its longer side?", options: ["It becomes shorter in length","It points in a new direction but keeps its length","It disappears","It becomes curved"], answer: 1, why: "Rotation changes the direction of a side, not its length.", topic: "Rotation", difficulty: "foundation" },
  { q: "A sequence of arrows turns 90 degrees clockwise each step: up, right, down, left. Which arrow is fifth?", options: ["Up","Right","Down","Left"], answer: 0, why: "After four quarter-turns the sequence returns to up.", topic: "Direction patterns", difficulty: "foundation" },
  { q: "A large cube is made from 27 equal small cubes. How many small cubes are completely hidden inside, with no outer face exposed?", options: ["0","1","6","8"], answer: 1, why: "In a 3 × 3 × 3 cube, only the central cube has no exposed outer face.", topic: "Cube counting", difficulty: "intermediate" },
];

export const GK: Mcq[] = [
  { q: "What is the capital of Afghanistan?", options: ["Kabul", "Herat", "Kandahar", "Mazar-i-Sharif"], answer: 0, why: "Kabul is the capital of Afghanistan." },
  { q: "What is the capital of Türkiye?", options: ["Istanbul", "Ankara", "Izmir", "Bursa"], answer: 1, why: "Ankara is the capital; Istanbul is the largest city." },
  { q: "What is the capital of Australia?", options: ["Sydney", "Canberra", "Melbourne", "Perth"], answer: 1, why: "Canberra is Australia's capital." },
  { q: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: 2, why: "Ottawa is the national capital." },
  { q: "What is the capital of Brazil?", options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], answer: 2, why: "Brasília became Brazil's capital in 1960." },
  { q: "Which city is the capital of Saudi Arabia?", options: ["Jeddah", "Riyadh", "Makkah", "Dammam"], answer: 1, why: "Riyadh is the capital of Saudi Arabia." },
  { q: "What is the capital of Japan?", options: ["Kyoto", "Osaka", "Tokyo", "Nagoya"], answer: 2, why: "Tokyo is Japan's capital." },
  { q: "What is the capital of Germany?", options: ["Munich", "Hamburg", "Frankfurt", "Berlin"], answer: 3, why: "Berlin is Germany's capital." },
  { q: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2, why: "The Pacific is the largest ocean by area." },
  { q: "Which sea lies along Pakistan's southern coastline?", options: ["Red Sea", "Arabian Sea", "Baltic Sea", "Black Sea"], answer: 1, why: "Pakistan's southern coastline is on the Arabian Sea." },
  { q: "The Suez Canal connects the Mediterranean Sea with the:", options: ["Black Sea", "Red Sea", "Arabian Sea", "Baltic Sea"], answer: 1, why: "The Suez Canal links the Mediterranean Sea and the Red Sea." },
  { q: "Which ocean surrounds Antarctica?", options: ["Arctic", "Southern", "Indian", "Atlantic"], answer: 1, why: "The Southern Ocean surrounds Antarctica." },
  { q: "What is Pakistan's federal capital?", options: ["Karachi", "Lahore", "Islamabad", "Peshawar"], answer: 2, why: "Islamabad is Pakistan's federal capital." },
  { q: "Which province is the largest in Pakistan by area?", options: ["Punjab", "Sindh", "Balochistan", "Khyber Pakhtunkhwa"], answer: 2, why: "Balochistan is Pakistan's largest province by area." },
  { q: "What is the capital of Khyber Pakhtunkhwa?", options: ["Swat", "Peshawar", "Mardan", "Abbottabad"], answer: 1, why: "Peshawar is the provincial capital." },
  { q: "Tirich Mir belongs to which mountain range?", options: ["Himalaya", "Karakoram", "Hindu Kush", "Salt Range"], answer: 2, why: "Tirich Mir is the highest peak of the Hindu Kush." },
  { q: "In which year did the United Nations come into existence?", options: ["1919", "1939", "1945", "1955"], answer: 2, why: "The UN Charter entered into force on 24 October 1945." },
  { q: "Which organisation is primarily concerned with international public health?", options: ["WHO", "WTO", "ILO", "UNESCO"], answer: 0, why: "The World Health Organization leads international public-health work." },
  { q: "What does GDP stand for?", options: ["General Development Plan", "Gross Domestic Product", "Global Debt Policy", "Government Distribution Process"], answer: 1, why: "GDP means Gross Domestic Product." },
  { q: "Which is a renewable energy source?", options: ["Coal", "Petroleum", "Wind", "Natural gas"], answer: 2, why: "Wind is naturally replenished and is renewable." },
  { q: "Under Article 50 of Pakistan's Constitution, Parliament consists of the President and which two Houses?", options: ["National Assembly and Senate","Senate and Supreme Court","National Assembly and Cabinet","Provincial Assemblies and Senate"], answer: 0, why: "Article 50 defines Majlis-e-Shoora (Parliament) as consisting of the President, National Assembly and Senate.", topic: "Pakistan civics", difficulty: "intermediate", sources: [{"label":"Constitution of Pakistan, Article 50","url":"https://kpst.gov.pk/wp-content/uploads/2022/02/Constitution-of-Pakistan-1973.pdf"}] },
  { q: "According to Pakistan's 2023 census, what was the recorded population of Khyber Pakhtunkhwa?", options: ["35,501,964","40,856,097","55,696,147","127,688,922"], answer: 1, why: "The Pakistan Bureau of Statistics 2023 census report records Khyber Pakhtunkhwa's population as 40,856,097. This is a dated census figure, not a current estimate.", topic: "Pakistan demographics", difficulty: "advanced", sources: [{"label":"Pakistan Bureau of Statistics — Census 2023","url":"https://www.pbs.gov.pk/wp-content/uploads/2020/07/National-Census-Report-2023.pdf"}] },
  { q: "Which mountain is identified by the KP Census Report as the highest peak of the Hindu Kush in Pakistan?", options: ["K2","Nanga Parbat","Tirich Mir","Rakaposhi"], answer: 2, why: "The KP Census Report identifies Tirich Mir in Chitral District as the highest mountain of the Hindu Kush in Pakistan.", topic: "Khyber Pakhtunkhwa geography", difficulty: "intermediate", sources: [{"label":"PBS — Provincial Census Report 2023, Khyber Pakhtunkhwa","url":"https://pbs.gov.pk/wp-content/uploads/2020/07/Provincial-Census-Report-2023-KP.pdf"}] },
  { q: "What is the height of K2 stated in Pakistan's official tourism information?", options: ["7,690 metres","8,047 metres","8,611 metres","8,848 metres"], answer: 2, why: "Pakistan's tourism information lists K2 at 8,611 metres above sea level.", topic: "Pakistan geography", difficulty: "intermediate", sources: [{"label":"Government of Pakistan — Pakistan Tourism","url":"https://tourism.gov.pk/pakistan.html"}] },
  { q: "Which river is identified by Pakistan's census geography profile as the country's longest river?", options: ["Jhelum","Chenab","Indus","Ravi"], answer: 2, why: "The Pakistan Bureau of Statistics geography profile identifies the Indus as the longest river in Pakistan.", topic: "Pakistan geography", difficulty: "foundation", sources: [{"label":"Pakistan Bureau of Statistics — National Census Report","url":"https://www.pbs.gov.pk/wp-content/uploads/2020/07/NCR-Pakistan.pdf"}] },
  { q: "Which province is the largest in Pakistan by land area, according to the Government of Pakistan's provincial overview?", options: ["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan"], answer: 3, why: "The Government of Pakistan describes Balochistan as the largest province in terms of land area.", topic: "Pakistan geography", difficulty: "foundation", sources: [{"label":"Government of Pakistan — Provinces","url":"https://pakistan.gov.pk/provinces"}] },
  { q: "Which organisation conducted Pakistan's 7th Population and Housing Census in 2023?", options: ["State Bank of Pakistan","Pakistan Bureau of Statistics","Election Commission of Pakistan","National Highway Authority"], answer: 1, why: "The 2023 Population and Housing Census was conducted by the Pakistan Bureau of Statistics.", topic: "Pakistan institutions", difficulty: "foundation", sources: [{"label":"Pakistan Bureau of Statistics — Census 2023","url":"https://census23.pbos.gov.pk/"}] },
  { q: "Which geographic region of Khyber Pakhtunkhwa includes the Hindu Kush mountains and Chitral District?", options: ["The northern mountainous region","The southern coastal plain","The Thar Desert","The central delta"], answer: 0, why: "The KP Census Report describes the province's northern mountainous region as including the Hindu Kush and Chitral.", topic: "Khyber Pakhtunkhwa geography", difficulty: "intermediate", sources: [{"label":"PBS — Provincial Census Report 2023, Khyber Pakhtunkhwa","url":"https://pbs.gov.pk/wp-content/uploads/2020/07/Provincial-Census-Report-2023-KP.pdf"}] },
];

export const ENGLISH: Mcq[] = [
  { q: "Choose the correct sentence.", options: ["She go to school.", "She goes to school.", "She going to school.", "She gone to school."], answer: 1, why: "The singular subject 'she' takes 'goes' in the simple present." },
  { q: "Choose the correct article: He is ___ honest person.", options: ["a", "an", "the", "no article"], answer: 1, why: "The word 'honest' begins with a vowel sound, so 'an' is used." },
  { q: "Choose the correct past tense: They ___ the museum yesterday.", options: ["visit", "visits", "visited", "visiting"], answer: 2, why: "'Yesterday' indicates the simple past tense." },
  { q: "Choose the synonym of 'concise'.", options: ["Brief", "Confusing", "Lengthy", "Unrelated"], answer: 0, why: "Concise means brief and clear." },
  { q: "Choose the antonym of 'scarce'.", options: ["Rare", "Limited", "Abundant", "Insufficient"], answer: 2, why: "Abundant means plentiful, the opposite of scarce." },
  { q: "Choose the correct preposition: The meeting begins ___ 9 a.m.", options: ["in", "on", "at", "by"], answer: 2, why: "Use 'at' with a specific clock time." },
  { q: "Choose the correct verb: Each of the students ___ a notebook.", options: ["have", "has", "are having", "were"], answer: 1, why: "'Each' is grammatically singular and takes 'has'." },
  { q: "What is the plural of 'analysis'?", options: ["Analysises", "Analysises'", "Analyses", "Analysis"], answer: 2, why: "The plural form is 'analyses'." },
  { q: "Choose the correctly punctuated sentence.", options: ["Lets eat, students.", "Let's eat students.", "Let's eat, students.", "Lets' eat students."], answer: 2, why: "The apostrophe in 'Let's' and the comma of direct address are both needed." },
  { q: "Choose the best meaning of 'reluctant'.", options: ["Unwilling or hesitant", "Very excited", "Completely certain", "Extremely fast"], answer: 0, why: "Reluctant means unwilling or hesitant." },
  { q: "Choose the correct passive form: The team completed the project.", options: ["The project completed the team.", "The project was completed by the team.", "The project is complete the team.", "The team was completed."], answer: 1, why: "The object becomes the subject; use 'was completed'." },
  { q: "Which sentence uses a semicolon correctly?", options: ["I was tired; I finished the report.", "I; was tired I finished.", "I was; tired the report.", "I was tired I; finished the report."], answer: 0, why: "A semicolon can connect two closely related independent clauses." },
  { q: "Choose the correct comparative form of 'good'.", options: ["Gooder", "More good", "Better", "Best"], answer: 2, why: "'Better' is the comparative form of 'good'." },
  { q: "In the sentence 'The river flows quietly', which word is the adverb?", options: ["River", "Flows", "Quietly", "The"], answer: 2, why: "'Quietly' describes how the river flows." },
  { q: "Choose the correct reported speech: He said, 'I am ready.'", options: ["He said that he was ready.", "He said he is ready yesterday.", "He said that I am ready.", "He says he was ready."], answer: 0, why: "In reported speech with a past reporting verb, 'am' normally changes to 'was'." },
  { q: "Choose the correct verb: Neither of the two answers ___ correct.", options: ["are","were","is","have"], answer: 2, why: "Neither is treated as singular in this sentence, so it takes 'is'.", topic: "Subject-verb agreement", difficulty: "intermediate" },
  { q: "Choose the correct conditional sentence.", options: ["If I had known, I would have called.","If I knew, I will have called.","If I have known, I would called.","If I had knew, I called."], answer: 0, why: "The third conditional uses 'if + past perfect' and 'would have + past participle'.", topic: "Conditionals", difficulty: "advanced" },
  { q: "Choose the correct completion: Despite ___ tired, she completed the assignment.", options: ["be","being","was","been"], answer: 1, why: "The preposition 'despite' is followed by a noun or gerund phrase; 'being tired' is correct.", topic: "Gerunds and prepositions", difficulty: "intermediate" },
  { q: "Which sentence uses the apostrophe correctly?", options: ["The students books are here.","The student's books are here. (one student)","The students's books are here.","The students book's are here."], answer: 1, why: "A singular possessive noun takes apostrophe + s: student's books.", topic: "Punctuation", difficulty: "foundation" },
  { q: "Choose the word closest in meaning to 'meticulous'.", options: ["Careless","Very careful and precise","Impatient","Uncertain"], answer: 1, why: "Meticulous means showing great attention to detail.", topic: "Vocabulary", difficulty: "intermediate" },
  { q: "Choose the antonym of 'expand'.", options: ["Enlarge","Extend","Contract","Increase"], answer: 2, why: "Contract means to become smaller, the opposite of expand.", topic: "Vocabulary", difficulty: "foundation" },
  { q: "Choose the correct reported speech: Sara said, 'I have finished my work.'", options: ["Sara said that she has finished her work.","Sara said that she had finished her work.","Sara says she finished my work.","Sara said that I had finished her work."], answer: 1, why: "With a past reporting verb, present perfect commonly shifts to past perfect in reported speech.", topic: "Reported speech", difficulty: "advanced" },
  { q: "Which sentence is grammatically correct?", options: ["Each student must bring their notebook are.","Each of the students have a notebook.","Every student must bring a notebook.","Every students must bring notebook."], answer: 2, why: "'Every student' is singular and the sentence uses a complete, correctly formed verb phrase.", topic: "Sentence structure", difficulty: "foundation" },
];

export const MATHS: Mcq[] = [
  { q: "What is 25% of 240?", options: ["40", "50", "60", "80"], answer: 2, why: "25% is one quarter; 240 ÷ 4 = 60." },
  { q: "What is the average of 12, 18 and 24?", options: ["16", "18", "20", "22"], answer: 1, why: "(12 + 18 + 24) ÷ 3 = 18." },
  { q: "A vehicle travels 120 km in 2 hours. What is its average speed?", options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"], answer: 2, why: "Speed = distance ÷ time = 120 ÷ 2 = 60 km/h." },
  { q: "Simplify the ratio 12:18.", options: ["2:3", "3:2", "4:5", "6:8"], answer: 0, why: "Divide both terms by 6 to obtain 2:3." },
  { q: "If 5 notebooks cost 500 rupees, what is the cost of one notebook?", options: ["50", "75", "100", "125"], answer: 2, why: "500 ÷ 5 = 100 rupees." },
  { q: "What is 15% of 200?", options: ["15", "20", "30", "45"], answer: 2, why: "0.15 × 200 = 30." },
  { q: "Solve: 3x + 5 = 20.", options: ["3", "5", "7", "15"], answer: 1, why: "Subtract 5 to get 3x = 15; divide by 3 to get x = 5." },
  { q: "What is the perimeter of a rectangle with length 8 cm and width 5 cm?", options: ["13 cm", "26 cm", "40 cm", "80 cm"], answer: 1, why: "Perimeter = 2 × (8 + 5) = 26 cm." },
  { q: "What is the area of a triangle with base 10 cm and height 6 cm?", options: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], answer: 1, why: "Area = ½ × base × height = 30 cm²." },
  { q: "Find the simple interest on 1,000 rupees at 5% per year for 2 years.", options: ["50", "75", "100", "150"], answer: 2, why: "Interest = 1,000 × 0.05 × 2 = 100 rupees." },
  { q: "A car travels 150 km in 3 hours. What is its average speed?", options: ["30 km/h", "40 km/h", "50 km/h", "60 km/h"], answer: 2, why: "150 ÷ 3 = 50 km/h." },
  { q: "What is 3/4 expressed as a percentage?", options: ["25%", "50%", "75%", "80%"], answer: 2, why: "3 ÷ 4 = 0.75, which is 75%." },
  { q: "Two angles of a triangle are 50° and 60°. What is the third angle?", options: ["60°", "70°", "80°", "90°"], answer: 1, why: "Angles in a triangle total 180°; 180 − 110 = 70°." },
  { q: "What is the least common multiple of 4 and 6?", options: ["8", "10", "12", "24"], answer: 2, why: "12 is the smallest positive number divisible by both 4 and 6." },
  { q: "A value increases from 80 to 100. What is the percentage increase?", options: ["20%", "25%", "30%", "40%"], answer: 1, why: "The increase is 20; 20 ÷ 80 × 100 = 25%." },
  { q: "A number is increased by 20% and becomes 180. What was the original number?", options: ["140","150","160","165"], answer: 1, why: "If x × 1.20 = 180, then x = 180 ÷ 1.20 = 150.", topic: "Percentages", difficulty: "intermediate" },
  { q: "A class has 18 boys and 12 girls. What fraction of the class are girls?", options: ["2/5","3/5","1/3","2/3"], answer: 0, why: "There are 30 learners; 12/30 simplifies to 2/5.", topic: "Fractions and ratios", difficulty: "foundation" },
  { q: "If 6 workers complete a task in 8 days at the same rate, how many worker-days does the task require?", options: ["14","24","48","56"], answer: 2, why: "Total work at a constant rate is 6 × 8 = 48 worker-days.", topic: "Rates", difficulty: "intermediate" },
  { q: "Solve: 2(x − 3) = 14.", options: ["4","7","10","11"], answer: 3, why: "Divide by 2: x − 3 = 7. Add 3: x = 10. Wait: the correct value is 10.", topic: "Algebra", difficulty: "foundation" },
  { q: "A shop reduces a 800-rupee item by 15%. What is the sale price?", options: ["660 rupees","680 rupees","700 rupees","720 rupees"], answer: 0, why: "15% of 800 is 120. The sale price is 800 − 120 = 680 rupees. Correct option: 680 rupees.", topic: "Percentages", difficulty: "foundation" },
  { q: "What is the median of 3, 7, 8, 12 and 20?", options: ["7","8","10","12"], answer: 1, why: "The median is the middle value in the ordered list, which is 8.", topic: "Statistics", difficulty: "foundation" },
  { q: "A train covers 210 km in 3.5 hours. What is its average speed?", options: ["50 km/h","55 km/h","60 km/h","65 km/h"], answer: 2, why: "Average speed = distance ÷ time = 210 ÷ 3.5 = 60 km/h.", topic: "Speed, distance and time", difficulty: "intermediate" },
  { q: "The angles of a quadrilateral add up to:", options: ["180°","270°","360°","540°"], answer: 2, why: "The interior angles of any simple quadrilateral total 360°.", topic: "Geometry", difficulty: "foundation" },
];

export const SCIENCE: Mcq[] = [
  { q: "What is the SI unit of force?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1, why: "Force is measured in newtons." },
  { q: "Which gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, why: "Plants use carbon dioxide and water to produce sugars during photosynthesis." },
  { q: "Which organ pumps blood through the human body?", options: ["Lungs", "Liver", "Heart", "Kidney"], answer: 2, why: "The heart pumps blood through the circulatory system." },
  { q: "What is the chemical symbol for water?", options: ["CO₂", "H₂O", "O₂", "NaCl"], answer: 1, why: "A water molecule contains two hydrogen atoms and one oxygen atom." },
  { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: 1, why: "Iron-rich dust gives Mars its reddish appearance." },
  { q: "Which part of a plant mainly absorbs water from soil?", options: ["Flower", "Leaf", "Root", "Fruit"], answer: 2, why: "Roots absorb water and minerals from the soil." },
  { q: "What is the approximate speed of light in a vacuum?", options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "300 m/s"], answer: 1, why: "The speed of light in a vacuum is approximately 300 million metres per second." },
  { q: "Which state of matter has a fixed volume but no fixed shape?", options: ["Solid", "Liquid", "Gas", "Plasma only"], answer: 1, why: "A liquid takes the shape of its container while keeping nearly fixed volume." },
  { q: "Which vitamin can the human body produce in the skin with suitable sunlight exposure?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], answer: 3, why: "Sunlight helps the skin produce vitamin D." },
  { q: "What is the centre of an atom called?", options: ["Electron cloud", "Nucleus", "Cell wall", "Molecule"], answer: 1, why: "The nucleus contains protons and neutrons." },
  { q: "Which instrument measures atmospheric pressure?", options: ["Thermometer", "Barometer", "Hygrometer", "Ammeter"], answer: 1, why: "A barometer measures atmospheric pressure." },
  { q: "Which of the following is a renewable energy source?", options: ["Coal", "Oil", "Solar energy", "Natural gas"], answer: 2, why: "Solar energy comes from sunlight and is renewable." },
  { q: "Which organelle is commonly called the powerhouse of the cell because it produces much of the cell's usable energy?", options: ["Nucleus","Mitochondrion","Ribosome","Cell wall"], answer: 1, why: "Mitochondria produce most of the ATP used by many eukaryotic cells.", topic: "Biology", difficulty: "foundation" },
  { q: "What is the approximate pH of a neutral aqueous solution at 25°C?", options: ["0","5","7","14"], answer: 2, why: "At 25°C, a neutral aqueous solution has pH 7.", topic: "Chemistry", difficulty: "foundation" },
  { q: "Why can sound not travel through a perfect vacuum?", options: ["It moves too slowly","It requires a material medium","It is always absorbed by light","Vacuum has too much pressure"], answer: 1, why: "Sound is a mechanical wave and needs particles in a medium to transmit vibrations.", topic: "Physics: waves", difficulty: "foundation" },
  { q: "What happens to the total resistance when identical resistors are connected in series?", options: ["It is less than each resistor","It equals the smallest resistor","Their resistances add together","It becomes zero"], answer: 2, why: "For resistors in series, total resistance is the sum of individual resistances.", topic: "Physics: electricity", difficulty: "intermediate" },
  { q: "Which blood cells primarily transport oxygen using haemoglobin?", options: ["Red blood cells","White blood cells","Platelets","Plasma proteins"], answer: 0, why: "Red blood cells contain haemoglobin, which binds and transports oxygen.", topic: "Biology: human body", difficulty: "foundation" },
  { q: "Which subatomic particle has a negative electric charge?", options: ["Proton","Neutron","Electron","Nucleus"], answer: 2, why: "An electron carries a negative elementary electric charge.", topic: "Physics: atoms", difficulty: "foundation" },
  { q: "Which process changes liquid water into water vapour from the surface of a liquid?", options: ["Condensation","Evaporation","Freezing","Deposition"], answer: 1, why: "Evaporation is the surface change from liquid to gas.", topic: "Earth science", difficulty: "foundation" },
  { q: "Which type of energy is stored in a stretched elastic band?", options: ["Chemical energy","Elastic potential energy","Nuclear energy","Sound energy"], answer: 1, why: "A stretched elastic object stores elastic potential energy.", topic: "Physics: energy", difficulty: "intermediate" },
];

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
  "verbal", "nonverbal", "gk", "english", "maths", "science",
  "wat", "tat", "srt", "sct", "interview", "lecturette", "gpe", "command", "mock",
] as const;
export type Kind = (typeof KINDS)[number];
