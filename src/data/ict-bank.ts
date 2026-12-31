import type { Mcq } from "./question-types.ts";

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
    sources: [{ label: "CISA — Avoid Phishing Scams Tip Sheet", url: "https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-Phishing-Tip-Sheet.pdf" }]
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
  { q: "What is the smallest basic unit of digital information?", options: ["Byte","Bit","Kilobyte","Pixel"], answer: 1, why: "A bit is a binary digit and can represent one of two values, commonly written as 0 or 1.", topic: "Digital information", difficulty: "foundation", sources: [{"label":"NIST — Computer Security Resource Center Glossary","url":"https://csrc.nist.gov/glossary"}] },
  { q: "How many bits are in one byte in the standard modern definition?", options: ["4","8","16","32"], answer: 1, why: "A byte is defined as a group of eight bits.", topic: "Digital information", difficulty: "foundation", sources: [{"label":"NIST — Computer Security Resource Center Glossary","url":"https://csrc.nist.gov/glossary"}] },
  { q: "In a spreadsheet, which symbol commonly begins a formula?", options: ["#","=","&","@"], answer: 1, why: "Spreadsheet formulas commonly begin with an equals sign, followed by a calculation or function.", topic: "Spreadsheet skills", difficulty: "foundation", sources: [{"label":"Microsoft Support — Enter a Formula","url":"https://support.microsoft.com/en-us/excel/enter-a-formula"}] },
  { q: "In a relational database table, what does a row normally represent?", options: ["A single record","The database software","A network connection","A calculation formula"], answer: 0, why: "A row represents one record, while columns define the attributes or fields stored for each record.", topic: "Databases", difficulty: "foundation", sources: [{"label":"PostgreSQL Documentation — Database Concepts","url":"https://www.postgresql.org/docs/current/tutorial-concepts.html"}] },
  { q: "What is the main purpose of SQL in relational database systems?", options: ["Edit photographs","Query and manage structured data","Design computer processors","Transmit radio signals"], answer: 1, why: "SQL is a language used to define, query and modify data in relational database systems.", topic: "Databases", difficulty: "foundation", sources: [{"label":"PostgreSQL Documentation — SQL Language","url":"https://www.postgresql.org/docs/current/sql.html"}] },
  { q: "What does encryption do to readable information?", options: ["Converts it into a protected form that requires the correct key to recover","Deletes all copies automatically","Guarantees that the information is accurate","Makes the information public"], answer: 0, why: "Encryption transforms plaintext into ciphertext so that it cannot normally be understood without the appropriate key.", topic: "Cybersecurity", difficulty: "intermediate", sources: [{"label":"NIST — Cryptographic Standards and Guidelines","url":"https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines"}] },
  { q: "What is a primary function of a network firewall?", options: ["Filter network traffic according to security rules","Increase the physical size of a screen","Write documents automatically","Replace the operating system"], answer: 0, why: "A firewall monitors and filters network traffic according to defined security policies.", topic: "Network security", difficulty: "foundation", sources: [{"label":"CISA — Understanding Firewalls","url":"https://www.cisa.gov/news-events/news/understanding-firewalls"}] },
  { q: "What is the purpose of a web browser's cache?", options: ["Store temporary copies of resources to help pages load efficiently","Replace the internet service provider","Encrypt every file on the device","Create a permanent backup of all accounts"], answer: 0, why: "A browser cache stores copies of some web resources so they may be reused, reducing repeat downloads and improving performance.", topic: "Web and internet", difficulty: "intermediate", sources: [{"label":"MDN — HTTP Caching","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching"}] },
  { q: "Which description best matches cloud computing?", options: ["On-demand access to shared computing resources over a network","A computer that can operate only during rain","A method of printing without paper","A private folder stored only on a keyboard"], answer: 0, why: "Cloud computing provides on-demand network access to shared configurable computing resources, such as storage, servers and applications.", topic: "Cloud computing", difficulty: "intermediate", sources: [{"label":"NIST — The NIST Definition of Cloud Computing","url":"https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf"}] },
  { q: "What does a version-control system help a software team do?", options: ["Track changes to files and coordinate work over time","Increase the speed of a monitor refresh rate","Replace all software testing","Prevent every programming error automatically"], answer: 0, why: "Version control records changes, supports comparison and helps teams collaborate on files and code.", topic: "Software development", difficulty: "intermediate", sources: [{"label":"Git Documentation — Getting Started","url":"https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control"}] },
  { q: "What is the main purpose of alternative text for an informative image on a web page?", options: ["Describe the image's relevant information for people using assistive technology","Make the image file larger","Automatically translate the entire website","Hide the image from all browsers"], answer: 0, why: "Alternative text communicates the purpose or information of an image to people who cannot see it, including many screen-reader users.", topic: "Digital accessibility", difficulty: "foundation", sources: [{"label":"W3C WAI — Images Tutorial","url":"https://www.w3.org/WAI/tutorials/images/"}] },
  { q: "Which statement about a spreadsheet cell reference A1 is correct?", options: ["A refers to the column and 1 refers to the row","A refers to the row and 1 refers to the sheet","It always refers to a chart","It is an internet address"], answer: 0, why: "In common spreadsheet notation, letters identify columns and numbers identify rows.", topic: "Spreadsheet skills", difficulty: "foundation", sources: [{"label":"Microsoft Support — Create or Change a Cell Reference","url":"https://support.microsoft.com/en-us/excel/create-or-change-a-cell-reference"}] },
  { q: "What is the main benefit of using a unique password for each important account?", options: ["A breach of one service is less likely to expose other accounts","It makes every device faster","It removes the need for software updates","It guarantees that phishing messages cannot arrive"], answer: 0, why: "Unique passwords reduce the risk that a password exposed by one service can be reused to access another account.", topic: "Cybersecurity", difficulty: "foundation", sources: [{"label":"CISA — Use Strong Passwords","url":"https://www.cisa.gov/secure-our-world/use-strong-passwords"}] },
  { q: "Which practice helps make a digital document easier for more people to read?", options: ["Use clear headings and meaningful structure","Use colour alone to communicate every instruction","Use tiny text throughout","Place all content in one unbroken paragraph"], answer: 0, why: "Clear headings and logical structure help people navigate and understand documents, including users of assistive technologies.", topic: "Digital accessibility", difficulty: "foundation", sources: [{"label":"W3C WAI — COGA and Content Structure","url":"https://www.w3.org/WAI/tips/writing/"}] },
  { q: "What is the usual role of a presentation slide deck?", options: ["Organise key ideas and supporting visuals for an audience","Store the computer's operating system","Replace all source research","Guarantee that a speaker's claims are correct"], answer: 0, why: "A slide deck organises and presents key ideas, with text and visuals supporting the speaker's explanation.", topic: "Productivity tools", difficulty: "foundation", sources: [{"label":"Microsoft Support — Basic Tasks for Creating a PowerPoint Presentation","url":"https://support.microsoft.com/en-us/powerpoint/basic-tasks-for-creating-a-powerpoint-presentation"}] },
];
;
