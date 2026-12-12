// All of the portfolio's words and links live here, so content changes never touch layout code.

export const profile = {
  name: "Edwin Diju",
  initials: "ED",
  status: "Open to learning & collaborating",
  tagline: "I build things with code.",
  lead: "A computer science engineering student at RSET.",
};

// Decorative code that drifts sideways behind the landing section: one array per row.
export const codeRows: string[][] = [
  ['#include <stdio.h>', 'int main(void) {', 'printf("Hello, world!\\n");', 'return 0;', '}'],
  ['def fibonacci(n):', 'a, b = 0, 1', 'for _ in range(n):', 'a, b = b, a + b', 'return a'],
  ['for (int i = 0; i < n; i++) {', 'sum += arr[i];', '}', 'float mean = (float)sum / n;'],
  ['squares = [x * x for x in range(10)]', 'print(sum(squares))', 'if __name__ == "__main__":', 'main()'],
  ['typedef struct Node {', 'int data;', 'struct Node *next;', '} Node;', 'Node *head = NULL;'],
  ['with open("notes.txt") as f:', 'lines = f.read().splitlines()', 'words = sorted(set(lines))'],
  ['while (low <= high) {', 'int mid = (low + high) / 2;', 'if (arr[mid] == key) return mid;', '}'],
  ['class Student:', 'def __init__(self, name):', 'self.name = name', 'edwin = Student("Edwin")'],
  ['void swap(int *a, int *b) {', 'int t = *a;', '*a = *b;', '*b = t;', '}'],
  ['import math', 'radius = math.sqrt(order * wavelength * R)', 'print(f"{radius:.3f} mm")'],
];

export const contact = {
  email: "edwindiju@gmail.com",
  github: "https://github.com/edwindiju",
  linkedin: "https://www.linkedin.com/in/edwin-diju-371496411/",
};

export const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About me" },
  { id: "skills", label: "Skills" },
  { id: "interests", label: "Interests" },
] as const;

export type ContactId = "email" | "github" | "linkedin";

export const contactLinks: { id: ContactId; label: string; href: string }[] = [
  { id: "email", label: "Email", href: `mailto:${contact.email}` },
  { id: "github", label: "GitHub", href: contact.github },
  { id: "linkedin", label: "LinkedIn", href: contact.linkedin },
];

export const about = {
  label: "About me",
  heading: "Student. Builder. Problem solver.",
  body: "I’m a first-year CSE student who enjoys learning how things work, from C programming fundamentals to the physics engines and electronics behind modern devices. I like turning what I learn into useful tools and small projects.",
  stats: [
    { value: 1, suffix: "", label: "Year in CSE" },
    { value: 5, suffix: "", label: "Projects & sheets" },
    { value: 100, suffix: "%", label: "Curiosity" },
  ],
  exploring: ["C programming", "Web design", "Engineering physics", "Electronics"],
};

export const skills = ["HTML & CSS", "JavaScript", "C Programming",
  "Python",
  "MySQL",
  "Technical Writing",
];

export const projectsHeading = "My Projects";

export const toolsHeading = "Tools I use";

export type ToolId = "visual-studio" | "pycharm" | "photoshop" | "after-effects" | "premiere";

export const tools: { id: ToolId; name: string }[] = [
  { id: "visual-studio", name: "Visual Studio" },
  { id: "pycharm", name: "PyCharm" },
  { id: "photoshop", name: "Photoshop" },
  { id: "after-effects", name: "After Effects" },
  { id: "premiere", name: "Premiere" },
];

export const interestsLead = "What I follow and tinker with outside the classroom.";

export const interests: { title: string; tags: string[] }[] = [
  { title: "F1", tags: ["Motorsport", "Racing"] },
  { title: "MotoGP", tags: ["Motorsport", "Two wheels"] },
  { title: "Dakar", tags: ["Rally", "Endurance"] },
  { title: "Game Projects", tags: ["Game dev", "Coding"] },
  { title: "Database Management Systems", tags: ["Data", "SQL"] },
  { title: "Cybersecurity", tags: ["Security", "Networks"] },
];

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
    icon: "code",
    category: "code",
    title: "MATLAB Programs",
    description:
      "A set of MATLAB programs for numerical computing, matrices and plotting, written for coursework.",
    tags: ["MATLAB", "Numerical computing"],
  },
  {
    icon: "talk",
    category: "writing",
    title: "The Cheap Trap",
    description: "A presentation and IEEE-style report built for English for Engineers.",
    tags: ["Writing", "Presenting"],
  },
];
