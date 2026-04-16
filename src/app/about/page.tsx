import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AWARDS,
  PRESS,
  TEAM,
  VALUE_PILLARS,
} from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Terra Luxe is Colombo’s boutique luxury brokerage—local insight, editorial clarity, and discretion since 2012.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#F5F0EB]">
      <section className="relative min-h-[min(52vh,420px)] w-full sm:min-h-[min(48vh,480px)]">
        <Image
          src="/Images/AboutSnippet.png"
          alt="Terra Luxe office and welcoming interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E] via-[#1C1C1E]/55 to-[#1C1C1E]/20" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-10 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14">
          <nav className="text-xs font-medium text-white/75">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="mx-2 text-white/35">/</span>
            <span className="text-white/95">About</span>
          </nav>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#C1714F]">
            Est. 2012 · Colombo
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-white">
            A quieter way to move through luxury real estate
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            We are a boutique team obsessed with clarity—matching distinguished
            homes with people who value calm counsel over volume and noise.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1C1C1E] md:text-3xl">
            We know Colombo. We know luxury.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-zinc-700 md:text-xl">
            For over a decade we have guided families and investors through
            the city&apos;s most distinguished addresses—with discretion,
            documentation you can rely on, and respect for how much sits
            behind every decision.
          </p>
        </div>

        <ul className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-3 sm:gap-8">
          <li className="rounded-2xl border border-zinc-200/80 bg-white/70 px-6 py-8 text-center shadow-sm shadow-zinc-900/5">
            <p className="font-serif text-3xl font-semibold text-[#C1714F] md:text-4xl">
              500+
            </p>
            <p className="mt-2 text-sm font-medium text-[#1C1C1E]">
              Families &amp; investors guided
            </p>
          </li>
          <li className="rounded-2xl border border-zinc-200/80 bg-white/70 px-6 py-8 text-center shadow-sm shadow-zinc-900/5">
            <p className="font-serif text-3xl font-semibold text-[#C1714F] md:text-4xl">
              LKR 2B+
            </p>
            <p className="mt-2 text-sm font-medium text-[#1C1C1E]">
              In curated transactions
            </p>
          </li>
          <li className="rounded-2xl border border-zinc-200/80 bg-white/70 px-6 py-8 text-center shadow-sm shadow-zinc-900/5">
            <p className="font-serif text-3xl font-semibold text-[#C1714F] md:text-4xl">
              12+
            </p>
            <p className="mt-2 text-sm font-medium text-[#1C1C1E]">
              Years of focused practice
            </p>
          </li>
        </ul>

        <section
          aria-labelledby="values-heading"
          className="mt-20 border-t border-zinc-200/90 pt-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="values-heading"
              className="font-serif text-2xl font-semibold text-[#1C1C1E] md:text-3xl"
            >
              How we work
            </h2>
            <p className="mt-4 text-zinc-600">
              Three principles shape every listing tour, negotiation, and
              handover.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {VALUE_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="border-l-4 border-[#C1714F] pl-6"
              >
                <h3 className="font-serif text-xl font-semibold text-[#1C1C1E]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="team"
          className="mt-24 scroll-mt-28 border-t border-zinc-200/90 pt-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
              Leadership
            </p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1C1C1E] md:text-3xl">
              Our team
            </h2>
            <p className="mt-4 text-zinc-600">
              A small senior group—no rotating cast—so you always know who
              owns your file.
            </p>
          </div>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-12">
            {TEAM.map((member) => (
              <li key={member.name}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm shadow-zinc-900/5">
                  <div
                    className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-[#2c2c2e] via-[#1C1C1E] to-[#141416]"
                    aria-hidden
                  >
                    <span className="font-serif text-4xl font-semibold tracking-wide text-[#C1714F] sm:text-5xl">
                      {member.initials}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-6 py-7 sm:px-7">
                    <h3 className="font-serif text-xl font-semibold text-[#1C1C1E]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#C1714F]">
                      {member.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                      {member.bio}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="press"
          className="mt-24 scroll-mt-28 border-t border-zinc-200/90 pt-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
              Recognition
            </p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1C1C1E] md:text-3xl">
              Press &amp; awards
            </h2>
            <p className="mt-4 text-zinc-600">
              Selected coverage and industry acknowledgements.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                In the press
              </h3>
              <ul className="mt-6 space-y-6">
                {PRESS.map((item) => (
                  <li
                    key={`${item.outlet}-${item.year}`}
                    className="border-b border-zinc-200/80 pb-6 last:border-0 last:pb-0"
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-[#C1714F]">
                      {item.outlet} · {item.year}
                    </p>
                    <p className="mt-2 text-base font-medium leading-snug text-[#1C1C1E]">
                      “{item.title}”
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Awards
              </h3>
              <ul className="mt-6 space-y-5">
                {AWARDS.map((a) => (
                  <li
                    key={`${a.name}-${a.year}`}
                    className="flex gap-4 rounded-xl border border-zinc-200/80 bg-white/80 px-5 py-4"
                  >
                    <span
                      className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#C1714F]"
                      aria-hidden
                    />
                    <div>
                      <p className="font-medium text-[#1C1C1E]">{a.name}</p>
                      <p className="mt-1 text-sm text-zinc-600">
                        {a.org} · {a.year}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-24 rounded-2xl bg-[#1C1C1E] px-8 py-12 text-center sm:px-12 sm:py-14">
          <h2 className="font-serif text-2xl font-semibold text-white md:text-3xl">
            Ready to talk through your next move?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-white/75">
            Book a private consultation or reach our desk—whichever fits your
            schedule.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Link
              href="/consultation"
              className="inline-flex min-h-11 w-full max-w-xs items-center justify-center rounded-full bg-[#C1714F] px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a85d3f] sm:w-auto"
            >
              Book consultation
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 w-full max-w-xs items-center justify-center rounded-full border border-white/45 px-8 py-2.5 text-sm font-semibold text-white transition hover:border-white/70 hover:bg-white/10 sm:w-auto"
            >
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
