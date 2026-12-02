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
    name: "Frontend",
    items: ["React", "Vue.js", "JavaScript", "TypeScript", "HTML", "CSS", "Bootstrap"],
    blurb: "Building interactive and user-friendly interfaces."
  },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "Python", "Flask", "REST APIs"],
    blurb: "Developing server-side applications and APIs."
  },
  {
    name: "Databases",
    items: ["MongoDB", "Mongoose", "PostgreSQL", "SQL"],
    blurb: "Managing data, database design, and data integrity."
  },
  {
    name: "Cloud & Tools",
    items: ["AWS", "Docker", "Git", "GitHub", "Linux", "Railway"],
    blurb: "Working with deployment, development tools, and infrastructure."
  },
  {
    name: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL"],
    blurb: "Using different languages to solve problems and build software."
  },
  {
    name: "Core Concepts",
    items: ["Data Structures & Algorithms", "OOP", "Software Engineering", "User Authentication", "Access Control"],
    blurb: "Applying computer science fundamentals to software development."
  }
];

// Contact page: one row each. `value` is what's shown; `href` is where it
// goes when clicked (mailto: opens a new email).
export const CONTACTS = [
  { label: "Email", value: "namlbui.dev@gmail.com", href: "mailto:namlbui.dev@gmail.com" },
  { label: "GitHub", value: "github.com/Namb01", href: "https://github.com/Namb01" },
  { label: "LinkedIn", value: "linkedin.com/in/namlbui", href: "https://www.linkedin.com/in/namlbui" },
];
