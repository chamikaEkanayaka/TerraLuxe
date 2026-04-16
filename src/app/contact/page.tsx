import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { OFFICE } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit Terra Luxe in Colombo 03 or send a message—private consultations by appointment.",
};

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
      />
    </svg>
  );
}

function EnvelopeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
      />
    </svg>
  );
}

const MAP_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE.mapQuery)}`;

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#F5F0EB]">
      <section className="relative overflow-hidden bg-[#1C1C1E] pb-12 pt-24 sm:pb-14 sm:pt-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 70% 0%, #C1714F 0%, transparent 55%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <nav className="text-xs font-medium text-white/70">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="mx-2 text-white/35">/</span>
            <span className="text-white/95">Contact</span>
          </nav>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[#C1714F]">
            Get in touch
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.12] tracking-tight text-white">
            We&apos;re here when you&apos;re ready
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Book a private consultation, ask about a listing, or leave a
            message—our desk replies within one business day.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1C1C1E] md:text-2xl">
                Visit &amp; call
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {OFFICE.label}
              </p>
            </div>

            <ul className="space-y-6">
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#C1714F] shadow-sm">
                  <PinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#1C1C1E]">
                    {OFFICE.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <a
                    href={MAP_SEARCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex text-sm font-medium text-[#C1714F] underline-offset-2 hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#C1714F] shadow-sm">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Phone
                  </p>
                  <a
                    href={OFFICE.phoneHref}
                    className="mt-1 block text-sm font-medium text-[#1C1C1E] transition hover:text-[#C1714F]"
                  >
                    {OFFICE.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#C1714F] shadow-sm">
                  <EnvelopeIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${OFFICE.email}`}
                    className="mt-1 block text-sm font-medium text-[#1C1C1E] transition hover:text-[#C1714F]"
                  >
                    {OFFICE.email}
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#C1714F] shadow-sm">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Hours
                  </p>
                  <ul className="mt-2 space-y-2 text-sm text-[#1C1C1E]">
                    {OFFICE.hours.map((row) => (
                      <li
                        key={row.days}
                        className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-8"
                      >
                        <span className="text-zinc-600">{row.days}</span>
                        <span className="font-medium tabular-nums">{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>

            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm shadow-zinc-900/5">
              <p className="font-serif text-lg font-semibold text-[#1C1C1E]">
                Prefer a scheduled sit-down?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Choose a time that works for you—we&apos;ll confirm and prepare
                comps or listings in advance.
              </p>
              <Link
                href="/consultation"
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#C1714F] px-6 text-sm font-semibold text-white transition hover:bg-[#a85d3f]"
              >
                Book consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-6">
              <h2 className="font-serif text-xl font-semibold text-[#1C1C1E] md:text-2xl">
                Send a message
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Share a few details and we&apos;ll route your enquiry to the
                right advisor. For sensitive matters, say so in your message—we
                can arrange a call instead of email.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
