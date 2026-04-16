import Image from "next/image";
import Link from "next/link";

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

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
      />
    </svg>
  );
}

type Property = {
  name: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  href: string;
};

const FEATURED_TOP: [Property, Property, Property] = [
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
];

const FEATURED_ROW: [Property, Property, Property] = [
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
];

function PropertyCard({
  property,
  className = "",
  priority = false,
}: {
  property: Property;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={property.href}
      className={`group relative block h-full min-h-0 overflow-hidden rounded-2xl ${className}`}
    >
      <div className="relative h-full min-h-[240px] w-full">
        <Image
          src={property.image}
          alt={`${property.name}, ${property.location}`}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 via-40% to-transparent" />
        <div className="absolute inset-0 bg-[#C1714F]/0 transition-colors duration-700 ease-out group-hover:bg-[#C1714F]/20" />

        <div className="absolute inset-x-0 bottom-0 z-[1] p-5 sm:p-6">
          <h3 className="font-serif text-xl font-bold leading-tight text-white sm:text-2xl">
            {property.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-white/90">
            <PinIcon className="h-3.5 w-3.5 shrink-0 opacity-90" />
            <span>{property.location}</span>
          </p>
          <p className="mt-2 text-lg font-bold text-[#C1714F] sm:text-xl">
            {property.price}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-white/95 sm:text-sm">
            <span>{property.beds} Beds</span>
            <span className="text-white/40" aria-hidden>
              |
            </span>
            <span>{property.baths} Baths</span>
            <span className="text-white/40" aria-hidden>
              |
            </span>
            <span>{property.sqft} Sq Ft</span>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-5 right-5 z-[2] flex translate-y-2 items-center gap-2 text-sm font-medium text-white opacity-0 transition-all duration-700 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:bottom-6 sm:right-6">
          <span>View Property</span>
          <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden />
        </div>
      </div>
    </Link>
  );
}

export function FeaturedProperties() {
  const [large, ...stacked] = FEATURED_TOP;

  return (
    <section className="w-full bg-[#F5F0EB] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 text-center md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
            Featured
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,5vw,3.25rem)] font-bold leading-tight tracking-tight text-[#1C1C1E]">
            Exceptional Properties
          </h2>
        </header>

        <div className="grid min-h-0 grid-cols-1 gap-4 lg:min-h-[520px] lg:grid-cols-5 lg:grid-rows-2 lg:gap-5">
          <PropertyCard
            property={large}
            priority
            className="lg:col-span-3 lg:row-span-2 lg:h-full"
          />
          <PropertyCard
            property={stacked[0]}
            className="lg:col-span-2 lg:row-start-1 lg:h-full"
          />
          <PropertyCard
            property={stacked[1]}
            className="lg:col-span-2 lg:row-start-2 lg:h-full"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 md:grid-cols-3 lg:gap-5">
          {FEATURED_ROW.map((p) => (
            <PropertyCard key={p.name} property={p} className="min-h-[280px]" />
          ))}
        </div>
      </div>
    </section>
  );
}
