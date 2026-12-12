import { createFileRoute } from "@tanstack/react-router";
import { CircleDot, FileCode2, Presentation, Zap, type LucideIcon } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

import afterEffectsLogo from "@/assets/tools/after-effects.svg.asset.json";
import photoshopLogo from "@/assets/tools/photoshop.svg.asset.json";
import premiereLogo from "@/assets/tools/premiere.svg.asset.json";
import pycharmLogo from "@/assets/tools/pycharm.svg.asset.json";
import visualStudioLogo from "@/assets/tools/visual-studio.svg.asset.json";
import { ContactForm } from "@/components/portfolio/contact-form";
import { ContactIcon } from "@/components/portfolio/contact-icon";
import { CountUp, Glass, Reveal, trackGlassPointer, useInView } from "@/components/portfolio/glass";
import { CodeLines } from "@/components/portfolio/code-lines";
import { RaceCar } from "@/components/portfolio/race-car";
import { SiteNav } from "@/components/portfolio/site-nav";
import {
  about,
  contactLinks,
  interests,
  interestsLead,
  profile,
  projectFilters,
  projectsHeading,
  projects,
  projectsLead,
  skills,
  tools,
  toolsHeading,
  type ProjectIcon,
  type ToolId,
} from "@/content/portfolio";
import { cn } from "@/lib/utils";

const title = "Edwin Diju — Computer Science Student & Developer";
const description =
  "Portfolio of Edwin Diju, a Computer Science engineering student at Rajagiri School of Engineering and Technology: projects, skills and contact.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const projectIcons: Record<ProjectIcon, LucideIcon> = {
  code: FileCode2,
  rings: CircleDot,
  formula: Zap,
  talk: Presentation,
};

const toolLogos: Record<ToolId, string> = {
  "visual-studio": visualStudioLogo.url,
  pycharm: pycharmLogo.url,
  photoshop: photoshopLogo.url,
  "after-effects": afterEffectsLogo.url,
  premiere: premiereLogo.url,
};

// One gradient and one decorative shape per card, cycling through the palette.
const thumbs = [
  {
    bg: "bg-(image:--thumb-1)",
    shape: "-right-8 -bottom-12 size-36 rounded-full border-[26px]",
  },
  {
    bg: "bg-(image:--thumb-2)",
    shape: "-right-8 -bottom-12 size-36 rotate-[18deg] rounded-[28px] border-[26px]",
  },
  {
    bg: "bg-(image:--thumb-3)",
    shape: "right-8 bottom-5 size-24 rounded-full border-[14px]",
  },
  {
    bg: "bg-(image:--thumb-4)",
    shape: "-right-8 -bottom-12 size-36 rotate-[18deg] rounded-[28px] border-[26px]",
  },
];

const wrap = "mx-auto w-[min(1120px,100%-40px)]";
const h2 = "text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.1] font-medium tracking-[-0.015em]";
const lead = "max-w-[52ch] text-muted-foreground";

function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-foreground/8 px-3 py-1 text-[0.78rem]">{children}</span>;
}

function Stats() {
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, 0.3);

  return (
    <dl ref={ref} className="mt-11 flex flex-wrap gap-3.5">
      {about.stats.map((stat) => (
        <Glass key={stat.label} className="flex flex-col-reverse rounded-[1.25rem] px-6 py-4">
          <dt className="text-[0.85rem] text-muted-foreground">{stat.label}</dt>
          <dd className="text-[1.8rem] leading-[1.1] font-bold">
            <CountUp to={stat.value} active={inView} />
            {stat.suffix}
          </dd>
        </Glass>
      ))}
    </dl>
  );
}

