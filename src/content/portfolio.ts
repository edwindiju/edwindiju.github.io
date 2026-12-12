// All of the portfolio's words and links live here, so content changes never touch layout code.

export const profile = {
  name: "Edwin Diju",
  initials: "ED",
  status: "Open to learning & collaborating",
  tagline: "I build things with code.",
  lead: "Computer Science engineering student at Rajagiri School of Engineering and Technology, turning curiosity into clean, useful software.",
};

export const contact = {
  email: "edwindiju@gmail.com",
  github: "https://github.com/edwindiju",
  linkedin: "https://www.linkedin.com/in/edwin-diju-371496411/",
};

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  heading: "Student. Builder. Problem solver.",
  body: "I’m a first-year CSE student who enjoys learning how things work, from C programming fundamentals to the physics and electronics behind modern devices. I like turning what I learn into tidy notes, tools and small projects.",
  stats: [
    { value: 1, suffix: "", label: "Year in CSE" },
    { value: 5, suffix: "", label: "Projects & sheets" },
    { value: 100, suffix: "%", label: "Curiosity" },
  ],
  exploring: ["C programming", "Web design", "Engineering physics", "Electronics"],
};

export const skills = [
  { name: "HTML & CSS", level: 75 },
  { name: "JavaScript", level: 60 },
  { name: "C Programming", level: 70 },
  { name: "Technical Writing", level: 80 },
];

export type ProjectIcon = "code" | "rings" | "formula" | "talk";

export const projects: { icon: ProjectIcon; title: string; description: string; tags: string[] }[] =
  [
    {
      icon: "code",
      title: "C Code Book",
      description:
        "A collection of C programs with outputs and notes, organised in a clean lab-record format.",
      tags: ["C", "Algorithms"],
    },
    {
      icon: "rings",
      title: "Newton’s Rings Simulation",
      description:
        "A simulation write-up of ring diameters and orders for the interference experiment.",
      tags: ["Physics", "Simulation"],
    },
    {
      icon: "formula",
      title: "Engineering Formula Sheets",
      description:
        "Compact revision sheets covering electronics, circuits and optics for quick exam prep.",
      tags: ["Electronics", "Study tools"],
    },
    {
      icon: "talk",
      title: "The Cheap Trap",
      description: "A presentation and IEEE-style report built for English for Engineers.",
      tags: ["Writing", "Presenting"],
    },
  ];
