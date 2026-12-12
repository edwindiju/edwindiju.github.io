import { codeRows } from "@/content/portfolio";

/**
 * Rows of C and Python code drifting sideways behind the landing section. Purely decorative:
 * hidden from screen readers, and still for visitors who prefer reduced motion.
 */
export function CodeLines() {
  return (
    <div
      className="code-lines-mask pointer-events-none absolute inset-0 flex flex-col justify-around overflow-hidden py-24 font-mono text-[0.8rem] text-primary select-none md:text-[0.95rem]"
      aria-hidden="true"
    >
      {codeRows.map((row, i) => (
        <div
          key={i}
          className="code-row"
          style={{
            animationDuration: `${48 + ((i * 7) % 5) * 9}s`,
            animationDirection: i % 2 === 0 ? "normal" : "reverse",
            animationDelay: `${-i * 6}s`,
          }}
        >
          {[0, 1].map((copy) => (
            <span key={copy} className="flex shrink-0 gap-10 pr-10">
              {[...row, ...row].map((line, j) => (
                <span key={j}>{line}</span>
              ))}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
