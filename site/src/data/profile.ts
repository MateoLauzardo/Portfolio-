// All site content. Source: references/resume/new_resume.pdf (owner's latest résumé, 2026-12-20) and
// references/resume/more_projects.pdf (extra projects), photos from references/owner/. Nothing here may be invented: anything the owner hasn't given stays a
// visible [placeholder] (see specs/inbox.md).
import { asset } from "../lib/url";

export const profile = {
  name: "Mateo Lauzardo",
  initials: "ML",
  photo: asset("me/face.jpg"),
  userFolder: "MateoLauzardo",
  loginSubtitle: "Software Engineer • FIU",
  tagline: "CS @ FIU | Prev SWE @ Dakota | Break Through Tech PM | 2x CodePath TF | INIT Build Committee | ColorStack Member",
  updated: "December 2026",
  // Shown in About: who the owner is, from their own words (hobbies, chat 2026-12-18/20) and résumé.
  bio: [
    "I'm a Computer Science student at FIU who loves building things, from a VS Code extension that hides comment clutter to a Minecraft bot that mines for me. Helping other people learn is a big part of who I am: I've mentored students through CodePath and FIU's internship programs.",
    "Outside of code, I've been video editing for 7 years, including professional work for artists like Yeat, and I've won editing competitions. I play guitar and violin, take part in rock climbing events and go hiking with my crew. To wind down I'm usually playing Dark Souls, World of Warcraft or Minecraft, or reading One Piece, The Climber or Black Clover. My favourite movie is Whiplash.",
  ],
  current: [
    "FIU Computer Science",
    "Software Engineer at FIU – TTA",
    "AWS Solutions Architect – Associate in progress",
  ],
  info: [
    { label: "Education", value: "Florida International University — B.A. in Computer Science (Expected December 2027), GPA 3.75" },
    { label: "Role", value: "Software Engineer — Florida International University – TTA (Miami, FL)" },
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
  /** GitHub repo (owner's public repos, github.com/MateoLauzardo). */
  url?: string;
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
      "Developed a Chrome Extension for real-time translation and AI voice playback via Azure Speech SDK.",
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
      "Traced a 10-second hang on certificate failures to AIA chasing logic connecting to port 0.",
      "Fixed it by defaulting to port 443 with Pytest regression tests, reaching 100% patch coverage across 900+ CI jobs.",
    ],
    url: "https://github.com/MateoLauzardo/integrations-core",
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
      "Analyzed SymPy's assumptions engine, reproducing edge cases with Pytest to isolate a wrong-result bug.",
      "Built a fix with regression tests so SymPy no longer treats undefined results like ∞ − ∞ and 0 · ∞ as valid numbers, passing all 46 CI checks.",
    ],
    url: "https://github.com/MateoLauzardo/sympy",
  },
  {
    id: "beets",
    name: "Beets, Open-Source Contribution",
    summary: "A security fix so Beets' Spotify and Plex plugins no longer save login tokens other users can read.",
    tech: ["Python", "POSIX File Permissions"],
    dates: "Sep. 2026",
    metric: "Fixed security issue #6984",
    bullets: [
      "Contributed to Beets, the open-source Python music library manager with 15.4k GitHub stars and 730+ contributors.",
      "Fixed a security issue (#6984) where the Spotify and Plex plugins saved login tokens readable by other users on the system.",
      "Locked down token files with os.open and 0600 permissions, plus an explicit chmod to secure files left by older versions.",
    ],
    url: "https://github.com/MateoLauzardo/09-11-26_beets_fork_contribute",
  },
  {
    id: "comment-hider",
    name: "MTZ Comment Hider, VS Code Extension",
    summary: "A VS Code extension that hides plain comments while keeping tagged ones (TODO, FIXME, NOTE) visible.",
    tech: ["JavaScript", "Python", "VS Code API"],
    dates: "Jul. 2026 – Sep. 2026",
    metric: "Toggled from the status bar, refreshes live as you type",
    bullets: [
      "Built a VS Code extension that hides plain comments while keeping tagged ones (TODO, FIXME, NOTE) visible, toggled from the status bar.",
      "Bridged JavaScript and Python over stdin, returning JSON line/column ranges rendered as VS Code decorations that refresh live as you type.",
      "Used Python's built-in tokenizer so a # inside a string is never hidden, and fixed a Windows crash on non-ASCII files by forcing UTF-8 stdin.",
    ],
    url: "https://github.com/MateoLauzardo/09-01-26_VSCODE_EXTENSION_MTZ",
  },
  {
    id: "speech-reader",
    name: "Highlight-to-Speech Reader",
    summary: "A desktop tool that reads any highlighted text aloud in a natural AI voice, toggled with a hotkey.",
    tech: ["Python", "Hugging Face Transformers", "PyTorch"],
    dates: "Jul. 2026",
    metric: "Runs Meta's MMS neural TTS model locally",
    bullets: [
      "Built a desktop tool that reads any highlighted text aloud in a natural AI voice, toggled with a hotkey.",
      "Captured selections from any app with pynput by simulating Ctrl+C and reading the clipboard.",
      "Ran Meta's MMS neural TTS model locally via a Transformers pipeline, replacing a vLLM-based model so it runs cleanly on Windows.",
    ],
    url: "https://github.com/MateoLauzardo/07-16-26_highlight_audio_project",
  },
  {
    id: "minecraft-bot",
    name: "Autonomous Minecraft Mining Bot",
    summary: "A Python bot that follows its owner and mines on chat commands, driving Mineflayer through a JavaScript bridge.",
    tech: ["Python", "JavaScript", "Mineflayer"],
    dates: "Jun. 2026",
    metric: "A* pathfinding and autonomous tunnel mining",
    bullets: [
      "Built a Python bot that controls the Node.js Mineflayer library through a JavaScript bridge, responding to owner chat commands.",
      "Used A* pathfinding to follow the player and mined a 2 × 1 tunnel at Y-level 12, using trigonometry on the bot's facing to pick blocks.",
      "Ran mining on a background thread that returns the bot when inventory is full, with event-driven logic to eat when health drops.",
    ],
    url: "https://github.com/MateoLauzardo/06-24-26_MineCraft_Bot",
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
      "Built an AI estimating tool with Python, FastAPI, and Claude, cutting estimate creation from hours to 60 seconds across 100+ estimates daily.",
      "Grounded AI estimates in real data using Cosmos DB vector search over past bids and live ERP pricing via MCP tools.",
      "Provisioned the company's Azure infrastructure with Bicep IaC, isolating dev and production environments.",
      "Led Scrum for a new RFP-automation platform (FastAPI, React, PostgreSQL, Azure) across a 6-phase Agile roadmap.",
    ],
  },
  {
    role: "Software Engineer",
    org: "Florida International University – TTA",
    dates: "Nov. 2025 – Present",
    place: "Miami, FL",
    bullets: [
      "Built a Discord bot for FIU's Panthers to FAANG community matching students into 1-on-1 mock interviews by difficulty.",
      "Automated a serverless job-scraping pipeline with GitHub Actions that filters and deduplicates listings 4x daily, delivering 7,000+ internship postings via Discord webhooks.",
      "Architected an async, event-driven bot with auto-managed voice rooms and exponential backoff retries.",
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
      "Co-designed and taught a web development workshop series for 30+ BTT Sprinternship students, using real codebases so they arrived ready to navigate repos and open pull requests.",
    ],
  },
];

