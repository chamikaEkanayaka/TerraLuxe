import Image from "next/image";
import Link from "next/link";

const CHECKPOINTS = [
  "Trusted by 500+ families",
  "LKR 2 Billion in property transactions",
  "Colombo's most awarded agency",
] as const;

export function AboutSnippet() {
  return (
    <section className="w-full bg-[#F5F0EB]">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2 lg:items-stretch">
        <div className="relative h-full min-h-[300px] border-l-4 border-[#C1714F] sm:min-h-[380px]">
          <Image
            src="/Images/AboutSnippet.png"
            alt="Terra Luxe office and team"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority={false}
          />
          <div className="absolute left-6 top-6 z-[1] rounded-md bg-[#C1714F] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm">
            Est. 2012
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 md:py-16 lg:px-14 lg:py-20 xl:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
            Our Story
          </p>
          <h2 className="mt-4 max-w-xl font-serif text-[clamp(1.85rem,4vw,2.85rem)] font-bold leading-[1.12] tracking-tight text-[#1C1C1E]">
            We Know Colombo. We Know Luxury.
          </h2>

          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-zinc-700 md:text-xl md:leading-relaxed">
            <p>
              For over a decade, we have guided families and investors through
              Colombo&apos;s most distinguished addresses—with discretion,
              clarity, and a genuine love for the city we call home.
            </p>
            <p>
              Our team pairs local insight with a calm, editorial approach, so
              every decision feels considered—not rushed.
            </p>
          </div>

          <ul className="mt-10 max-w-xl space-y-3.5 text-base font-medium text-[#1C1C1E] md:text-lg">
            {CHECKPOINTS.map((line) => (
              <li key={line} className="flex gap-2.5 leading-snug">
                <span className="shrink-0 text-[#C1714F]" aria-hidden>
                  →
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#C1714F] bg-transparent px-8 py-3.5 text-sm font-semibold text-[#C1714F] transition-colors hover:bg-[#C1714F] hover:text-white"
            >
              Meet Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
