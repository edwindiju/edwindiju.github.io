import { Moon, Star, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navLinks, profile } from "@/content/portfolio";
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

const linkClass =
  "rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors hover:bg-foreground/8";

function ThemeButton() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light or dark theme"
      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-foreground/8"
    >
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50">
      <div className="relative mx-auto w-[min(1120px,100%-40px)]">
        <div
          onPointerMove={trackGlassPointer}
          className="glass flex items-center justify-between gap-3 rounded-full py-2 pr-2 pl-3"
        >
          <a
            href="#home"
            aria-label={`${profile.name} home`}
            className="flex min-w-0 items-center gap-2.5 font-bold tracking-[0.06em]"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-(image:--gradient-cta) text-[0.7rem] tracking-tight text-cta-foreground">
              {profile.initials}
            </span>
            <span className="truncate text-[1.05rem] uppercase">{profile.name}</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={linkClass}>
                {label}
              </a>
            ))}
            <ThemeButton />
            <a
              href="#contact"
              className="rounded-full bg-foreground px-4 py-2 text-[0.92rem] font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              Let’s talk
            </a>
          </nav>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeButton />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-foreground"
            >
              {open ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Star className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className={cn(
            "glass absolute inset-x-0 top-[calc(100%+10px)] flex-col gap-1 rounded-3xl p-3.5 md:hidden",
            open ? "flex" : "hidden",
          )}
        >
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={linkClass}>
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-full bg-foreground px-4 py-2.5 text-center text-[0.92rem] font-medium text-background"
          >
            Let’s talk
          </a>
        </nav>
      </div>
    </header>
  );
}
