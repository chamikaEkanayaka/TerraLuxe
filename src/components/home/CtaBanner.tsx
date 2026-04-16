"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const BG = "/Images/CtaBannerBackground.png";

export function CtaBanner() {
  const [scrollY, setScrollY] = useState(0);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  useEffect(() => {
    if (reduceMotion) return;
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduceMotion]);

  const parallax = reduceMotion ? 0 : Math.min(scrollY * 0.14, 80);

  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden">
      <div
        className="absolute inset-0 scale-[1.08] will-change-transform"
        style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
        aria-hidden
      >
        <div className="absolute inset-0">
          <Image
            src={BG}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority={false}
          />
        </div>
        <div
          className="absolute inset-0 bg-[rgba(0,0,0,0.72)]"
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(193,113,79,0.12) 0%, transparent 55%)",
          }}
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex min-h-[80vh] flex-col items-center justify-center px-6 py-20 text-center sm:px-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#C1714F]/50 bg-[#C1714F]/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8B5A4] sm:text-xs">
          <span aria-hidden>🏠</span>
          Start Your Journey
        </p>

        <h2 className="mt-8 font-serif text-[clamp(2.5rem,9vw,5.5rem)] font-bold leading-[0.95] tracking-tight">
          <span className="block text-white">Your Dream</span>
          <span className="block text-white">Property</span>
          <span className="block text-[#C1714F]">Awaits.</span>
        </h2>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
          Discover the home that matches the life you are building.
        </p>

        <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
          <Link
            href="/properties"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#C1714F] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#a85d3f] sm:min-w-[220px]"
          >
            Explore All Properties
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-white/90 bg-transparent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:min-w-[220px]"
          >
            Talk to an Agent
          </Link>
        </div>

        <p className="mt-12 text-sm text-white/75 md:text-base">
          <a
            href="mailto:hello@terraluxe.lk"
            className="underline-offset-4 transition hover:text-white hover:underline"
          >
            hello@terraluxe.lk
          </a>
          <span className="mx-3 text-white/40" aria-hidden>
            |
          </span>
          <a
            href="tel:+94112345678"
            className="underline-offset-4 transition hover:text-white hover:underline"
          >
            +94 11 234 5678
          </a>
        </p>
      </div>
    </section>
  );
}
