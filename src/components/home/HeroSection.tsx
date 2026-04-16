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

const PROPERTY_TYPES = [
  { value: "", label: "Property type" },
  { value: "villa", label: "Villa" },
  { value: "apartment", label: "Apartment" },
  { value: "penthouse", label: "Penthouse" },
  { value: "land", label: "Land" },
  { value: "commercial", label: "Commercial" },
];

const BUDGET_RANGES = [
  { value: "", label: "Budget range" },
  { value: "0-50m", label: "Under LKR 50M" },
  { value: "50-100m", label: "LKR 50M – 100M" },
  { value: "100-250m", label: "LKR 100M – 250M" },
  { value: "250m+", label: "LKR 250M+" },
];

const HERO_IMAGE = "/Images/HeroBackground.png";

export function HeroSection() {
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

  const parallax = reduceMotion ? 0 : Math.min(scrollY * 0.18, 96);

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 scale-[1.08] will-change-transform"
        style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
        aria-hidden
      >
        <div className="absolute inset-0 bg-zinc-800">
          <div className="relative h-full min-h-full w-full">
            <Image
              src={HERO_IMAGE}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col justify-end px-5 pb-10 pt-24 sm:px-8 sm:pb-12 md:px-12 md:pb-14 lg:px-16 lg:pb-16">
        <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-3xl shrink">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C1714F]/45 bg-[#C1714F]/15 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8B5A4] sm:text-xs">
              <span aria-hidden>🏠</span>
              Colombo&apos;s Premier Real Estate Agency
            </p>

            <h1 className="mt-6 font-serif text-[clamp(2.75rem,8vw,5.75rem)] font-bold leading-[0.95] tracking-tight text-white">
              Find Where
              <br />
              <span className="text-[#C1714F]">You Belong.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
              Exceptional homes and curated guidance for those who value place
              as much as space.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="/properties"
                className="inline-flex items-center justify-center rounded-full bg-[#C1714F] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#a85d3f] sm:min-w-[200px]"
              >
                Explore Properties
              </Link>
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center rounded-full border border-white/85 bg-transparent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:min-w-[200px]"
              >
                Book Consultation
              </Link>
            </div>
          </div>

          <form
            className="w-full shrink-0 self-stretch rounded-2xl border border-white/10 bg-black/50 p-4 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-5 lg:max-w-md lg:w-[min(100%,380px)] lg:self-end"
            action="/properties"
            method="get"
            role="search"
            aria-label="Property search"
          >
            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] font-medium uppercase tracking-wider text-white/55">
                  Property type
                </span>
                <select
                  name="type"
                  className="w-full cursor-pointer rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#C1714F]/60 focus:ring-2 focus:ring-[#C1714F]/25 [&>option]:bg-zinc-900"
                  defaultValue=""
                >
                  {PROPERTY_TYPES.map((o) => (
                    <option key={o.value || "any"} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] font-medium uppercase tracking-wider text-white/55">
                  Location
                </span>
                <input
                  type="text"
                  name="location"
                  placeholder="City, area, or landmark"
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#C1714F]/60 focus:ring-2 focus:ring-[#C1714F]/25"
                  autoComplete="off"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] font-medium uppercase tracking-wider text-white/55">
                  Budget range
                </span>
                <select
                  name="budget"
                  className="w-full cursor-pointer rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#C1714F]/60 focus:ring-2 focus:ring-[#C1714F]/25 [&>option]:bg-zinc-900"
                  defaultValue=""
                >
                  {BUDGET_RANGES.map((o) => (
                    <option key={o.value || "any"} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="submit"
              className="mt-4 w-full rounded-xl bg-[#C1714F] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a85d3f] sm:mt-5"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
