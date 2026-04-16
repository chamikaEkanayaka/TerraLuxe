import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/data/listings";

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

function bedLabel(listing: Listing) {
  if (listing.category === "commercial") return "Office";
  if (listing.beds === 0) return "—";
  return `${listing.beds} Beds`;
}

export function PropertyCard({ listing }: { listing: Listing }) {
  const href = `/properties/${listing.slug}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/80 transition-shadow hover:shadow-md">
      <Link href={href} className="relative block aspect-[4/3] w-full overflow-hidden">
        <Image
          src={listing.image}
          alt={`${listing.name}, ${listing.location}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
        {listing.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-[#C1714F] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
            Featured
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="font-serif text-lg font-bold text-[#1C1C1E] sm:text-xl">
          <Link href={href} className="transition hover:text-[#C1714F]">
            {listing.name}
          </Link>
        </h2>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-500">
          <PinIcon className="h-3.5 w-3.5 shrink-0" />
          {listing.location}
        </p>
        <p className="mt-2 text-lg font-bold text-[#C1714F]">{listing.price}</p>
        <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-xs font-medium text-zinc-600">
          <span>{bedLabel(listing)}</span>
          <span className="text-zinc-300">·</span>
          <span>{listing.baths} Baths</span>
          <span className="text-zinc-300">·</span>
          <span>{listing.sqft} Sq Ft</span>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-600">
          {listing.excerpt}
        </p>
        <Link
          href={href}
          className="mt-4 inline-flex w-fit text-sm font-semibold text-[#C1714F] transition hover:text-[#a85d3f]"
        >
          View Details →
        </Link>
      </div>
    </article>
  );
}
