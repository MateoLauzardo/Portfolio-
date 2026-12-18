// All site content. Source: references/resume/resume_datadog.pdf (owner's latest résumé, 2026-12-18),
// photos from references/owner/. Nothing here may be invented: anything the owner hasn't given stays a
// visible [placeholder] (see specs/inbox.md).
import { asset } from "../lib/url";

export const profile = {
  name: "Mateo Lauzardo",
  initials: "ML",
  photo: asset("me/face.jpg"),
  userFolder: "MateoLauzardo",
  loginSubtitle: "Software Engineer • FIU",
  tagline: "Computer Science at FIU. Software Engineer at Dakota Matting.",
  updated: "December 2026",
  // Shown in About. Each sentence restates résumé facts only.
  bio: [
    "I'm studying Computer Science at Florida International University and working as a Software Engineer at Dakota Matting.",
    "I built an AI-powered estimating tool with Python, FastAPI and Claude that cut estimate creation from hours to 60 seconds across 100+ estimates a day. As a CodePath Tech Fellow, I mentored 1,000+ students.",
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
  resumeUrl: asset("resume.pdf"),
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
    id: "datadog",
    name: "Datadog Agent, Open-Source Contribution",
    summary: "A fix for a 10-second hang on certificate failures in Datadog's integrations-core, with regression tests.",
    tech: ["Python", "Pytest", "GitHub Actions"],
    dates: "Dec. 2026 – Present",
    metric: "100% patch coverage across 900+ CI jobs",
    bullets: [
      "Contributed to Datadog's integrations-core, the open-source Python repo powering the Datadog Agent for 32,000+ customers, including 48% of the Fortune 500.",
      "Traced a 10-second hang on certificate failures to the shared base package's AIA chasing logic, where URLs without a port connected to port 0.",
      "Fixed it by defaulting to port 443 and adding Pytest regression tests, reaching 100% patch coverage across 900+ CI jobs.",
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
    dates: "May 2026 – Dec 2026",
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

// Hobbies (My Pictures window). Photos, titles and text from the owner (references/owner/hobbies/; text given
// in chat 2026-12-18).
export interface Hobby {
  id: string;
  title: string;
  caption: string;
  text: string;
  src: string;
  thumb: string;
  alt: string;
}
export const hobbies: Hobby[] = [
  {
    id: "film", title: "Film", caption: "Favourite movie: Whiplash", text: "My favourite movie is Whiplash.",
    src: asset("me/film.jpg"), thumb: asset("me/film-thumb.jpg"),
    alt: "Movie still: a man and a woman in a yellow dress on a bench above city lights at dusk",
  },
  {
    id: "music", title: "Music", caption: "Guitar and violin", text: "I play guitar and violin.",
    src: asset("me/music.jpg"), thumb: asset("me/music-thumb.jpg"),
    alt: "A jazz band playing saxophone, trumpet and drums in a small, warmly lit venue",
  },
  {
    id: "rock-climbing", title: "Rock climbing", caption: "Climbing events",
    text: "I've taken part in professional rock climbing events.",
    src: asset("me/rockclimb.jpg"), thumb: asset("me/rockclimb-thumb.jpg"),
    alt: "A climber bouldering on an indoor wall with colourful holds at Velocity Miami",
  },
  {
    id: "hiking", title: "Hiking", caption: "My hiking crew", text: "My hiking crew.",
    src: asset("me/hiking.jpg"), thumb: asset("me/hiking-thumb.jpg"),
    alt: "Two friends standing on a large tree stump in a park under oak trees",
  },
  {
    id: "gaming", title: "Gaming", caption: "Dark Souls, World of Warcraft, Minecraft",
    text: "I play Dark Souls, World of Warcraft and Minecraft.",
    src: asset("me/darksouls.jpg"), thumb: asset("me/darksouls-thumb.jpg"),
    alt: "Dark Souls III cover art: an armoured knight with a sword against a burning yellow sky",
  },
  {
    id: "manga", title: "Manga", caption: "One Piece, The Climber, Black Clover",
    text: "I read One Piece, The Climber and Black Clover.",
    src: asset("me/onepiece.jpg"), thumb: asset("me/onepiece-thumb.jpg"),
    alt: "One Piece manga volume cover with Luffy and his crew celebrating",
  },
];

// Windows that exist on the desktop, in icon order (ref-01). `href` = opens a link instead of a window.
export const desktopItems = [
  { id: "about", label: "About", icon: "computer" },
  { id: "projects", label: "Projects", icon: "folder" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "skills", label: "Skills", icon: "gear" },
  { id: "contact", label: "Contact", icon: "mail" },
  { id: "hobbies", label: "Hobbies", icon: "paint" },
  { id: "resume", label: "Resume", icon: "document" },
  { id: "github", label: "GitHub", icon: "drive", href: "https://github.com/MateoLauzardo" },
  { id: "linkedin", label: "LinkedIn", icon: "people", href: "https://www.linkedin.com/in/mateo-lauzardo" },
] as const;

export type IconName =
  | "computer" | "folder" | "briefcase" | "gear" | "mail" | "document" | "drive" | "people"
  | "power" | "logoff" | "back" | "forward" | "up" | "go" | "volume" | "network" | "theme" | "start"
  | "paint" | "standby" | "restart";
