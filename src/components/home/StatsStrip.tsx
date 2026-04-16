"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

const STATS = [
  {
    label: "Properties Sold",
    end: 500,
    format: (n: number) => `${Math.round(n)}+`,
  },
  {
    label: "Years in Market",
    end: 12,
    format: (n: number) => `${Math.round(n)}+`,
  },
  {
    label: "Client Satisfaction",
    end: 98,
    format: (n: number) => `${Math.round(n)}%`,
  },
  {
    label: "Total Property Value",
    end: 2,
    format: (n: number) => `LKR ${Math.round(n)}B+`,
  },
] as const;

const DURATION_MS = 1800;

export function StatsStrip() {
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const rootRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setInView(true);
      },
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    let frame = 0;

    if (reduceMotion) {
      frame = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(frame);
    }

    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now;
      const t = Math.min((now - start) / DURATION_MS, 1);
      setProgress(easeOutCubic(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion]);

  return (
    <section
      ref={rootRef}
      className="w-full bg-[#E8DDD0] px-5 py-12 sm:px-8 md:py-16 lg:px-12"
      aria-label="Key statistics"
    >
      <div className="mx-auto flex max-w-7xl flex-col divide-y divide-zinc-800/25 md:flex-row md:divide-x md:divide-y-0">
        {STATS.map((stat) => {
          const value = stat.end * progress;
          return (
            <div
              key={stat.label}
              className="flex flex-1 flex-col items-center justify-center px-4 py-9 text-center md:px-6 md:py-10"
            >
              <p className="font-sans text-[clamp(2.25rem,6vw,3.75rem)] font-bold leading-none tracking-tight text-[#1C1C1E] tabular-nums">
                {stat.format(value)}
              </p>
              <p className="mt-3 max-w-[12rem] text-xs font-medium uppercase tracking-[0.18em] text-[#C1714F]">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
