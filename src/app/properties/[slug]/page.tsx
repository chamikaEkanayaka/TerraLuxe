import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PropertyCard } from "@/components/properties/PropertyCard";
import {
  CATEGORY_LABELS,
  getListingBySlug,
  LISTINGS,
  type Listing,
} from "@/data/listings";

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

function similarListings(current: Listing): Listing[] {
  return LISTINGS.filter(
    (l) => l.slug !== current.slug && l.category === current.category,
  ).slice(0, 3);
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return LISTINGS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) return { title: "Property" };
  return {
    title: listing.name,
    description: listing.excerpt,
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) notFound();

  const similar = similarListings(listing);

  return (
    <main className="flex flex-1 flex-col bg-[#F5F0EB]">
      <div className="relative aspect-[21/9] min-h-[240px] w-full sm:min-h-[320px] lg:min-h-[420px]">
        <Image
          src={listing.image}
          alt={`${listing.name}, ${listing.location}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-8 sm:px-8 lg:px-12 lg:pb-12">
          <nav className="text-xs font-medium text-white/80">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="mx-2 text-white/40">/</span>
            <Link href="/properties" className="transition hover:text-white">
              Properties
            </Link>
            <span className="mx-2 text-white/40">/</span>
            <span className="text-white">{listing.name}</span>
          </nav>
          <h1 className="mt-4 max-w-4xl font-serif text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-white sm:text-4xl">
            {listing.name}
          </h1>
          <p className="mt-2 flex items-center gap-2 text-white/90">
            <PinIcon className="h-4 w-4 shrink-0" />
            {listing.location}
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <p className="text-3xl font-bold text-[#C1714F] sm:text-4xl">
                {listing.price}
              </p>
              <span className="rounded-full bg-zinc-200/80 px-3 py-1 text-xs font-medium text-zinc-800">
                {CATEGORY_LABELS[listing.category]}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-6 border-y border-zinc-200 py-6 text-sm text-zinc-700">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Beds
                </p>
                <p className="mt-1 font-semibold text-zinc-900">
                  {listing.category === "commercial"
                    ? "Office"
                    : listing.beds}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Baths
                </p>
                <p className="mt-1 font-semibold text-zinc-900">
                  {listing.baths}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Interior
                </p>
                <p className="mt-1 font-semibold text-zinc-900">
                  {listing.sqft} Sq Ft
                </p>
              </div>
            </div>
            <div className="mt-8">
              <h2 className="font-serif text-xl font-semibold text-zinc-900">
                Overview
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-zinc-700">
                {listing.description}
              </p>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm">
            <p className="font-serif text-lg font-semibold text-zinc-900">
              Interested in this property?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Schedule a private viewing or request the full due-diligence pack.
            </p>
            <Link
              href="/consultation"
              className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#C1714F] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#a85d3f]"
            >
              Book a consultation
            </Link>
            <Link
              href="/contact"
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-full border-2 border-[#C1714F] px-4 py-3 text-center text-sm font-semibold text-[#C1714F] transition hover:bg-[#C1714F]/10"
            >
              Contact the team
            </Link>
            <div className="mt-6 border-t border-zinc-200 pt-6 text-sm text-zinc-600">
              <p>
                <a
                  href="tel:+94112345678"
                  className="font-medium text-zinc-900 hover:text-[#C1714F]"
                >
                  +94 11 234 5678
                </a>
              </p>
              <p className="mt-3">
                <a
                  href="mailto:hello@terraluxe.lk"
                  className="font-medium text-zinc-900 hover:text-[#C1714F]"
                >
                  hello@terraluxe.lk
                </a>
              </p>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-16 border-t border-zinc-200 pt-14">
            <h2 className="font-serif text-2xl font-bold text-[#1C1C1E]">
              Similar properties
            </h2>
            <ul className="mt-8 grid list-none grid-cols-1 gap-8 md:grid-cols-3">
              {similar.map((l) => (
                <li key={l.id}>
                  <PropertyCard listing={l} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
