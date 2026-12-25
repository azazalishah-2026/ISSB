export type KnowledgeQuestion = {
  question: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
};

export type KnowledgeTopic = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  facts: { term: string; detail: string }[];
  questions: KnowledgeQuestion[];
};

/** Original reference notes and questions. Changing facts are intentionally kept out of static banks. */
export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    slug: "countries-capitals", title: "Countries & capitals", category: "World knowledge",
    summary: "Common countries grouped by region. A few countries have more than one capital function; those notes are labelled.",
    facts: [
      { term: "Pakistan", detail: "Islamabad — South Asia." }, { term: "Afghanistan", detail: "Kabul — South Asia." },
      { term: "Bangladesh", detail: "Dhaka — South Asia." }, { term: "Bhutan", detail: "Thimphu — South Asia." },
      { term: "India", detail: "New Delhi — South Asia." }, { term: "Maldives", detail: "Malé — South Asia." },
      { term: "Nepal", detail: "Kathmandu — South Asia." }, { term: "Sri Lanka", detail: "Sri Jayawardenepura Kotte is the legislative capital; Colombo is the commercial centre." },
      { term: "China", detail: "Beijing — East Asia." }, { term: "Japan", detail: "Tokyo — East Asia." },
      { term: "South Korea", detail: "Seoul — East Asia." }, { term: "North Korea", detail: "Pyongyang — East Asia." },
      { term: "Mongolia", detail: "Ulaanbaatar — East Asia." }, { term: "Thailand", detail: "Bangkok — Southeast Asia." },
      { term: "Malaysia", detail: "Kuala Lumpur is the national capital; Putrajaya is the federal administrative centre." },
      { term: "Singapore", detail: "Singapore — city-state in Southeast Asia." }, { term: "Vietnam", detail: "Hanoi — Southeast Asia." },
      { term: "Indonesia", detail: "Jakarta is the long-standing capital; transition arrangements to Nusantara are evolving, so verify current official status." },
      { term: "Philippines", detail: "Manila — Southeast Asia." }, { term: "Saudi Arabia", detail: "Riyadh — Middle East." },
      { term: "United Arab Emirates", detail: "Abu Dhabi — Middle East." }, { term: "Qatar", detail: "Doha — Middle East." },
      { term: "Kuwait", detail: "Kuwait City — Middle East." }, { term: "Oman", detail: "Muscat — Middle East." },
      { term: "Iran", detail: "Tehran — Middle East." }, { term: "Iraq", detail: "Baghdad — Middle East." },
      { term: "Türkiye", detail: "Ankara — transcontinental country." }, { term: "Jordan", detail: "Amman — Middle East." },
      { term: "Egypt", detail: "Cairo — North Africa." }, { term: "Nigeria", detail: "Abuja — West Africa." },
      { term: "Kenya", detail: "Nairobi — East Africa." }, { term: "Ethiopia", detail: "Addis Ababa — East Africa." },
      { term: "South Africa", detail: "Pretoria is the executive capital; Cape Town is legislative and Bloemfontein is traditionally judicial." },
      { term: "United Kingdom", detail: "London — Europe." }, { term: "France", detail: "Paris — Europe." },
      { term: "Germany", detail: "Berlin — Europe." }, { term: "Italy", detail: "Rome — Europe." },
      { term: "Spain", detail: "Madrid — Europe." }, { term: "Portugal", detail: "Lisbon — Europe." },
      { term: "Russia", detail: "Moscow — Europe and Asia." }, { term: "United States", detail: "Washington, D.C. — North America." },
      { term: "Canada", detail: "Ottawa — North America." }, { term: "Mexico", detail: "Mexico City — North America." },
      { term: "Brazil", detail: "Brasília — South America." }, { term: "Argentina", detail: "Buenos Aires — South America." },
      { term: "Chile", detail: "Santiago — South America." }, { term: "Australia", detail: "Canberra — Oceania." },
      { term: "New Zealand", detail: "Wellington — Oceania." },
    ],
    questions: [
      { question: "What is the capital of Afghanistan?", options: ["Kabul", "Herat", "Kandahar", "Mazar-i-Sharif"], answer: 0, explanation: "Kabul is Afghanistan's capital." },
      { question: "What is the capital of Türkiye?", options: ["Istanbul", "Ankara", "Izmir", "Bursa"], answer: 1, explanation: "Ankara is the capital; Istanbul is the largest city." },
      { question: "What is the capital of Australia?", options: ["Sydney", "Canberra", "Melbourne", "Perth"], answer: 1, explanation: "Canberra is Australia's capital." },
      { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: 2, explanation: "Ottawa is the national capital." },
      { question: "What is the capital of Brazil?", options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], answer: 2, explanation: "Brasília became the capital in 1960." },
      { question: "Which city is the capital of Saudi Arabia?", options: ["Jeddah", "Riyadh", "Makkah", "Dammam"], answer: 1, explanation: "Riyadh is the capital." },
      { question: "What is the capital of Japan?", options: ["Kyoto", "Osaka", "Tokyo", "Nagoya"], answer: 2, explanation: "Tokyo is Japan's capital." },
      { question: "What is the capital of Germany?", options: ["Munich", "Hamburg", "Frankfurt", "Berlin"], answer: 3, explanation: "Berlin is the capital." },
    ],
  },
  {
    slug: "oceans-seas", title: "Oceans, seas & waterways", category: "World knowledge",
    summary: "Learn the five oceans, important seas, straits and canals, including connections to Pakistan's region.",
    facts: [
      { term: "Pacific Ocean", detail: "Largest ocean by area." }, { term: "Atlantic Ocean", detail: "Second-largest ocean by area." },
      { term: "Indian Ocean", detail: "Ocean south of Asia; Pakistan's coastline faces the Arabian Sea, part of the Indian Ocean." },
      { term: "Southern Ocean", detail: "Ocean surrounding Antarctica." }, { term: "Arctic Ocean", detail: "Smallest and shallowest of the five commonly recognised oceans." },
      { term: "Arabian Sea", detail: "Northwestern part of the Indian Ocean, south of Pakistan." },
      { term: "Red Sea", detail: "Between northeast Africa and the Arabian Peninsula." },
      { term: "Mediterranean Sea", detail: "Between southern Europe, northern Africa and western Asia." },
      { term: "Black Sea", detail: "Between southeastern Europe and western Asia." },
      { term: "Baltic Sea", detail: "In northern Europe." }, { term: "Caribbean Sea", detail: "In the tropical western Atlantic region." },
      { term: "South China Sea", detail: "Marginal sea of the western Pacific." }, { term: "North Sea", detail: "Between Great Britain and mainland northern Europe." },
      { term: "Caspian Sea", detail: "A large inland saltwater body, often described geographically as a lake." },
      { term: "Strait of Hormuz", detail: "Connects the Persian Gulf with the Gulf of Oman." },
      { term: "Strait of Malacca", detail: "Between the Malay Peninsula and the Indonesian island of Sumatra." },
      { term: "Strait of Gibraltar", detail: "Connects the Atlantic Ocean with the Mediterranean Sea." },
      { term: "Bab el-Mandeb", detail: "Connects the Red Sea with the Gulf of Aden." },
      { term: "Bering Strait", detail: "Separates Alaska and Russia." },
      { term: "Suez Canal", detail: "Connects the Mediterranean Sea and the Red Sea." },
      { term: "Panama Canal", detail: "Provides a maritime shortcut between Atlantic and Pacific routes." },
    ],
    questions: [
      { question: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2, explanation: "The Pacific is the largest ocean." },
      { question: "Which sea borders Pakistan's southern coastline?", options: ["Red Sea", "Arabian Sea", "Baltic Sea", "Black Sea"], answer: 1, explanation: "Pakistan's coastline is along the Arabian Sea." },
      { question: "The Suez Canal connects which two seas?", options: ["Black and Baltic", "Red and Mediterranean", "Arabian and Red", "North and Baltic"], answer: 1, explanation: "The Suez Canal links the Red Sea and Mediterranean Sea." },
      { question: "The Strait of Gibraltar links the Atlantic with the:", options: ["Mediterranean Sea", "Red Sea", "Black Sea", "Arabian Sea"], answer: 0, explanation: "It is the western entrance to the Mediterranean." },
      { question: "Which ocean surrounds Antarctica?", options: ["Arctic", "Southern", "Indian", "Atlantic"], answer: 1, explanation: "The Southern Ocean surrounds Antarctica." },
      { question: "The Strait of Malacca lies between the Malay Peninsula and:", options: ["Java", "Sumatra", "Borneo", "Sri Lanka"], answer: 1, explanation: "The strait is between the peninsula and Sumatra." },
    ],
  },
  {
    slug: "pakistan-affairs", title: "Pakistan affairs & geography", category: "Pakistan",
    summary: "Stable historical and geographic facts. Current names, office holders and figures should be checked in fresh sources.",
    facts: [
      { term: "Independence Day", detail: "14 August 1947." }, { term: "Pakistan Resolution", detail: "Passed in Lahore on 23 March 1940." },
      { term: "First Governor-General", detail: "Muhammad Ali Jinnah." }, { term: "First Constitution", detail: "1956." },
      { term: "Current Constitution", detail: "The Constitution of 1973, with subsequent amendments." },
      { term: "Federal capital", detail: "Islamabad." }, { term: "Punjab capital", detail: "Lahore." },
      { term: "Sindh capital", detail: "Karachi." }, { term: "Khyber Pakhtunkhwa capital", detail: "Peshawar." },
      { term: "Balochistan capital", detail: "Quetta." }, { term: "Largest province by area", detail: "Balochistan." },
      { term: "Main river system", detail: "Indus River system." }, { term: "Highest mountain", detail: "K2, 8,611 metres, in the Karakoram range." },
      { term: "Tirich Mir", detail: "Highest peak of the Hindu Kush, located in Chitral." },
      { term: "National flower", detail: "Jasmine." }, { term: "National animal", detail: "Markhor." },
      { term: "Khunjerab Pass", detail: "High mountain pass on the Pakistan–China border." },
      { term: "Arabian Sea coastline", detail: "Pakistan's southern coastline includes Sindh and Balochistan." },
    ],
    questions: [
      { question: "What is Pakistan's federal capital?", options: ["Karachi", "Lahore", "Islamabad", "Peshawar"], answer: 2, explanation: "Islamabad is the federal capital." },
      { question: "Which province is largest by area?", options: ["Punjab", "Sindh", "Balochistan", "Khyber Pakhtunkhwa"], answer: 2, explanation: "Balochistan is the largest province by area." },
      { question: "What is the capital of Khyber Pakhtunkhwa?", options: ["Swat", "Peshawar", "Mardan", "Abbottabad"], answer: 1, explanation: "Peshawar is the provincial capital." },
      { question: "Tirich Mir belongs to which mountain range?", options: ["Himalaya", "Karakoram", "Hindu Kush", "Salt Range"], answer: 2, explanation: "Tirich Mir is the highest peak of the Hindu Kush." },
      { question: "The Pakistan Resolution was passed in:", options: ["1940", "1947", "1956", "1973"], answer: 0, explanation: "It was passed on 23 March 1940." },
      { question: "Which is Pakistan's highest mountain?", options: ["Nanga Parbat", "K2", "Rakaposhi", "Tirich Mir"], answer: 1, explanation: "K2 is 8,611 metres high." },
    ],
  },
  {
    slug: "world-geography", title: "World geography", category: "World knowledge",
    summary: "Continents, map skills, mountains, rivers and deserts.",
    facts: [
      { term: "Continents", detail: "Seven commonly taught: Asia, Africa, North America, South America, Antarctica, Europe and Australia." },
      { term: "Largest continent", detail: "Asia." }, { term: "Smallest continent", detail: "Australia." },
      { term: "Largest hot desert", detail: "Sahara Desert." }, { term: "Largest desert overall", detail: "Antarctica, a cold desert." },
      { term: "Highest mountain above sea level", detail: "Mount Everest." }, { term: "Himalayas", detail: "Major mountain system in Asia." },
      { term: "Andes", detail: "Major mountain range along western South America." },
      { term: "Rocky Mountains", detail: "Major mountain range in western North America." },
      { term: "Nile River", detail: "Major river flowing north through northeastern Africa." },
      { term: "Amazon River", detail: "Major river system in South America." },
      { term: "Equator", detail: "0 degrees latitude." }, { term: "Prime Meridian", detail: "0 degrees longitude." },
      { term: "Tropic of Cancer", detail: "Approximately 23.5 degrees north latitude." },
    ],
    questions: [
      { question: "How many continents are commonly taught?", options: ["Five", "Six", "Seven", "Eight"], answer: 2, explanation: "Seven continents are commonly taught." },
      { question: "Which is the largest continent?", options: ["Africa", "Asia", "Europe", "North America"], answer: 1, explanation: "Asia is the largest by area and population." },
      { question: "Which is the largest hot desert?", options: ["Gobi", "Sahara", "Kalahari", "Arabian"], answer: 1, explanation: "The Sahara is the largest hot desert." },
      { question: "What is the latitude of the Equator?", options: ["0°", "23.5° N", "66.5° N", "90°"], answer: 0, explanation: "The Equator is 0 degrees latitude." },
      { question: "Which mountain is highest above sea level?", options: ["K2", "Kangchenjunga", "Everest", "Lhotse"], answer: 2, explanation: "Mount Everest is highest above sea level." },
    ],
  },
  {
    slug: "organisations", title: "International organisations", category: "World knowledge",
    summary: "Names, headquarters and broad mandates. Check official websites for current leadership and programmes.",
    facts: [
      { term: "United Nations (UN)", detail: "Headquarters: New York City, USA. Works on international cooperation and peace, development and human rights." },
      { term: "World Health Organization (WHO)", detail: "Headquarters: Geneva, Switzerland. International public health agency." },
      { term: "UNESCO", detail: "Headquarters: Paris, France. Works in education, science and culture." },
      { term: "International Monetary Fund (IMF)", detail: "Headquarters: Washington, D.C., USA. Supports international monetary cooperation and financial stability." },
      { term: "World Bank", detail: "Headquarters: Washington, D.C., USA. Focuses on development finance and poverty reduction." },
      { term: "Organisation of Islamic Cooperation (OIC)", detail: "Headquarters: Jeddah, Saudi Arabia." },
      { term: "SAARC", detail: "Secretariat: Kathmandu, Nepal." },
      { term: "Shanghai Cooperation Organisation (SCO)", detail: "Secretariat: Beijing, China." },
      { term: "ASEAN", detail: "Secretariat: Jakarta, Indonesia." },
      { term: "NATO", detail: "Headquarters: Brussels, Belgium." },
      { term: "International Labour Organization (ILO)", detail: "Headquarters: Geneva, Switzerland." },
    ],
    questions: [
      { question: "Where is the UN headquarters?", options: ["Geneva", "New York City", "Paris", "Brussels"], answer: 1, explanation: "The UN headquarters is in New York City." },
      { question: "Where is WHO headquartered?", options: ["Rome", "Geneva", "Vienna", "London"], answer: 1, explanation: "WHO headquarters is in Geneva." },
      { question: "Where is the OIC headquarters?", options: ["Jeddah", "Cairo", "Doha", "Islamabad"], answer: 0, explanation: "The OIC headquarters is in Jeddah." },
      { question: "Where is the SAARC Secretariat?", options: ["Dhaka", "Kathmandu", "Colombo", "New Delhi"], answer: 1, explanation: "The SAARC Secretariat is in Kathmandu." },
      { question: "Where is UNESCO headquartered?", options: ["Paris", "New York", "Geneva", "Madrid"], answer: 0, explanation: "UNESCO headquarters is in Paris." },
    ],
  },
  {
    slug: "science", title: "Everyday science", category: "Academics",
    summary: "Foundational physics, chemistry, biology and environmental science.",
    facts: [
      { term: "Water formula", detail: "H₂O — two hydrogen atoms and one oxygen atom." },
      { term: "Carbon dioxide", detail: "CO₂." }, { term: "Common salt", detail: "NaCl — sodium chloride." },
      { term: "Gravity near Earth", detail: "Approximately 9.8 metres per second squared." },
      { term: "Speed of light in vacuum", detail: "Approximately 300,000 kilometres per second." },
      { term: "Sound", detail: "Needs a material medium and cannot travel through a vacuum." },
      { term: "Barometer", detail: "Measures atmospheric pressure." }, { term: "Thermometer", detail: "Measures temperature." },
      { term: "Mitochondria", detail: "Cell structures that produce much of the cell's usable energy." },
      { term: "DNA", detail: "Stores hereditary information in living organisms." },
      { term: "Photosynthesis", detail: "Plants use light energy to make sugars from carbon dioxide and water." },
      { term: "Red blood cells", detail: "Carry oxygen using haemoglobin." },
      { term: "Human heart", detail: "Has four chambers." }, { term: "Earth", detail: "The third planet from the Sun." },
    ],
    questions: [
      { question: "What is the chemical formula of water?", options: ["H₂O", "CO₂", "O₂", "NaCl"], answer: 0, explanation: "A water molecule has two hydrogen atoms and one oxygen atom." },
      { question: "Which instrument measures atmospheric pressure?", options: ["Thermometer", "Barometer", "Ammeter", "Hygrometer"], answer: 1, explanation: "A barometer measures atmospheric pressure." },
      { question: "Which cell structure produces much of the usable energy?", options: ["Nucleus", "Mitochondrion", "Cell wall", "Chloroplast"], answer: 1, explanation: "Mitochondria produce much of a cell's usable energy." },
      { question: "Which gas is used by plants during photosynthesis?", options: ["Oxygen", "Carbon dioxide", "Helium", "Hydrogen"], answer: 1, explanation: "Plants use carbon dioxide during photosynthesis." },
      { question: "Can sound travel through a vacuum?", options: ["Yes", "No", "Only at night", "Only at high temperature"], answer: 1, explanation: "Sound needs a material medium." },
    ],
  },
  {
    slug: "islamiyat", title: "Islamiyat study notes", category: "Academic awareness",
    summary: "High-level historical and educational facts, presented for general study without assuming the learner's personal beliefs.",
    facts: [
      { term: "Hijrah", detail: "The migration from Makkah to Madinah in 622 CE, an important event in Islamic history." },
      { term: "Qur'an", detail: "The central scripture of Islam, divided into 114 surahs." },
      { term: "Hadith", detail: "Reports describing sayings, actions or approvals attributed to Prophet Muhammad (peace be upon him)." },
      { term: "Five Pillars", detail: "Shahadah, Salah, Zakat, Sawm and Hajj are commonly taught as the five pillars of Islam." },
      { term: "Ramadan", detail: "The ninth month of the Islamic lunar calendar, associated with fasting." },
      { term: "Zakat", detail: "An obligatory form of almsgiving under Islamic teachings, with rules about eligibility and calculation." },
      { term: "Hajj", detail: "The annual pilgrimage to Makkah, required once in a lifetime for Muslims who are able." },
      { term: "Islamic calendar", detail: "A lunar calendar consisting of 12 months." },
    ],
    questions: [
      { question: "How many surahs are in the Qur'an?", options: ["100", "110", "114", "120"], answer: 2, explanation: "The Qur'an contains 114 surahs." },
      { question: "Hijrah refers to the migration from Makkah to:", options: ["Taif", "Madinah", "Jerusalem", "Yemen"], answer: 1, explanation: "Hijrah refers to the migration to Madinah in 622 CE." },
      { question: "Ramadan is which month in the Islamic calendar?", options: ["Seventh", "Eighth", "Ninth", "Tenth"], answer: 2, explanation: "Ramadan is the ninth lunar month." },
      { question: "How many months are in the Islamic lunar calendar?", options: ["10", "11", "12", "13"], answer: 2, explanation: "The Islamic lunar calendar has 12 months." },
    ],
  },
  {
    slug: "pakistan-civics", title: "Pakistan civics & institutions", category: "Pakistan",
    summary: "Basic constitutional and civic concepts for general awareness. Check the latest official text for amendments and current office holders.",
    facts: [
      { term: "Constitution", detail: "The Constitution is the supreme legal framework that establishes state institutions, powers and citizens' rights." },
      { term: "Parliament", detail: "Pakistan's Parliament consists of the President, National Assembly and Senate." },
      { term: "National Assembly", detail: "The lower house of Parliament; members are elected under the constitutional and electoral framework." },
      { term: "Senate", detail: "The upper house of Parliament, designed to provide representation to the federating units." },
      { term: "Prime Minister", detail: "The Prime Minister is the chief executive of the federal government under the parliamentary system." },
      { term: "President", detail: "The President is the constitutional head of state." },
      { term: "Judiciary", detail: "Courts interpret and apply the law, resolve disputes and exercise constitutional jurisdiction." },
      { term: "Election Commission", detail: "The Election Commission of Pakistan is constitutionally responsible for organising and conducting elections within its mandate." },
      { term: "Council of Common Interests", detail: "A constitutional forum for coordination on matters involving the federation and provinces." },
      { term: "18th Amendment", detail: "The 18th Constitutional Amendment (2010) significantly reshaped federal-provincial relations and devolved several subjects." },
      { term: "Fundamental rights", detail: "The Constitution sets out fundamental rights; their scope and application should be read from the current constitutional text." },
      { term: "Local government", detail: "Local government institutions support administration and service delivery at local levels, under applicable constitutional and provincial laws." },
    ],
    questions: [
      { question: "Pakistan's Parliament consists of:", options: ["Only the National Assembly", "President, National Assembly and Senate", "Senate and Supreme Court", "Cabinet and provinces"], answer: 1, explanation: "The Constitution describes a Parliament comprising the President and two houses." },
      { question: "Which house is commonly called the upper house?", options: ["National Assembly", "Senate", "Provincial Assembly", "Cabinet"], answer: 1, explanation: "The Senate is the upper house." },
      { question: "Who is the constitutional head of state?", options: ["Prime Minister", "President", "Chief Justice", "Speaker"], answer: 1, explanation: "The President is the head of state." },
      { question: "Which body is responsible for conducting elections within its constitutional mandate?", options: ["State Bank", "Election Commission of Pakistan", "Federal Board of Revenue", "Council of Common Interests"], answer: 1, explanation: "The Election Commission of Pakistan conducts elections under the Constitution and law." },
      { question: "The 18th Constitutional Amendment was passed in:", options: ["2001", "2008", "2010", "2018"], answer: 2, explanation: "The 18th Amendment was enacted in 2010." },
    ],
  },
  {
    slug: "defence-services-awareness", title: "Armed forces & national service", category: "Defence awareness",
    summary: "A high-level overview of the three services, public service and national institutions. No operational or weapon instructions are included.",
    facts: [
      { term: "Pakistan Army", detail: "The Army is the land-service branch of Pakistan's Armed Forces." },
      { term: "Pakistan Navy", detail: "The Navy is responsible for maritime defence and naval duties." },
      { term: "Pakistan Air Force", detail: "The Air Force is responsible for air defence and air operations within its mandate." },
      { term: "Joint service cooperation", detail: "The three services may coordinate in support of national defence and authorised national tasks." },
      { term: "Civilian authority", detail: "Pakistan's constitutional framework places the Armed Forces under federal government control." },
      { term: "National service", detail: "Public service includes responsibility, lawful conduct, discipline, teamwork and respect for citizens." },
      { term: "Humanitarian assistance", detail: "National institutions may support authorised disaster relief and humanitarian efforts when directed." },
      { term: "ISSB", detail: "The Inter Services Selection Board assesses candidates for officer selection; candidates must follow the current call letter and official guidance." },
      { term: "Officer responsibilities", detail: "Leadership involves responsibility for people, communication, judgement, integrity and accountability." },
      { term: "Current information", detail: "Current leadership, organisation charts and policy details change; verify them through official service sources." },
    ],
    questions: [
      { question: "Which service is primarily associated with maritime duties?", options: ["Army", "Navy", "Air Force", "Police"], answer: 1, explanation: "The Navy is the maritime service branch." },
      { question: "Which branch is associated with air defence?", options: ["Pakistan Air Force", "Pakistan Navy", "Pakistan Army only", "Civil Aviation only"], answer: 0, explanation: "The Air Force is the air-service branch." },
      { question: "What should a candidate follow when online advice differs from the call letter?", options: ["Old videos", "Anonymous posts", "Current official instructions", "Memorised forum comments"], answer: 2, explanation: "The current official call letter and guidance take priority." },
      { question: "Which quality supports accountable leadership?", options: ["Hiding mistakes", "Integrity", "Ignoring feedback", "Blaming others"], answer: 1, explanation: "Integrity means acting honestly and accepting responsibility." },
      { question: "What is a suitable way to learn current service leadership information?", options: ["Use an old static quiz only", "Verify from official current sources", "Guess from social media comments", "Assume names never change"], answer: 1, explanation: "Current information should be checked against official sources and dates." },
    ],
  },
  {
    slug: "digital-literacy", title: "ICT & digital literacy", category: "Academic awareness",
    summary: "Computer fundamentals, networks, online safety and everyday technology concepts.",
    facts: [
      { term: "Hardware", detail: "The physical components of a computing device, such as its processor, memory and input/output devices." },
      { term: "Software", detail: "Programs and operating instructions that tell hardware what tasks to perform." },
      { term: "Operating system", detail: "System software that manages hardware, files, memory and applications." },
      { term: "RAM", detail: "Volatile working memory used by programs while a device is running." },
      { term: "Storage", detail: "Non-volatile storage retains files when a device is switched off." },
      { term: "CPU", detail: "The central processing unit executes instructions and coordinates processing." },
      { term: "Computer network", detail: "A group of connected devices that can exchange data and share resources." },
      { term: "Internet", detail: "A global network of interconnected networks using common communication protocols." },
      { term: "Browser", detail: "Software used to access and interact with websites and web applications." },
      { term: "Phishing", detail: "A deceptive attempt to trick people into revealing information or opening harmful links." },
      { term: "Multi-factor authentication", detail: "A sign-in method that asks for more than one independent proof of identity." },
      { term: "Backup", detail: "A separate copy of important data that can help recover information after loss or damage." },
    ],
    questions: [
      { question: "Which component executes program instructions?", options: ["Monitor", "CPU", "Keyboard", "Printer"], answer: 1, explanation: "The CPU executes instructions." },
      { question: "Which type of memory is usually volatile?", options: ["RAM", "SSD", "USB drive", "DVD"], answer: 0, explanation: "RAM is working memory and loses its contents when power is removed." },
      { question: "What is phishing?", options: ["A file backup", "A deceptive attempt to steal information", "A screen setting", "A type of printer"], answer: 1, explanation: "Phishing uses deceptive messages or websites to obtain information." },
      { question: "What does a web browser do?", options: ["Only stores electricity", "Accesses websites", "Measures temperature", "Prints documents without a printer"], answer: 1, explanation: "A browser is used to open and interact with websites." },
      { question: "Why are backups useful?", options: ["They make passwords public", "They preserve a separate copy of important data", "They disable all updates", "They replace every security measure"], answer: 1, explanation: "Backups help recover data after accidental loss or damage." },
    ],
  },
  {
    slug: "english-maths", title: "English & mathematics", category: "Academics",
    summary: "A short reference for grammar and common quantitative methods.",
    facts: [
      { term: "Percentage", detail: "A fraction out of 100. Example: 25% = 25/100 = 0.25." },
      { term: "Average", detail: "Sum of values divided by the number of values." },
      { term: "Ratio", detail: "A comparison between quantities, simplified by dividing by a common factor." },
      { term: "Speed", detail: "Distance divided by time. Keep units consistent." },
      { term: "Simple interest", detail: "Principal × rate × time, with the rate expressed as a decimal." },
      { term: "Subject-verb agreement", detail: "The verb form should match the grammatical subject in person and number." },
      { term: "Preposition", detail: "A word showing a relationship such as place, time or direction." },
      { term: "Comprehension", detail: "Read for the main idea, supporting details, tone and evidence." },
    ],
    questions: [
      { question: "25% of 240 is:", options: ["40", "50", "60", "80"], answer: 2, explanation: "One quarter of 240 is 60." },
      { question: "The average of 12, 18 and 24 is:", options: ["16", "18", "20", "22"], answer: 1, explanation: "(12 + 18 + 24) ÷ 3 = 18." },
      { question: "A vehicle travels 120 km in 2 hours. Its average speed is:", options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"], answer: 2, explanation: "Speed = distance ÷ time = 120 ÷ 2 = 60 km/h." },
      { question: "Choose the correct sentence:", options: ["She go to class.", "She goes to class.", "She going class.", "She gone to class."], answer: 1, explanation: "The singular subject 'she' takes 'goes' in the simple present." },
      { question: "Simplify the ratio 12:18.", options: ["2:3", "3:2", "4:5", "6:8"], answer: 0, explanation: "Divide both parts by 6 to get 2:3." },
    ],
  },
];

