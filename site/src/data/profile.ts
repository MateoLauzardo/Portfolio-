// All site content. Source: references/resume/December_resume.pdf (owner's December résumé).
// Nothing here may be invented: anything the résumé doesn't say stays out (see specs/inbox.md).

export const profile = {
  name: "Mateo Lauzardo",
  initials: "ML",
  userFolder: "MateoLauzardo",
  loginSubtitle: "Software Engineer • FIU",
  tagline: "Computer Science at FIU. Software Engineer at Dakota Matting.",
  updated: "December 2026",
  // Shown in About. Each sentence restates résumé facts only.
  bio: [
    "I'm studying Computer Science at Florida International University and working as a Software Engineer at Dakota Matting.",
    "I build AI-powered tools with Python, FastAPI and Claude. My estimating tool cut estimate creation from hours to 60 seconds across 100+ estimates a day. I also mentor: 1,000+ students as a CodePath Tech Fellow.",
  ],
  current: [
    "FIU Computer Science",
    "Software Engineer at Dakota Matting",
    "AWS Solutions Architect – Associate in progress",
  ],
  info: [
    { label: "Education", value: "Florida International University — B.A. in Computer Science (Expected December 2027), GPA 3.75" },
    { label: "Role", value: "Software Engineer — Dakota Matting (Hybrid)" },
    { label: "Certification", value: "AWS Solutions Architect – Associate (In Progress)" },
  ],
  // Phone number is on the résumé but deliberately not shown (inbox: default hidden).
  contact: {
    email: "mateo.lauzardo@hotmail.com",
    linkedin: { label: "linkedin.com/in/mateo-lauzardo", url: "https://www.linkedin.com/in/mateo-lauzardo" },
    github: { label: "github.com/MateoLauzardo", url: "https://github.com/MateoLauzardo" },
  },
  resumeUrl: "/resume.pdf",
};

export interface Project {
  id: string;
  name: string;
  summary: string;
  tech: string[];
  dates: string;
  metric: string;
  bullets: string[];
}

export const projects: Project[] = [
  {
    id: "hackathon",
    name: "Google Hackathon, 2nd Place",
    summary: "A Chrome extension for real-time translation and AI voice playback of web pages.",
    tech: ["JavaScript", "Azure Speech SDK", "Chrome MV3", "AudioWorklet"],
    dates: "Sep. 2025",
    metric: "2nd place against 2,500+ participants",
    bullets: [
      "Won Google's Challenge at Florida's most popular Hackathon against 2,500+ other participants.",
      "Developed a Chrome Extension enabling real-time translation and AI voice playback via Azure Speech SDK, allowing users to instantly comprehend foreign-language web content without leaving the page.",
      "Leveraged Chrome MV3 tab audio capture and an AudioWorklet that batches audio into 21ms chunks, downsampled to 16kHz PCM and streamed into the Azure Speech SDK for low-latency, real-time transcription.",
    ],
  },
  {
    id: "prep-bot",
    name: "FIU Interview Prep Bot",
    summary: "A Discord bot that pairs FIU students for mock interviews and delivers internship listings.",
    tech: ["Python", "GitHub Actions", "Discord", "Railway"],
    dates: "Nov. 2025 – Present",
    metric: "7,000+ internship postings delivered",
    bullets: [
      "Built a Discord bot for FIU's “Panthers to FAANG” community that matches students into 1-on-1 mock interviews by difficulty, assigning NeetCode problems, alternating roles, and posting a daily LeetCode challenge.",
      "Automated a serverless job-scraping pipeline with GitHub Actions scheduled workflows that parses, filters, and deduplicates listings 4x daily, delivering 7,000+ internship postings to students through Discord webhooks.",
      "Architected an async, event-driven bot on Railway that provisions permission-locked voice rooms, auto-tears them down on disconnect, and handles Discord rate limits with exponential backoff retries.",
    ],
  },
  {
    id: "sympy",
    name: "SymPy, Open-Source Contribution",
    summary: "A fix for a wrong-result bug in SymPy's assumptions engine, with regression tests.",
    tech: ["Python", "Pytest", "GitHub Actions"],
    dates: "Sep. 2026 – Present",
    metric: "Fix passed all 46 CI checks",
    bullets: [
      "Contributed to SymPy, the leading open-source Python computer algebra library and a core dependency of PyTorch, used in over 17,000 repositories with 140M+ monthly downloads.",
      "Analyzed SymPy's assumptions engine and predicate-handler architecture, reproducing edge cases with Pytest and tracing logic across modules to isolate the root cause of a wrong-result bug.",
      "Built a fix with regression tests so SymPy no longer treats undefined results like ∞ − ∞ and 0 · ∞ as valid numbers, passing all 46 CI checks.",
    ],
  },
];

