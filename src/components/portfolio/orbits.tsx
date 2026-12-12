import { useEffect, useRef, type CSSProperties } from "react";

const ring = (speed: string, band?: string) =>
  ({ "--orbit-speed": speed, ...(band ? { "--orbit-band": band } : {}) }) as CSSProperties;

/** Background graphic: spinning orbit bands that drift gently with the pointer and the scroll. */
export function Orbits() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let px = 0;
    let py = 0;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      el.style.transform = `translate3d(${px}px, ${py + y * 0.08}px, 0) rotate(${y * 0.04}deg)`;
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth - 0.5) * 28;
      py = (e.clientY / window.innerHeight - 0.5) * 28;
      request();
    };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="blob top-[52%] -left-24 size-[360px] bg-(--blob-1) [animation-duration:26s]" />
      <div className="blob -bottom-20 right-[8%] size-[300px] bg-(--blob-3) opacity-25 [animation-delay:-9s] [animation-duration:30s]" />
      <div
        ref={ref}
        className="absolute top-[8%] right-[-40%] aspect-square w-[min(760px,95vw)] transition-transform duration-300 ease-out md:right-[-12%]"
      >
        <div className="orbit-ring orbit-band inset-0" style={ring("34s", "12px")} />
        <div className="orbit-ring inset-0" style={ring("34s")}>
          <span className="orbit-dot size-5" />
        </div>
        <div
          className="orbit-ring orbit-band inset-[13%] [animation-direction:reverse]"
          style={ring("24s", "7px")}
        />
        <div
          className="orbit-ring inset-[26%] border-2 border-dashed border-primary/40"
          style={ring("48s")}
        >
          <span className="orbit-dot size-3.5" />
        </div>
        <div
          className="orbit-ring orbit-band inset-[38%] [animation-direction:reverse]"
          style={ring("16s", "4px")}
        />
        <div className="orbit-core inset-[41%]" />
      </div>
    </div>
  );
}
