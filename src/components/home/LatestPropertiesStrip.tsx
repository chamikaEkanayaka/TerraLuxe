"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
      <path
        fillRule="evenodd"
        d="M12 2a7.5 7.5 0 00-7.5 7.5c0 4.391 5.174 8.5 7.5 10.5 2.326-2 7.5-6.109 7.5-10.5A7.5 7.5 0 0012 2zm0 4a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.25}
      stroke="currentColor"
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.25}
      stroke="currentColor"
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}

const LISTINGS = [
  {
    name: "Greenwood Estate",
    location: "Battaramulla, Colombo",
    price: "LKR 485M",
    beds: 5,
    baths: 4,
    sqft: "4,800",
    image: "/Images/GreenwoodEstate.png",
    href: "/properties/greenwood-estate",
  },
  {
    name: "Ocean Pearl Tower",
    location: "Colombo 03",
    price: "LKR 92M",
    beds: 3,
    baths: 2,
    sqft: "2,100",
    image: "/Images/OceanPearlTower.png",
    href: "/properties/ocean-pearl-tower",
  },
  {
    name: "The Crest Residences",
    location: "Cinnamon Gardens",
    price: "LKR 210M",
    beds: 4,
    baths: 3,
    sqft: "3,200",
    image: "/Images/TheCrestResidences.png",
    href: "/properties/the-crest-residences",
  },
  {
    name: "The Harbour Suites",
    location: "Port City, Colombo",
    price: "LKR 168M",
    beds: 3,
    baths: 3,
    sqft: "2,450",
    image: "/Images/TheHarbourSuites.png",
    href: "/properties/the-harbour-suites",
  },
  {
    name: "Villa Serenity",
    location: "Negombo Lagoon",
    price: "LKR 320M",
    beds: 6,
    baths: 5,
    sqft: "5,200",
    image: "/Images/VillaSerenity.png",
    href: "/properties/villa-serenity",
  },
  {
    name: "Azure Business Hub",
    location: "Orugodawatta",
    price: "LKR 124M",
    beds: 2,
    baths: 2,
    sqft: "1,850",
    image: "/Images/AzureBusinessHub.png",
    href: "/properties/azure-business-hub",
  },
] as const;

const GAP_PX = 16;

export function LatestPropertiesStrip() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncScrollState = useCallback(() => {
    const sc = scrollerRef.current;
    if (!sc || sc.children.length === 0) return;

    const first = sc.children[0] as HTMLElement;
    const step = first.offsetWidth + GAP_PX;
    const idx = Math.round(sc.scrollLeft / step);
    const clamped = Math.min(Math.max(0, idx), LISTINGS.length - 1);
    setActive(clamped);

    const maxScroll = sc.scrollWidth - sc.clientWidth;
    setCanPrev(sc.scrollLeft > 2);
    setCanNext(sc.scrollLeft < maxScroll - 2);
  }, []);

  useEffect(() => {
    const sc = scrollerRef.current;
    if (!sc) return;

    syncScrollState();
    sc.addEventListener("scroll", syncScrollState, { passive: true });
    window.addEventListener("resize", syncScrollState);

    return () => {
      sc.removeEventListener("scroll", syncScrollState);
      window.removeEventListener("resize", syncScrollState);
    };
  }, [syncScrollState]);

  const scrollByStep = (dir: "left" | "right") => {
    const sc = scrollerRef.current;
    if (!sc || sc.children.length === 0) return;
    const first = sc.children[0] as HTMLElement;
    const step = first.offsetWidth + GAP_PX;
    sc.scrollBy({
      left: dir === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  const scrollToIndex = (index: number) => {
    const sc = scrollerRef.current;
    if (!sc || sc.children.length === 0) return;
    const first = sc.children[0] as HTMLElement;
    const step = first.offsetWidth + GAP_PX;
    sc.scrollTo({ left: index * step, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#F5F0EB] px-4 py-16 sm:px-6 md:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center md:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
            Just Listed
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,4vw,2.65rem)] font-bold leading-tight tracking-tight text-[#1C1C1E]">
            Fresh on the Market
          </h2>
        </header>

        <div className="relative">
          <button
            type="button"
            className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#C1714F] text-white shadow-md transition hover:bg-[#a85d3f] disabled:pointer-events-none disabled:opacity-35 sm:h-11 sm:w-11 lg:h-12 lg:w-12"
            aria-label="Previous properties"
            disabled={!canPrev}
            onClick={() => scrollByStep("left")}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#C1714F] text-white shadow-md transition hover:bg-[#a85d3f] disabled:pointer-events-none disabled:opacity-35 sm:h-11 sm:w-11 lg:h-12 lg:w-12"
            aria-label="Next properties"
            disabled={!canNext}
            onClick={() => scrollByStep("right")}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden scroll-smooth px-11 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-12 md:px-14 [&::-webkit-scrollbar]:hidden"
          >
            {LISTINGS.map((item) => (
              <article
                key={item.name}
                className="flex min-w-full shrink-0 snap-center flex-col overflow-hidden rounded-2xl bg-white shadow-sm lg:min-w-[calc((100%-2rem)/3)]"
              >
                <Link
                  href={item.href}
                  className="relative block aspect-[4/3] w-full overflow-hidden"
                >
                  <Image
                    src={item.image}
                    alt={`${item.name}, ${item.location}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-serif text-lg font-bold text-[#1C1C1E]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-500">
                    <PinIcon className="h-3.5 w-3.5 shrink-0" />
                    {item.location}
                  </p>
                  <p className="mt-2 text-lg font-bold text-[#C1714F]">
                    {item.price}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-xs font-medium text-zinc-600">
                    <span>{item.beds} Beds</span>
                    <span className="text-zinc-300">·</span>
                    <span>{item.baths} Baths</span>
                    <span className="text-zinc-300">·</span>
                    <span>{item.sqft} Sq Ft</span>
                  </div>
                  <Link
                    href={item.href}
                    className="mt-4 inline-flex w-fit text-sm font-semibold text-[#C1714F] transition hover:text-[#a85d3f]"
                  >
                    View Details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Listing position"
        >
          {LISTINGS.map((item, i) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to ${item.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-8 bg-[#C1714F]"
                  : "w-2 bg-zinc-300 hover:bg-zinc-400"
              }`}
              onClick={() => scrollToIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