// Grouped from the résumé's Skills and Cloud lines, plus tools named in its bullets.
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C++", "Python", "Java", "TypeScript", "JavaScript"] },
  { group: "Frameworks", items: ["Django", "FastAPI", "React"] },
  { group: "AI", items: ["Agentic AI", "RAG", "MCP", "Claude", "Vector search", "Hugging Face Transformers", "PyTorch"] },
  { group: "Databases", items: ["PostgreSQL", "PostGIS", "Cosmos DB"] },
  { group: "Cloud", items: ["AWS EC2", "AWS S3", "AWS Lambda", "AWS IAM", "Azure", "Bicep", "Key Vault"] },
  { group: "DevOps & Tools", items: ["Docker", "Git", "CI/CD", "GitHub Actions", "Pytest"] },
];

export const certification = "AWS Solutions Architect – Associate (In Progress)";

// Hobbies (My Pictures window). Photos, titles and text from the owner (references/owner/hobbies/; text given
// in chat 2026-12-18 and 2026-12-20).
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
  {
    id: "editing", title: "Editing", caption: "7 years, pro work for Yeat, competition wins",
    text: "I've been editing for 7 years. I've worked professionally for big artists such as Yeat and have won editing competitions.",
    src: asset("me/editing.png"), thumb: asset("me/editing-thumb.png"),
    alt: "Adobe After Effects logo",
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
