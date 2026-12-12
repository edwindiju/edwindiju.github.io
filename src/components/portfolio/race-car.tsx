import { useEffect, useRef } from "react";

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={128} r={42} fill="var(--tire)" />
      <g className="car-wheel">
        <circle cx={cx} cy={128} r={24} fill="var(--rim)" />
        {[0, 60, 120].map((angle) => (
          <rect
            key={angle}
            x={cx - 2.5}
            y={105}
            width={5}
            height={46}
            rx={2.5}
            fill="var(--tire)"
            transform={`rotate(${angle} ${cx} 128)`}
          />
        ))}
        <circle cx={cx} cy={128} r={7} fill="var(--primary)" />
      </g>
      <circle
        cx={cx}
        cy={128}
        r={33}
        fill="none"
        stroke="var(--rim)"
        strokeOpacity={0.25}
        strokeWidth={2}
      />
    </g>
  );
}

/** Background graphic: a race car that drives across the screen as the page scrolls and trails smoke. */
export function RaceCar() {
  const layerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const car = carRef.current;
    if (!layer || !car) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let lastY = window.scrollY;
    let lastPuff = 0;

    const position = () => {
      const width = car.offsetWidth;
      const start = window.innerWidth - width - window.innerWidth * 0.03;
      const end = -width * 0.12;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      return start + (end - start) * progress;
    };

    const puff = (x: number, speed: number) => {
      if (layer.childElementCount > 60) return;
      const size = 16 + Math.random() * 22 + Math.min(speed, 80) * 0.35;
      const el = document.createElement("span");
      el.className = "smoke-puff";
      el.style.width = el.style.height = `${size}px`;
      el.style.left = `${x + car.offsetWidth * 0.9 - size / 2}px`;
      el.style.top = `${car.offsetTop + car.offsetHeight * 0.62 - size / 2}px`;
      el.style.setProperty("--dx", `${40 + Math.random() * 90}px`);
      el.style.setProperty("--dy", `${-(15 + Math.random() * 55)}px`);
      el.addEventListener("animationend", () => el.remove(), { once: true });
      layer.append(el);
    };

    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      const x = position();
      car.style.translate = `${x}px 0`;
      car.style.setProperty("--wheel-turn", `${-y * 0.9}deg`);
      const speed = Math.abs(y - lastY);
      const now = performance.now();
      if (speed > 0.5 && now - lastPuff > 45) {
        lastPuff = now;
        puff(x, speed);
      }
      lastY = y;
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="blob top-[52%] -left-24 size-[360px] bg-(--blob-1) [animation-duration:26s]" />
      <div className="blob right-[8%] -bottom-20 size-[300px] bg-(--blob-3) opacity-25 [animation-delay:-9s] [animation-duration:30s]" />

      <div
        ref={carRef}
        className="absolute top-[76px] left-0 w-[min(560px,78vw)] translate-x-[calc(97vw-100%)] opacity-60 md:top-[30%] md:opacity-100"
      >
        <svg viewBox="0 0 640 190" className="car-idle block w-full overflow-visible">
          <defs>
            <linearGradient id="car-body" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" style={{ stopColor: "var(--primary)" }} />
              <stop offset="1" style={{ stopColor: "var(--primary-deep)" }} />
            </linearGradient>
            <linearGradient id="car-track" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
              <stop offset="0.5" style={{ stopColor: "var(--primary)", stopOpacity: 0.45 }} />
              <stop offset="1" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
            </linearGradient>
          </defs>

          {/* track line and soft shadow */}
          <rect x={-120} y={170} width={880} height={2} fill="url(#car-track)" />
          <ellipse cx={320} cy={172} rx={270} ry={7} fill="var(--tire)" opacity={0.18} />

          {/* rear wing */}
          <path d="M556 46 h58 a6 6 0 0 1 6 6 v50 h-16 v-34 h-48 z" fill="url(#car-body)" />
          <rect x={548} y={56} width={66} height={7} rx={3.5} fill="var(--car-accent)" />
          <path d="M540 104 L572 70 L584 70 L566 108 Z" fill="var(--primary-deep)" />

          {/* front wing */}
          <path d="M10 160 L118 160 L118 150 L34 144 Q14 144 10 160 Z" fill="url(#car-body)" />
          <rect x={10} y={134} width={8} height={28} rx={4} fill="var(--car-accent)" />

          {/* main body */}
          <path
            d="M36 150 Q52 138 96 132 L232 110 L288 101 Q300 84 326 80 L340 50 Q356 44 372 50 L384 76 Q470 84 546 104 L562 122 L562 152 L36 152 Z"
            fill="url(#car-body)"
          />
          {/* sidepod */}
          <path
            d="M246 116 Q330 102 432 108 Q460 112 474 150 L236 150 Q232 126 246 116 Z"
            fill="var(--car-accent)"
            opacity={0.9}
          />
          <path
            d="M262 128 Q330 118 410 122"
            fill="none"
            stroke="var(--rim)"
            strokeWidth={4}
            strokeLinecap="round"
            opacity={0.6}
          />
          {/* air intake */}
          <path d="M344 56 Q356 52 368 56 L372 66 L340 66 Z" fill="var(--tire)" opacity={0.7} />
          {/* driver and halo */}
          <circle cx={316} cy={88} r={11} fill="var(--car-accent)" />
          <path
            d="M288 101 Q304 70 340 64"
            fill="none"
            stroke="var(--tire)"
            strokeWidth={5}
            strokeLinecap="round"
          />
          {/* floor */}
          <rect x={60} y={150} width={500} height={6} rx={3} fill="var(--tire)" />

          <Wheel cx={150} />
          <Wheel cx={500} />
        </svg>
      </div>
    </div>
  );
}
