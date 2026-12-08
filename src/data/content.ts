// The words on the Projects, Skills and Contact pages. (The About page's
// text is in src/components/cards/AboutCard.astro, since it's a few
// paragraphs.)

// Projects page: one tile each, best first. `stack` is shown as one tag per
// tool ("React / Node.js"). `repo` links to the code; add `live` with the
// site's address once a project is deployed, and a "Live demo" link appears.
// `note` is a short plain label in the same spot, for a project without
// public links (like a team or school project). Add `image` (a file in
// public/) for a screenshot; until then the cover is left blank.
type Project = {
  name: string;
  stack: string;
  blurb: string;
  repo?: string;
  live?: string;
  note?: string;
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Thirteen",
    stack: "React / TypeScript / Node.js / WebSockets / Vitest",
    blurb:
      "Tiến Lên, the Vietnamese card game, in the browser. Play against computer opponents or with friends in online rooms that sync in real time over WebSockets. The rules engine, AI and lobby are covered by tests.",
    repo: "https://github.com/Namb01/thirteen",
    live: "https://thirteen-gaav.onrender.com",
  },
  {
    name: "SportsCourt",
    stack: "React Native / TypeScript / Expo / Node.js / Express",
    blurb:
      "A mobile app that helps students create, find and join pickup sports games. I led frontend on a 5-person team, taking it from a Figma prototype to an app deployed to U-M students, with search by sport, skill level and location and an embedded campus map.",
    note: "Capstone · Team of 5",
  },
  {
    name: "Dance Choreography Tracker",
    stack: "React / Node.js / Express / MongoDB",
    blurb:
      "A full-stack MERN app for dancers to save choreography videos, track learning progress, and organize routines by style and difficulty.",
    repo: "https://github.com/Namb01/dance-choreo-tracker",
  },
];

export const SKILLS = [
  {
    name: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C++", "HTML", "CSS"],
    blurb: "TypeScript and JavaScript across my web, mobile, and game projects."
  },
  {
    name: "Frontend",
    items: ["React", "React Native", "Expo", "Vue.js", "Bootstrap", "Vite"],
    blurb: "Built the SportsCourt mobile UI and the Thirteen game client."
  },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "Flask", "REST APIs", "WebSockets"],
    blurb: "Real-time multiplayer for Thirteen and REST APIs for my MERN app."
  },
  {
    name: "Databases",
    items: ["MongoDB", "Mongoose", "PostgreSQL"],
    blurb: "Designed data models and queries for full-stack apps."
  },
  {
    name: "Cloud & Tools",
    items: ["AWS", "Docker", "Git", "GitHub", "Linux", "Railway", "Figma"],
    blurb: "Deploying and maintaining apps, from Figma prototype to production."
  },
  {
    name: "Core Concepts",
    items: ["Data Structures & Algorithms", "OOP", "Testing", "User Authentication", "Access Control"],
    blurb: "Applying CS fundamentals to the software I build."
  }
];

// Contact page: one row each. `value` is what's shown; `href` is where it
// goes when clicked (mailto: opens a new email).
export const CONTACTS = [
  { label: "Email", value: "namlbui.dev@gmail.com", href: "mailto:namlbui.dev@gmail.com" },
  { label: "GitHub", value: "github.com/Namb01", href: "https://github.com/Namb01" },
  { label: "LinkedIn", value: "linkedin.com/in/namlbui", href: "https://www.linkedin.com/in/namlbui" },
];
