import Link from "next/link";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { PropertyFilters } from "@/components/properties/PropertyFilters";
import {
  filterAndSortListings,
  LISTINGS,
} from "@/data/listings";

function firstParam(
  v: string | string[] | undefined,
): string {
  if (Array.isArray(v)) return v[0] ?? "";
  return typeof v === "string" ? v : "";
}

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PropertiesPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const category = firstParam(sp.category);
  const q = firstParam(sp.q);
  const budget = firstParam(sp.budget);
  const sort = firstParam(sp.sort) || "newest";
  const featured = firstParam(sp.featured) === "1";

  const filtered = filterAndSortListings(LISTINGS, {
    category: category || undefined,
    q: q || undefined,
    budget: budget || undefined,
    sort: sort || undefined,
    featured: featured ? "1" : undefined,
  });

  return (
    <main className="flex flex-1 flex-col bg-[#F5F0EB] pt-24 sm:pt-28">
      <div className="border-b border-zinc-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-11">
          <nav className="text-xs font-medium text-zinc-500">
            <Link href="/" className="transition hover:text-[#C1714F]">
              Home
            </Link>
            <span className="mx-2 text-zinc-300">/</span>
            <span className="text-zinc-800">Properties</span>
          </nav>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
            Browse
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[#1C1C1E]">
            Properties
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-zinc-600">
            Explore curated listings across Colombo—from penthouses and villas to
            waterfront homes and commercial space. Use filters to narrow what
            matters to you.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <PropertyFilters
          defaultCategory={category}
          defaultQ={q}
          defaultBudget={budget}
          defaultSort={sort}
          defaultFeatured={featured}
        />

        <p className="mt-8 text-sm text-zinc-600">
          Showing{" "}
          <span className="font-semibold text-zinc-900">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "property" : "properties"}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white/60 px-6 py-16 text-center">
            <p className="font-serif text-xl font-semibold text-zinc-800">
              No properties match your filters
            </p>
            <p className="mt-2 text-zinc-600">
              Try clearing search or broadening the budget range.
            </p>
            <Link
              href="/properties"
              className="mt-6 inline-flex rounded-full bg-[#C1714F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a85d3f]"
            >
              Reset filters
            </Link>
          </div>
        ) : (
          <ul className="mt-8 grid list-none grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((listing) => (
              <li key={listing.id}>
                <PropertyCard listing={listing} />
              </li>
            ))}
          </ul>
        )}

        <section className="mt-16 rounded-2xl border border-zinc-200/80 bg-[#1C1C1E] px-6 py-10 text-center sm:px-10">
          <p className="font-serif text-xl font-semibold text-white md:text-2xl">
            Not seeing the right fit?
          </p>
          <p className="mt-2 text-white/75">
            Tell us what you are looking for—we often know of off-market options.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/consultation"
              className="inline-flex min-h-[44px] w-full max-w-xs items-center justify-center rounded-full bg-[#C1714F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a85d3f] sm:w-auto"
            >
              Book a consultation
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] w-full max-w-xs items-center justify-center rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