function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]["id"]>("all");
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-7 flex flex-wrap gap-2">
        {projectFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "chip cursor-pointer px-5 py-2 font-medium backdrop-blur-md transition-colors",
              filter === f.id && "border-transparent bg-foreground text-background",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
        {visible.map((project) => {
          const Icon = projectIcons[project.icon];
          const thumb = thumbs[projects.indexOf(project) % thumbs.length];
          return (
            <article
              key={project.title}
              onPointerMove={trackGlassPointer}
              className="glass rounded-[1.6rem] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5"
            >
              <div className={cn("relative h-[170px] overflow-hidden", thumb?.bg)}>
                <span className="absolute top-5 left-5 grid size-11 place-items-center rounded-2xl border border-(--thumb-shape) bg-(--thumb-shape) text-cta-foreground backdrop-blur-sm">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span
                  className={cn("absolute border-(--thumb-shape)", thumb?.shape)}
                  aria-hidden="true"
                />
              </div>
              <div className="px-[22px] pt-5 pb-6">
                <h3 className="text-[1.2rem] leading-snug font-bold">{project.title}</h3>
                <p className="mt-1.5 text-[0.95rem] text-muted-foreground">{project.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Tag>{tag}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

function Index() {
  return (
    <>
      <RaceCar />
      <SiteNav />

      <main>
        <section id="home" className="relative flex min-h-screen items-center pt-36 pb-16">
          <CodeLines />
          <Reveal className={cn(wrap, "relative")}>
            <Glass className="chip w-fit rounded-full px-4 py-2 text-[0.88rem]">
              <span className="size-[9px] rounded-full bg-online shadow-[0_0_0_4px_color-mix(in_oklab,var(--online)_25%,transparent)]" />
              {profile.status}
            </Glass>
            <h1 className="frost -mx-3 mt-5 box-content w-fit max-w-[16ch] rounded-[1.75rem] px-3 py-4 text-[clamp(2.6rem,7vw,5.2rem)] leading-[1.02] font-medium tracking-[-0.02em] md:-mx-7 md:rounded-[2.25rem] md:px-7 md:py-6">
              <span className="block">
                Hi, I’m <span className="text-gradient">{profile.name}</span>.
              </span>
              <span className="block text-balance">{profile.tagline}</span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[1.15rem] font-medium text-foreground/85">{profile.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="btn-glass btn-cta">
                View my work
              </a>
              <a href="#contact" className="btn-glass">
                Get in touch
              </a>
            </div>
            <Stats />
          </Reveal>
        </section>

        <section id="projects" className="py-[90px]">
          <Reveal className={wrap}>
            <h2 className={h2}>{projectsHeading}</h2>
            <p className={cn(lead, "mt-3.5 mb-9")}>{projectsLead}</p>
            <Projects />
          </Reveal>
        </section>

        <section id="about" className="py-[90px]">
          <Reveal className={cn(wrap, "grid items-start gap-7 md:grid-cols-[1.1fr_1fr]")}>
            <div>
              <p className="mb-3 text-sm font-bold tracking-[0.12em] text-primary uppercase">
                {about.label}
              </p>
              <h2 className={h2}>{about.heading}</h2>
              <p className={cn(lead, "mt-3.5")}>{about.body}</p>
              <h3 className="mt-8 text-sm font-bold tracking-[0.12em] uppercase">
                Currently exploring
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {about.exploring.map((topic) => (
                  <li key={topic} className="chip px-3.5 py-1.5 text-sm font-medium">
                    {topic}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-glass mt-9">
                Get in touch
              </a>
            </div>
            <Glass id="skills" className="scroll-mt-28 p-[34px]">
              <h3 className="text-[1.2rem] font-bold">Skills</h3>
              <ul className="mt-5 grid gap-5 border-l-2 border-foreground/15 pl-[22px]">
                {skills.map((skill) => (
                  <li key={skill} className="relative font-medium">
                    <span
                      className="absolute top-1.5 -left-[30px] size-3 rounded-full bg-(image:--gradient-text)"
                      aria-hidden="true"
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </Glass>
          </Reveal>
        </section>

        <section id="tools" className="py-[90px]">
          <Reveal className={wrap}>
            <h2 className={h2}>{toolsHeading}</h2>
            <ul className="mt-9 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
              {tools.map((tool) => (
                <li key={tool.id}>
                  <Glass className="flex h-full items-center gap-4 rounded-[1.4rem] px-5 py-4">
                    <img
                      src={toolLogos[tool.id]}
                      alt=""
                      width={40}
                      height={40}
                      loading="lazy"
                      className="size-10 shrink-0"
                    />
                    <span className="min-w-0 text-[1.05rem] font-bold">{tool.name}</span>
                  </Glass>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="interests" className="py-[90px]">
          <Reveal className={wrap}>
            <h2 className={h2}>Interests</h2>
            <p className={cn(lead, "mt-3.5 mb-9")}>{interestsLead}</p>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
              {interests.map((interest) => (
                <li key={interest.title}>
                  <Glass className="h-full rounded-[1.4rem] px-6 py-5">
                    <h3 className="text-[1.1rem] leading-snug font-bold">{interest.title}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {interest.tags.map((tag) => (
                        <li key={tag}>
                          <Tag>{tag}</Tag>
                        </li>
                      ))}
                    </ul>
                  </Glass>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="contact" className="py-[90px]">
          <Reveal className={cn(wrap, "grid items-start gap-7 md:grid-cols-[1.1fr_1fr]")}>
            <div>
              <h2 className={h2}>Let’s connect</h2>
              <p className={cn(lead, "mt-3.5")}>
                Have an idea, a project or just want to say hi? My inbox is always open.
              </p>
              <ul className="mt-6 grid gap-2.5">
                {contactLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="flex items-center gap-4 rounded-2xl border border-glass-border bg-glass px-[18px] py-3.5 transition-colors hover:bg-foreground hover:text-background"
                    >
                      <ContactIcon id={link.id} className="size-6 shrink-0" />
                      <span className="font-medium">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Glass className="p-[34px]">
              <ContactForm />
            </Glass>
          </Reveal>
        </section>
      </main>

      <footer className={cn(wrap, "pt-8 pb-12 text-center text-[0.9rem] text-muted-foreground")}>
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
