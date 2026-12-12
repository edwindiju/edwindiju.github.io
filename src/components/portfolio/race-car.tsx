import { useEffect, useRef } from "react";

import carAsset from "@/assets/f1-car-top-lavender.png.asset.json";

/**
 * Soft background colour, plus a top-view race car that runs down a track on the right edge
 * like a scroll bar: its position shows how far down the page you are, it turns to face the
 * way you scroll, and it leaves smoke behind while you do.
 */
export function RaceCar() {
  const layerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const track = trackRef.current;
    const car = carRef.current;
    if (!layer || !track || !car) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let lastY = window.scrollY;
    let lastPuff = 0;
    let facingUp = false;

    const puff = (carTop: number, speed: number) => {
      if (layer.childElementCount > 12) return;
      const w = car.offsetWidth;
      const size = w * (0.22 + Math.random() * 0.16) + Math.min(speed, 80) * 0.04;
      // Start just inside the rear wing so the smoke looks attached to the car.
      const rearY = facingUp ? carTop + car.offsetHeight - w * 0.1 : carTop + w * 0.1;
      const el = document.createElement("span");
      el.className = "smoke-puff";
      el.style.width = el.style.height = `${size}px`;
      el.style.left = `${track.offsetLeft + w / 2 - size / 2 + (Math.random() - 0.5) * w * 0.2}px`;
      el.style.top = `${track.offsetTop + rearY - size / 2}px`;
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * w * 0.25}px`);
      el.style.setProperty("--dy", `${(facingUp ? 1 : -1) * w * (0.3 + Math.random() * 0.4)}px`);
      el.addEventListener("animationend", () => el.remove(), { once: true });
      // Before the track, so the car is drawn on top of its smoke.
      layer.prepend(el);
    };

    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      const carTop = (track.offsetHeight - car.offsetHeight) * progress;
      const delta = y - lastY;
      if (Math.abs(delta) > 0.5) facingUp = delta < 0;
      car.style.translate = `0 ${carTop}px`;
      car.style.rotate = facingUp ? "180deg" : "0deg";
      const now = performance.now();
      if (!still && Math.abs(delta) > 0.5 && now - lastPuff > 110) {
        lastPuff = now;
        puff(carTop, Math.abs(delta));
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
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="blob top-[52%] -left-24 size-[360px] bg-(--blob-1) [animation-duration:26s]" />
        <div className="blob right-[8%] -bottom-20 size-[300px] bg-(--blob-3) opacity-25 [animation-delay:-9s] [animation-duration:30s]" />
        <div className="blob top-[4%] right-[-6%] size-[420px] bg-(--blob-2) opacity-40 [animation-delay:-4s] [animation-duration:34s]" />
      </div>

      <div
        ref={layerRef}
        className="pointer-events-none fixed inset-y-0 right-0 z-40 w-24 overflow-hidden"
        aria-hidden="true"
      >
        <div
          ref={trackRef}
          className="absolute top-[88px] right-0.5 bottom-3 w-7 md:right-4 md:w-14"
        >
          <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-foreground/15" />
          <img
            ref={carRef}
            src={carAsset.url}
            alt=""
            width={223}
            height={633}
            className="absolute top-0 left-0 h-auto w-full drop-shadow-[0_4px_8px_var(--glass-shadow)] transition-[rotate] duration-300 motion-reduce:transition-none"
          />
        </div>
      </div>
    </>
  );
}
