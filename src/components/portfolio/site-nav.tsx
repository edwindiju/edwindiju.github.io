import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { profile, sections } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { trackGlassPointer } from "./glass";

function toggleTheme() {
  const root = document.documentElement;
  const dark = !root.classList.contains("dark");
  root.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked; the theme still switches for this visit.
  }
}

export function SiteNav() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-3.5 z-50 flex justify-center px-2.5">
      <nav
        aria-label="Main"
        onPointerMove={trackGlassPointer}
        className="glass flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5"
      >
        <a
          href="#home"
          aria-label={`${profile.name} — home`}
          className="mr-1 hidden size-9 shrink-0 place-items-center rounded-full bg-(image:--gradient-cta) text-xs font-bold tracking-tight text-cta-foreground sm:grid"
        >
          {profile.initials}
        </a>
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            className={cn(
              "shrink-0 rounded-full px-2.5 py-2 text-xs font-medium transition-colors hover:bg-glass sm:px-4 sm:text-sm",
              active === id && "bg-glass-border shadow-[inset_0_1px_0_var(--glass-shine)]",
            )}
          >
            {label}
          </a>
        ))}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle light or dark theme"
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-glass"
        >
          <Moon className="size-4 dark:hidden" aria-hidden="true" />
          <Sun className="hidden size-4 dark:block" aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
