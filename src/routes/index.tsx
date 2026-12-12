import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  CircleDot,
  FileCode2,
  Mail,
  Presentation,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useRef, type ReactNode } from "react";

import { CountUp, Glass, Reveal, useInView } from "@/components/portfolio/glass";
import { SiteNav } from "@/components/portfolio/site-nav";
import { about, contact, profile, projects, skills, type ProjectIcon } from "@/content/portfolio";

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

function SectionHeading({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="mb-8">
      <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
        <span className="text-primary">{index}</span>
        <span className="h-px w-8 bg-current opacity-40" aria-hidden="true" />
        {label}
      </p>
      <h2 className="mt-3 text-[clamp(1.9rem,4.4vw,2.9rem)] leading-tight font-semibold tracking-tight">
        {children}
      </h2>
    </Reveal>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return <span className="font-display font-normal text-primary italic">{children}</span>;
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="chip px-3 py-1 text-xs font-medium">{children}</span>;
}

function AboutCard() {
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, 0.3);

  return (
    <Glass className="h-full p-7 sm:p-9">
      <h3 className="text-xl font-semibold tracking-tight">{about.heading}</h3>
      <p className="mt-3 max-w-prose text-muted-foreground">{about.body}</p>
      <dl ref={ref} className="mt-8 grid grid-cols-3 gap-4 border-t border-glass-border pt-6">
        {about.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">
              <CountUp to={stat.value} active={inView} />
              {stat.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </Glass>
  );
}

function SkillsCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.3);

  return (
    <Glass className="p-7 sm:p-9">
      <div ref={ref} className="grid gap-x-12 gap-y-7 md:grid-cols-2">
        {skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex items-baseline justify-between gap-4 font-medium">
              <span>{skill.name}</span>
              <span className="text-sm text-muted-foreground tabular-nums">{skill.level}%</span>
            </div>
            <div
              role="progressbar"
              aria-label={skill.name}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={skill.level}
              className="mt-2.5 h-2 overflow-hidden rounded-full border border-glass-border bg-glass"
            >
              <div
                className="h-full rounded-full bg-(image:--gradient-text) transition-[width] duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
                style={{ width: inView ? `${skill.level}%` : "0%", transitionDelay: `${i * 90}ms` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Glass>
  );
}

function Index() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="blob -top-[12vmax] -left-[10vmax] size-[44vmax] bg-(--blob-1)" />
        <div className="blob top-[25vh] -right-[10vmax] size-[38vmax] bg-(--blob-2) [animation-delay:-6s]" />
        <div className="blob -bottom-[12vmax] left-[25vw] size-[32vmax] bg-(--blob-3) [animation-delay:-11s]" />
      </div>

      <SiteNav />

      <main className="mx-auto max-w-[1060px] px-5">
        <section id="home" className="flex min-h-screen items-center pt-28 pb-10">
          <Reveal className="w-full">
            <Glass className="p-[clamp(1.75rem,6vw,4.5rem)]">
              <span className="chip px-3.5 py-1.5 text-[0.82rem] text-muted-foreground">
                <span className="size-2 rounded-full bg-online shadow-[0_0_10px_var(--online)]" />
                {profile.status}
              </span>
              <h1 className="mt-6 text-[clamp(2.5rem,7.2vw,5rem)] leading-[1.04] font-semibold tracking-[-0.03em]">
                Hi, I’m{" "}
                <span className="text-gradient font-display font-normal italic">
                  {profile.name}
                </span>
                .
                <br />
                {profile.tagline}
              </h1>
              <p className="mt-5 max-w-[620px] text-[clamp(1rem,2.2vw,1.25rem)] text-muted-foreground">
                {profile.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn-glass btn-cta">
                  View my work
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <a href="#contact" className="btn-glass">
                  Get in touch
                </a>
              </div>
            </Glass>
          </Reveal>
        </section>

        <section id="about" className="pt-24 pb-10">
          <SectionHeading index="01" label="About">
            About <Accent>me</Accent>
          </SectionHeading>
          <div className="grid gap-5 md:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <AboutCard />
            </Reveal>
            <Reveal delay={120}>
              <Glass className="h-full p-7 sm:p-9">
                <h3 className="text-xl font-semibold tracking-tight">Currently exploring</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {about.exploring.map((topic) => (
                    <li key={topic}>
                      <Tag>{topic}</Tag>
                    </li>
                  ))}
                </ul>
              </Glass>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="pt-24 pb-10">
          <SectionHeading index="02" label="Skills">
            My <Accent>skills</Accent>
          </SectionHeading>
          <Reveal>
            <SkillsCard />
          </Reveal>
        </section>

        <section id="projects" className="pt-24 pb-10">
          <SectionHeading index="03" label="Projects">
            Selected <Accent>projects</Accent>
          </SectionHeading>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project, i) => {
              const Icon = projectIcons[project.icon];
              return (
                <Reveal key={project.title} delay={(i % 2) * 120}>
                  <Glass tilt className="h-full p-7 sm:p-8">
                    <article>
                      <span className="chip size-12 justify-center rounded-2xl text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 text-xl font-semibold tracking-tight">{project.title}</h3>
                      <p className="mt-2 text-[0.95rem] text-muted-foreground">
                        {project.description}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li key={tag}>
                            <Tag>{tag}</Tag>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Glass>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="contact" className="pt-24 pb-10">
          <Reveal>
            <Glass className="p-[clamp(1.75rem,5vw,3.5rem)] text-center">
              <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
                <span className="text-primary">04</span> &nbsp;Contact
              </p>
              <h2 className="mt-3 text-[clamp(2rem,5vw,3.25rem)] leading-tight font-semibold tracking-tight">
                Let’s <Accent>connect</Accent>
              </h2>
              <p className="mx-auto mt-3 max-w-[480px] text-muted-foreground">
                Have an idea, a project or just want to say hi? My inbox is always open.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a href={`mailto:${contact.email}`} className="btn-glass btn-cta">
                  <Mail className="size-4" aria-hidden="true" />
                  Email me
                </a>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  GitHub
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  LinkedIn
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </Glass>
          </Reveal>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 py-10 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#home" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </footer>
      </main>
    </>
  );
}
