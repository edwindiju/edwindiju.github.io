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

export const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
] as const;

export const contactLinks = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "GitHub", value: "@edwindiju", href: contact.github },
  { label: "LinkedIn", value: "/in/edwin-diju", href: contact.linkedin },
];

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

export const skills = ["HTML & CSS", "JavaScript", "C Programming", "Python", "Technical Writing"];

export type ProjectIcon = "code" | "rings" | "formula" | "talk";
export type ProjectCategory = "code" | "science" | "writing";

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "code", label: "Code" },
  { id: "science", label: "Science" },
  { id: "writing", label: "Writing" },
];

export const projectsLead = "A mix of code, science and writing. Filter by type to explore.";

export const projects: {
  icon: ProjectIcon;
  category: ProjectCategory;
  title: string;
  description: string;
  tags: string[];
}[] = [
  {
    icon: "code",
    category: "code",
    title: "C Code Book",
    description:
      "A collection of C programs with outputs and notes, organised in a clean lab-record format.",
    tags: ["C", "Algorithms"],
  },
  {
    icon: "rings",
    category: "science",
    title: "Newton’s Rings Simulation",
    description:
      "A simulation write-up of ring diameters and orders for the interference experiment.",
    tags: ["Physics", "Simulation"],
  },
  {
    icon: "formula",
    category: "science",
    title: "Engineering Formula Sheets",
    description:
      "Compact revision sheets covering electronics, circuits and optics for quick exam prep.",
    tags: ["Electronics", "Study tools"],
  },
  {
    icon: "talk",
    category: "writing",
    title: "The Cheap Trap",
    description: "A presentation and IEEE-style report built for English for Engineers.",
    tags: ["Writing", "Presenting"],
  },
];
