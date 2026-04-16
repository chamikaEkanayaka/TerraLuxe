const POINTS = [
  {
    num: "01",
    title: "Curated Listings Only",
    description: "Every property is handpicked and verified.",
  },
  {
    num: "02",
    title: "Expert Local Knowledge",
    description: "12 years of Colombo market expertise.",
  },
  {
    num: "03",
    title: "White Glove Service",
    description: "Dedicated agent from search to keys.",
  },
  {
    num: "04",
    title: "Transparent Pricing",
    description: "No hidden fees ever — ever.",
  },
] as const;

export function WhyTerraLuxe() {
  return (
    <section className="w-full bg-[#E8DDD0] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
            Why Us
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,4vw,2.65rem)] font-bold leading-tight tracking-tight text-[#1C1C1E]">
            The Terra Luxe Standard
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {POINTS.map((point) => (
            <article
              key={point.num}
              className="relative overflow-hidden rounded-2xl border-b border-[#C1714F]/40 border-l-4 border-l-transparent bg-white p-8 shadow-sm transition-colors duration-300 hover:border-l-[#C1714F] md:p-9"
            >
              <span
                className="pointer-events-none absolute -right-2 top-0 font-serif text-[clamp(4.5rem,12vw,7rem)] font-bold leading-none text-[#C1714F]/[0.12] select-none"
                aria-hidden
              >
                {point.num}
              </span>
              <div className="relative z-[1]">
                <h3 className="max-w-[16ch] font-serif text-xl font-bold leading-snug text-[#1C1C1E] md:text-2xl">
                  {point.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-zinc-600 md:text-[1.05rem]">
                  {point.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
