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