export type CourseLesson = { key: string; title: string; summary: string; points: string[] };
export type CourseCurriculum = { slug: string; outcomes: string[]; lessons: CourseLesson[] };

/** Original lesson plans built around topic coverage, not copied guidebook text. */
export const COURSE_CURRICULA: CourseCurriculum[] = [
  { slug: "issb-foundations", outcomes: ["Understand the broad selection areas.", "Use official guidance and your current call letter.", "Build a realistic personal study routine."], lessons: [
    { key: "process", title: "How the selection process is described", summary: "Understand purpose and variability.", points: ["ISSB assesses candidates for the Armed Forces officer selection process.", "Activities and structure can be adjusted; do not rely on a fixed internet timetable.", "Official candidate instructions take priority over app lessons."] },
    { key: "preparation", title: "Create a preparation map", summary: "Balance academics, reasoning, communication and self-reflection.", points: ["Review current knowledge and mark gaps.", "Divide learning into short sessions.", "Use a weekly review instead of cramming."] },
    { key: "conduct", title: "Candidate conduct and authenticity", summary: "Communicate honestly and respectfully.", points: ["Listen carefully and explain your reasoning.", "Use real examples from your own life.", "A practice score is not a selection prediction."] },
  ] },
  { slug: "reasoning-lab", outcomes: ["Identify common reasoning patterns.", "Explain why an answer is correct.", "Review mistakes constructively."], lessons: [
    { key: "number-series", title: "Number series", summary: "Differences, ratios and alternating patterns.", points: ["Write the difference between consecutive terms.", "Check whether the difference itself follows a pattern.", "Try multiplication or alternating rules where appropriate."] },
    { key: "word-relations", title: "Analogies and classification", summary: "Name the relationship before checking options.", points: ["Look for function, location, category or opposite relationships.", "Check that the same relationship fits both pairs.", "For odd-one-out questions, state the category that separates the item."] },
    { key: "visual-logic", title: "Visual logic", summary: "Rotation, mirror views and sequences.", points: ["Track one distinctive part of a shape.", "Distinguish rotation from reflection.", "Count layers carefully in paper-folding questions."] },
  ] },
  { slug: "general-knowledge-atlas", outcomes: ["Recall key stable facts by topic.", "Distinguish stable geography from changing news.", "Use source dates for current affairs."], lessons: [
    { key: "atlas", title: "Countries, capitals and regions", summary: "Build a regional reference map.", points: ["Study one region at a time.", "Notice countries with multiple capital functions.", "Review the countries you mix up most often."] },
    { key: "waterways", title: "Oceans, seas and waterways", summary: "Understand connections and locations.", points: ["Learn the five commonly recognised oceans.", "Distinguish a strait from a canal.", "Connect the Arabian Sea with Pakistan's geography."] },
    { key: "pakistan", title: "Pakistan studies and geography", summary: "Stable history, provinces and physical geography.", points: ["Learn the timeline of major constitutional and historical milestones.", "Study provincial capitals and river systems.", "Verify current data separately."] },
  ] },
  { slug: "psychology-reflection", outcomes: ["Write clear original responses.", "Reflect on real experiences.", "Avoid treating automated feedback as a personality assessment."], lessons: [
    { key: "word-association", title: "Word association writing", summary: "One clear thought connected to a prompt.", points: ["Read the stimulus carefully.", "Write a natural, complete sentence.", "Review clarity and punctuation; do not memorise model responses."] },
    { key: "story-structure", title: "Short story structure", summary: "Context, relevant action and sensible outcome.", points: ["Establish a realistic situation.", "Describe the person's practical contribution.", "Conclude without exaggeration."] },
    { key: "reflection", title: "Self-reflection", summary: "Use real learning examples.", points: ["Name one strength and a real example.", "Name one area you are improving.", "Keep sensitive information out of shared forms."] },
  ] },
  { slug: "communication-and-teamwork", outcomes: ["Communicate clearly.", "Listen and collaborate respectfully.", "Organise tasks and resources fairly."], lessons: [
    { key: "listening", title: "Active listening", summary: "Understand before responding.", points: ["Do not interrupt.", "Summarise a point fairly before adding your own.", "Ask a clarifying question when needed."] },
    { key: "discussion", title: "Group discussion", summary: "Support a view with a reason or example.", points: ["Make your point concise.", "Invite contributions respectfully.", "Build on useful ideas rather than repeating yourself."] },
    { key: "planning", title: "Group planning", summary: "Goal, constraints, options and review.", points: ["State the shared goal.", "List available time and resources.", "Divide roles and communicate updates."] },
  ] },
  { slug: "interview-and-piq", outcomes: ["Prepare accurate personal notes.", "Answer in a concise structure.", "Respect privacy and current official requirements."], lessons: [
    { key: "personal-intro", title: "Personal introduction", summary: "A clear, truthful introduction.", points: ["Include only relevant information.", "Use a real example of an interest or responsibility.", "Keep it concise and natural."] },
    { key: "motivation", title: "Motivation and service awareness", summary: "Research before explaining your interest.", points: ["Use official service information.", "Explain what you understand about the role.", "Avoid copied slogans."] },
    { key: "privacy", title: "Private preparation notes", summary: "Keep information minimal and secure.", points: ["Do not store identity documents or passwords in the app.", "Use the official application channel for required documents.", "Keep your examples authentic."] },
  ] },
  { slug: "english-and-mathematics", outcomes: ["Strengthen essential language and maths skills.", "Show steps and units.", "Use examples to check understanding."], lessons: [
    { key: "grammar", title: "Grammar and comprehension", summary: "Sentence clarity, tenses and reading.", points: ["Find the subject and verb.", "Check tense consistency.", "Read questions twice and identify the main idea."] },
    { key: "arithmetic", title: "Percentages, ratios and averages", summary: "Build fluency with core calculations.", points: ["Convert percentages to fractions or decimals.", "Simplify ratios by a common factor.", "Average = total divided by count."] },
    { key: "applied-maths", title: "Applied maths", summary: "Speed, distance, time and basic geometry.", points: ["Write the formula before substitution.", "Keep units consistent.", "Estimate the answer to catch mistakes."] },
  ] },
  { slug: "current-affairs-method", outcomes: ["Verify a news item.", "Separate event and publication dates.", "Summarise facts and implications fairly."], lessons: [
    { key: "source-check", title: "Source verification", summary: "Prefer primary and recognised sources.", points: ["Open the original report or official statement.", "Check date, author and location.", "Compare important claims with another reliable source."] },
    { key: "note-taking", title: "A current-affairs note", summary: "Record the essential facts before forming a view.", points: ["What happened, and on which date did the event occur?", "When was the report published, and who published it?", "Where did it happen, and who is directly involved?", "What is confirmed, what is still uncertain, and what needs another source?", "Why does the issue matter to Pakistan or the wider world?"] },
    { key: "fact-opinion", title: "Facts and analysis", summary: "Distinguish confirmed information from interpretation.", points: ["Label facts separately from your own view.", "Mention uncertainty if reports conflict.", "Avoid repeating an old figure as current."] },
  ] },
];

export function courseBySlug(slug: string): CourseCurriculum | undefined {
  return COURSE_CURRICULA.find((course) => course.slug === slug);
}
