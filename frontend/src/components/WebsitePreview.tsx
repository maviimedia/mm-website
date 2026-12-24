"use client";

import { useEffect, useRef } from "react";

export default function WebsitePreview({ src, alt }: { src: string; alt: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const inner = innerRef.current;
    if (!frame || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();
    let phase: "waitTop" | "down" | "waitBottom" | "up" = "waitTop";
    let phaseTime = 0;
    let distance = 0;

    const measure = () => {
      distance = Math.max(0, inner.scrollHeight - frame.clientHeight);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(inner);

    const easeInOut = (t: number) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    const tick = (now: number) => {
      const delta = Math.min(now - last, 50);
      last = now;
      phaseTime += delta;

      const downDuration = Math.max(6000, distance * 9);
      const upDuration = 2200;

      if (phase === "waitTop" && phaseTime >= 900) {
        phase = "down";
        phaseTime = 0;
      } else if (phase === "down" && phaseTime >= downDuration) {
        phase = "waitBottom";
        phaseTime = 0;
      } else if (phase === "waitBottom" && phaseTime >= 1400) {
        phase = "up";
        phaseTime = 0;
      } else if (phase === "up" && phaseTime >= upDuration) {
        phase = "waitTop";
        phaseTime = 0;
      }

      let y = 0;
      if (phase === "down") {
        y = distance * easeInOut(Math.min(phaseTime / downDuration, 1));
      } else if (phase === "waitBottom") {
        y = distance;
      } else if (phase === "up") {
        y = distance * (1 - easeInOut(Math.min(phaseTime / upDuration, 1)));
      }
      inner.style.transform = `translate3d(0, ${-y}px, 0)`;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [src]);

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      className="pointer-events-none mx-auto h-[62vh] max-h-[640px] min-h-[400px] w-full select-none overflow-hidden"
    >
      <div ref={innerRef} className="will-change-transform">
        <img src={src} alt={alt} className="block w-full" draggable={false} />
      </div>
    </div>
  );
}