export interface Position {
  role: string;
  org: string;
  dates: string;
  place: string;
  bullets: string[];
}

export const experience: Position[] = [
  {
    role: "Software Engineer",
    org: "Dakota Matting",
    dates: "May 2026 – Present",
    place: "Hybrid",
    bullets: [
      "Built an AI-powered internal tool with Python, FastAPI, and Claude that automates the company's manual estimating process, cutting estimate creation from hours to 60 seconds across 100+ estimates daily.",
      "Engineered a Python script that retrieves comparable past bids through Cosmos DB vector search with Voyage embeddings, and re-prices every AI-drafted line against live ERP rates through MCP tools that authenticate with each estimator's own Microsoft Entra token.",
      "Provisioned the company's Azure subscription with Bicep infrastructure as code, creating resource groups and databases per project, storing secrets in Key Vault, and isolating dev and production environments.",
      "Served as Scrum Master for a new RFP-automation platform built on FastAPI, React, PostgreSQL/PostGIS, and Azure, leading sprint planning and code reviews across a 6-phase Agile roadmap.",
    ],
  },
  {
    role: "Tech Fellow",
    org: "CodePath",
    dates: "Sep. 2025 – Jun. 2026",
    place: "Remote",
    bullets: [
      "Mentored 1,000+ students across CodePath's 10-week Technical Interview Prep courses, fielding 100+ technical questions and providing individualized guidance to accelerate student understanding.",
      "Guided 6 student teams of 4–6 members through full software development project cycles.",
      "Invested 20+ hours/week beyond scheduled duties, earning Top Teaching Assistant from student surveys.",
    ],
  },
  {
    role: "Peer Mentor",
    org: "FIU Tech Internships",
    dates: "Apr. 2026 – May 2026",
    place: "Miami, FL",
    bullets: [
      "Mentored a cohort of students through their software engineering internships.",
      "Ran Scrum ceremonies for the cohort and provided technical assistance and advice as needed.",
    ],
  },
  {
    role: "BUILD Committee",
    org: "INIT",
    dates: "Jan. 2024 – Jan. 2026",
    place: "Miami, FL",
    bullets: [
      "Led a student development initiative, mentoring 100+ members and forming 11+ project teams.",
      "Streamlined communication between members and the executive board, keeping key initiatives on schedule.",
      "Planned and ran events for 100+ participants, boosting program visibility and engagement.",
    ],
  },
];

// Grouped from the résumé's Skills and Cloud lines, plus tools named in its bullets.
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Java", "TypeScript", "JavaScript"] },
  { group: "Frameworks", items: ["Django", "FastAPI", "React"] },
  { group: "AI", items: ["Agentic AI", "RAG", "MCP", "Claude", "Vector search"] },
  { group: "Databases", items: ["PostgreSQL", "PostGIS", "Cosmos DB"] },
  { group: "Cloud", items: ["AWS EC2", "AWS S3", "AWS Lambda", "AWS IAM", "Azure", "Bicep", "Key Vault"] },
  { group: "DevOps & Tools", items: ["Docker", "Git", "CI/CD", "GitHub Actions", "Pytest"] },
];

export const certification = "AWS Solutions Architect – Associate (In Progress)";

// Windows that exist on the desktop, in icon order. `href` = opens a link instead of a window.
export const desktopItems = [
  { id: "about", label: "About", icon: "computer" },
  { id: "projects", label: "Projects", icon: "folder" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "skills", label: "Skills", icon: "gear" },
  { id: "contact", label: "Contact", icon: "mail" },
  { id: "resume", label: "Resume", icon: "document" },
  { id: "github", label: "GitHub", icon: "drive", href: "https://github.com/MateoLauzardo" },
  { id: "linkedin", label: "LinkedIn", icon: "people", href: "https://www.linkedin.com/in/mateo-lauzardo" },
] as const;

export type IconName =
  | "computer" | "folder" | "briefcase" | "gear" | "mail" | "document" | "drive" | "people"
  | "power" | "logoff" | "back" | "forward" | "up" | "go" | "volume" | "network" | "theme" | "start";
