import { MATHS } from "./maths-bank.ts";
import { VERBAL } from "./verbal-bank.ts";
import { NONVERBAL } from "./nonverbal-bank.ts";
import { GK } from "./gk-bank.ts";
import { ENGLISH } from "./english-bank.ts";
import type { Mcq } from "./question-types.ts";
export type { Mcq } from "./question-types.ts";
export { MATHS, VERBAL, NONVERBAL, GK, ENGLISH };

export type WatItem = { w: string; hint: string };
export type SrtItem = { s: string; teach: string };
export type TatItem = { title: string; scene: string; teach: string };
export type PromptItem = { title: string; prompt: string; teach: string };






export const SCIENCE: Mcq[] = [
  { q: "What is the SI unit of force?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1, why: "Force is measured in newtons." , topic: "SI units", difficulty: "foundation" },
  { q: "Which gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, why: "Plants use carbon dioxide and water to produce sugars during photosynthesis." , topic: "Photosynthesis", difficulty: "foundation" },
  { q: "Which organ pumps blood through the human body?", options: ["Lungs", "Liver", "Heart", "Kidney"], answer: 2, why: "The heart pumps blood through the circulatory system." , topic: "Human biology", difficulty: "foundation" },
  { q: "What is the chemical symbol for water?", options: ["CO₂", "H₂O", "O₂", "NaCl"], answer: 1, why: "A water molecule contains two hydrogen atoms and one oxygen atom." , topic: "Chemical formulae", difficulty: "foundation" },
  { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: 1, why: "Iron-rich dust gives Mars its reddish appearance." , topic: "Planetary science", difficulty: "foundation" },
  { q: "Which part of a plant mainly absorbs water from soil?", options: ["Flower", "Leaf", "Root", "Fruit"], answer: 2, why: "Roots absorb water and minerals from the soil." , topic: "Plant biology", difficulty: "foundation" },
  { q: "What is the approximate speed of light in a vacuum?", options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "300 m/s"], answer: 1, why: "The speed of light in a vacuum is approximately 300 million metres per second." , topic: "Physics constants", difficulty: "intermediate" },
  { q: "Which state of matter has a fixed volume but no fixed shape?", options: ["Solid", "Liquid", "Gas", "Plasma only"], answer: 1, why: "A liquid takes the shape of its container while keeping nearly fixed volume." , topic: "States of matter", difficulty: "foundation" },
  { q: "Which vitamin can the human body produce in the skin with suitable sunlight exposure?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], answer: 3, why: "Sunlight helps the skin produce vitamin D." , topic: "Vitamins and nutrition", difficulty: "foundation" },
  { q: "What is the centre of an atom called?", options: ["Electron cloud", "Nucleus", "Cell wall", "Molecule"], answer: 1, why: "The nucleus contains protons and neutrons." , topic: "Atomic structure", difficulty: "foundation" },
  { q: "Which instrument measures atmospheric pressure?", options: ["Thermometer", "Barometer", "Hygrometer", "Ammeter"], answer: 1, why: "A barometer measures atmospheric pressure." , topic: "Weather instruments", difficulty: "foundation" },
  { q: "Which of the following is a renewable energy source?", options: ["Coal", "Oil", "Solar energy", "Natural gas"], answer: 2, why: "Solar energy comes from sunlight and is renewable." , topic: "Renewable energy", difficulty: "foundation" },
  { q: "Which organelle is commonly called the powerhouse of the cell because it produces much of the cell's usable energy?", options: ["Nucleus","Mitochondrion","Ribosome","Cell wall"], answer: 1, why: "Mitochondria produce most of the ATP used by many eukaryotic cells.", topic: "Biology", difficulty: "foundation" },
  { q: "What is the approximate pH of a neutral aqueous solution at 25°C?", options: ["0","5","7","14"], answer: 2, why: "At 25°C, a neutral aqueous solution has pH 7.", topic: "Chemistry", difficulty: "foundation" },
  { q: "Why is a material medium required for sound to propagate?", options: ["It moves too slowly","It requires a material medium","It is always absorbed by light","Vacuum has too much pressure"], answer: 1, why: "Sound is a mechanical wave and needs particles in a medium to transmit vibrations.", topic: "Physics: waves", difficulty: "foundation", sources: [{ label: "NASA — Basics of Spaceflight", url: "https://science.nasa.gov/learn/basics-of-space-flight/" }] },
  { q: "What happens to the total resistance when identical resistors are connected in series?", options: ["It is less than each resistor","It equals the smallest resistor","Their resistances add together","It becomes zero"], answer: 2, why: "For resistors in series, total resistance is the sum of individual resistances.", topic: "Physics: electricity", difficulty: "intermediate" },
  { q: "Which blood cells primarily transport oxygen using haemoglobin?", options: ["Red blood cells","White blood cells","Platelets","Plasma proteins"], answer: 0, why: "Red blood cells contain haemoglobin, which binds and transports oxygen.", topic: "Biology: human body", difficulty: "foundation" },
  { q: "Which subatomic particle has a negative electric charge?", options: ["Proton","Neutron","Electron","Nucleus"], answer: 2, why: "An electron carries a negative elementary electric charge.", topic: "Physics: atoms", difficulty: "foundation" },
  { q: "Which process changes liquid water into water vapour from the surface of a liquid?", options: ["Condensation","Evaporation","Freezing","Deposition"], answer: 1, why: "Evaporation is the surface change from liquid to gas.", topic: "Earth science", difficulty: "foundation" },
  { q: "Which type of energy is stored in a stretched elastic band?", options: ["Chemical energy","Elastic potential energy","Nuclear energy","Sound energy"], answer: 1, why: "A stretched elastic object stores elastic potential energy.", topic: "Physics: energy", difficulty: "intermediate" },
  { q: "A 12-volt source is connected across a 4-ohm resistor. What current flows?", options: ["2 A", "3 A", "4 A", "48 A"], answer: 1, why: "Ohm's law gives I = V/R = 12/4 = 3 amperes.", topic: "Physics: electricity", difficulty: "intermediate" },
  { q: "An object has a mass of 200 g and a volume of 50 cm³. What is its density?", options: ["2 g/cm³", "3 g/cm³", "4 g/cm³", "5 g/cm³"], answer: 2, why: "Density = mass ÷ volume = 200 ÷ 50 = 4 g/cm³.", topic: "Physics: measurement", difficulty: "intermediate" },
  { q: "What is the main reason Earth experiences seasons?", options: ["Earth's distance from the Sun changes greatly", "Earth's axis is tilted as it orbits the Sun", "The Sun changes its direction every month", "The Moon blocks sunlight at different times"], answer: 1, why: "Earth's axial tilt changes the angle and duration of sunlight received by each hemisphere during its orbit.", topic: "Earth science", difficulty: "advanced" },
  { q: "Two resistors of 2 Ω and 3 Ω are connected in series to a 10 V source. What is the circuit current?", options: ["1 A", "2 A", "3 A", "5 A"], answer: 1, why: "Series resistance is 2 + 3 = 5 Ω. By Ohm's law, current = 10/5 = 2 A.", topic: "Physics: electricity", difficulty: "advanced" },

  { q: "What is the SI base unit of thermodynamic temperature?", options: ["Celsius", "Kelvin", "Joule", "Watt"], answer: 1, why: "The kelvin (K) is the SI base unit for thermodynamic temperature.", topic: "SI units", difficulty: "foundation", sources: [{ label: "NIST — SI Units", url: "https://www.nist.gov/pml/owm/metric-si/si-units" }] },
  { q: "What is the SI base unit of electric current?", options: ["Volt", "Ohm", "Ampere", "Coulomb"], answer: 2, why: "Electric current is measured in amperes (A), one of the seven SI base units.", topic: "Electricity", difficulty: "foundation", sources: [{ label: "NIST — SI Units", url: "https://www.nist.gov/pml/owm/metric-si/si-units" }] },
  { q: "Which SI unit is used to measure power?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: 1, why: "Power is the rate of energy transfer or work done; its SI unit is the watt (W).", topic: "Energy and power", difficulty: "foundation", sources: [{ label: "NASA — Units of Measure", url: "https://science.nasa.gov/learn/basics-of-space-flight/units/" }] },
  { q: "Which SI unit is used to measure energy?", options: ["Joule", "Ampere", "Hertz", "Tesla"], answer: 0, why: "The joule (J) is the SI derived unit of energy and work.", topic: "Energy and work", difficulty: "foundation", sources: [{ label: "NIST — SI Units", url: "https://www.nist.gov/pml/owm/metric-si/si-units" }] },
  { q: "According to Newton's third law, forces between two interacting bodies are:", options: ["Always in the same direction", "Equal in magnitude and opposite in direction", "Present only when bodies are moving", "Unrelated to each other"], answer: 1, why: "Newton's third law states that interacting bodies exert forces on each other that are equal in magnitude and opposite in direction.", topic: "Newton's laws", difficulty: "foundation", sources: [{ label: "NASA — Gravity and Mechanics", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter3-2/" }] },
  { q: "Which formula defines average density?", options: ["Volume ÷ mass", "Mass ÷ volume", "Mass × volume", "Force ÷ distance"], answer: 1, why: "Density is mass per unit volume, expressed as ρ = m/V.", topic: "Matter and density", difficulty: "foundation", sources: [{ label: "NIST — SI Units and Derived Quantities", url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes" }] },
  { q: "What is the SI unit of frequency?", options: ["Hertz", "Watt", "Pascal", "Volt"], answer: 0, why: "Frequency is measured in hertz (Hz), equivalent to one cycle per second.", topic: "Waves and frequency", difficulty: "foundation", sources: [{ label: "NASA — Units of Measure", url: "https://science.nasa.gov/learn/basics-of-space-flight/units/" }] },
  { q: "Which unit measures electrical resistance?", options: ["Ampere", "Ohm", "Watt", "Coulomb"], answer: 1, why: "Electrical resistance is measured in ohms (Ω); one ohm equals one volt per ampere.", topic: "Electric circuits", difficulty: "foundation", sources: [{ label: "NIST — SI Derived Units", url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes" }] },
  { q: "What is the SI unit of pressure?", options: ["Pascal", "Newton", "Joule", "Kelvin"], answer: 0, why: "Pressure is force per unit area and its SI derived unit is the pascal (Pa).", topic: "Pressure", difficulty: "foundation", sources: [{ label: "NIST — SI Derived Units", url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes" }] },
  { q: "During the water cycle, what is the name of the process in which liquid water becomes water vapour?", options: ["Condensation", "Evaporation", "Freezing", "Deposition"], answer: 1, why: "Evaporation is the change from liquid water to water vapour; it is an important part of the water cycle.", topic: "Water cycle", difficulty: "foundation", sources: [{ label: "USGS — Water Cycle", url: "https://www.usgs.gov/special-topics/water-science-school/science/water-cycle" }] },
  { q: "What is the primary role of DNA in living organisms?", options: ["To store hereditary information", "To pump blood", "To digest food", "To transport oxygen in red blood cells"], answer: 0, why: "DNA carries genetic instructions used in growth, development, functioning and reproduction.", topic: "Genetics", difficulty: "intermediate", sources: [{ label: "National Human Genome Research Institute — DNA Fact Sheet", url: "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet" }] },
  { q: "Why can sound not travel through a perfect vacuum?", options: ["It requires a material medium to transmit vibrations", "It travels only through metals", "Its frequency becomes zero", "Vacuum absorbs all sound energy"], answer: 0, why: "Sound is a mechanical wave and needs particles in a medium to pass on vibrations; a perfect vacuum has no such particles.", topic: "Sound waves", difficulty: "intermediate", sources: [{ label: "NASA — Basics of Spaceflight", url: "https://science.nasa.gov/learn/basics-of-space-flight/" }] },
];

export const ICT: Mcq[] = [
  {
    q: "What does the abbreviation ICT stand for?",
    options: ["Information and Communication Technology", "Integrated Computer Transfer", "Internet Control Technique", "Information Coding Tool"],
    answer: 0,
    why: "ICT means Information and Communication Technology. It covers digital tools and systems used to create, process, store and communicate information.",
    topic: "ICT fundamentals",
    difficulty: "foundation"
  },
  {
    q: "Which statement correctly distinguishes computer hardware from software?",
    options: ["Hardware is physical equipment; software is the instructions and programs it runs.", "Hardware is always online; software always works offline.", "Hardware means files; software means cables.", "Hardware and software are two names for the same thing."],
    answer: 0,
    why: "Hardware refers to physical components such as a keyboard or processor. Software consists of programs and instructions used by the computer.",
    topic: "Hardware and software",
    difficulty: "foundation"
  },
  {
    q: "What is the primary role of a computer's CPU?",
    options: ["To display images on the monitor only", "To execute instructions and process data", "To store files permanently when power is off", "To connect a computer to a wireless network"],
    answer: 1,
    why: "The Central Processing Unit executes program instructions and performs processing operations. It is not the same as long-term storage or a network adapter.",
    topic: "Computer hardware",
    difficulty: "foundation",
    sources: [{ label: "ODNI Cyber Explore — computer components", url: "https://www.odni.gov/ncsc/e-Learning_CyberExplore/pdf/Cyber_Explore_Transcript.pdf" }]
  },
  {
    q: "Which description best fits RAM in a typical computer?",
    options: ["Long-term removable storage", "Temporary working memory used by active programs", "A device that routes internet traffic", "A program that protects against phishing"],
    answer: 1,
    why: "RAM holds data and instructions that the system is actively using. It is volatile memory, so its contents are normally lost when power is removed.",
    topic: "Memory and storage",
    difficulty: "foundation",
    sources: [{ label: "ODNI Cyber Explore — computer components", url: "https://www.odni.gov/ncsc/e-Learning_CyberExplore/pdf/Cyber_Explore_Transcript.pdf" }]
  },
  {
    q: "Which task is normally performed by an operating system?",
    options: ["Managing hardware resources, files and running applications", "Manufacturing the computer's processor", "Providing electricity to the building", "Replacing every application installed by the user"],
    answer: 0,
    why: "An operating system coordinates system resources and provides services for applications and users.",
    topic: "Operating systems",
    difficulty: "foundation",
    sources: [{ label: "ODNI Cyber Explore — computer components", url: "https://www.odni.gov/ncsc/e-Learning_CyberExplore/pdf/Cyber_Explore_Transcript.pdf" }]
  },
  {
    q: "Which device is designed to retain files when a computer is switched off?",
    options: ["RAM module", "CPU register", "Solid-state drive (SSD)", "Processor cache"],
    answer: 2,
    why: "An SSD is non-volatile storage. Unlike ordinary RAM, it retains saved data when the device has no power.",
    topic: "Memory and storage",
    difficulty: "foundation"
  },
  {
    q: "A school connects computers in one building so they can share a printer and files. Which network type best describes this arrangement?",
    options: ["LAN", "WAN", "Satellite navigation system", "Standalone device"],
    answer: 0,
    why: "A Local Area Network (LAN) connects devices within a limited area such as a home, office or school building.",
    topic: "Computer networks",
    difficulty: "foundation"
  },
  {
    q: "What is the main purpose of the Domain Name System (DNS)?",
    options: ["To translate human-readable domain names into information used to locate internet services", "To increase a computer's physical memory", "To scan a keyboard for typing errors", "To encrypt every file stored on a device"],
    answer: 0,
    why: "DNS is a distributed naming system. It lets users access internet services through domain names rather than needing to remember numerical addresses.",
    topic: "Internet and networking",
    difficulty: "intermediate",
    sources: [{ label: "IETF — Domain Names: Concepts and Facilities (RFC 1034)", url: "https://www.rfc-editor.org/rfc/rfc1034" }]
  },
  {
    q: "In ordinary web browsing, what does HTTP define?",
    options: ["Rules for request-and-response communication between web clients and servers", "The physical size of a monitor", "A method for charging a laptop battery", "A format used only for spreadsheet formulas"],
    answer: 0,
    why: "HTTP is a stateless application-level protocol used for communication between clients and servers on the web.",
    topic: "Web and internet",
    difficulty: "intermediate",
    sources: [{ label: "IETF — HTTP Semantics (RFC 9110)", url: "https://www.rfc-editor.org/rfc/rfc9110" }]
  },
  {
    q: "What additional protection is normally provided when a website uses HTTPS?",
    options: ["It guarantees that every statement on the website is true.", "It protects the connection using TLS, helping provide confidentiality and integrity in transit.", "It makes the device immune to all malware.", "It removes the need for a strong account password."],
    answer: 1,
    why: "HTTPS uses HTTP over a TLS-protected connection. Encryption and integrity protections help protect data while it travels between the browser and server; they do not guarantee that a site is trustworthy.",
    topic: "Web and internet",
    difficulty: "intermediate",
    sources: [{ label: "IETF — The Transport Layer Security (TLS) Protocol Version 1.3 (RFC 8446)", url: "https://www.rfc-editor.org/rfc/rfc8446" }]
  },
  {
    q: "An email claims to be from a trusted service and urgently asks you to enter your password through an unfamiliar link. What is the safest interpretation?",
    options: ["It may be a phishing attempt; verify through the service's official app or website instead of using the link.", "It is safe because the message uses the service's logo.", "Forward it to everyone so they can test the link.", "Reply with your password to confirm your identity."],
    answer: 0,
    why: "Phishing messages imitate trusted organisations to trick people into revealing information or taking unsafe actions. Avoid the link and report the suspicious message through the appropriate channel.",
    topic: "Cyber safety",
    difficulty: "foundation",
    sources: [{ label: "CISA — Cybersecurity 101", url: "https://www.cisa.gov/sites/default/files/publications/cybersecurity_101_tip_sheet_2022_092022.pdf" }]
  },
  {
    q: "What does multi-factor authentication (MFA) add to a sign-in process?",
    options: ["A second or additional type of evidence to verify the user's identity", "A second username that is shared with friends", "A guarantee that a device can never be compromised", "An automatic copy of every file to a printer"],
    answer: 0,
    why: "MFA requires more than one authentication factor, making account access harder to compromise if a password alone is exposed.",
    topic: "Cyber safety",
    difficulty: "intermediate",
    sources: [{ label: "NIST — Cybersecurity Basics", url: "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics" }]
  },
  {
    q: "Why should important files be backed up regularly?",
    options: ["A backup can help restore information if the original is lost, damaged or unavailable.", "A backup makes every file impossible to change.", "A backup automatically proves that a file is accurate.", "A backup removes the need to protect account access."],
    answer: 0,
    why: "A separate, usable backup supports recovery after accidental deletion, device failure or a security incident. Backups should be protected and periodically checked.",
    topic: "Data management and safety",
    difficulty: "foundation",
    sources: [{ label: "NIST — Cybersecurity Basics", url: "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics" }]
  },
];
;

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
