import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  {
    emoji: "🏙️",
    name: "Luxury Apartments",
    listings: 48,
    image: "/Images/Category_LuxuryApartment.png",
    href: "/properties?category=luxury-apartments",
  },
  {
    emoji: "🏡",
    name: "Private Villas",
    listings: 24,
    image: "/Images/Category_PrivateVillas.png",
    href: "/properties?category=villas",
  },
  {
    emoji: "🌊",
    name: "Waterfront Properties",
    listings: 16,
    image: "/Images/Category_Waterfront.png",
    href: "/properties?category=waterfront",
  },
  {
    emoji: "🏢",
    name: "Commercial Spaces",
    listings: 32,
    image: "/Images/Category_Commercial.png",
    href: "/properties?category=commercial",
  },
] as const;

export function CategoryShowcase() {
  return (
    <section className="w-full bg-[#1C1C1E] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 text-center md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
            Browse By
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,4.5vw,2.75rem)] font-bold leading-tight tracking-tight text-white">
            What Are You Looking For?
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-5 lg:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group relative block min-h-[260px] overflow-hidden rounded-2xl border-2 border-transparent transition-[border-color] duration-500 ease-out hover:border-[#C1714F] sm:min-h-[300px] lg:min-h-[340px]"
            >
              <Image
                src={cat.image}
                alt={`${cat.name} category`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-black/[0.45] transition-colors duration-500 ease-out group-hover:bg-black/[0.35]"
                aria-hidden
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 py-10 text-center">
                <span className="mb-3 text-4xl md:text-5xl" aria-hidden>
                  {cat.emoji}
                </span>
                <h3 className="max-w-[18ch] font-serif text-2xl font-bold leading-tight text-white md:text-3xl lg:text-[1.75rem] xl:text-4xl">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm text-white/90 md:text-base">
                  {cat.listings} Properties
                </p>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex justify-center pb-8 md:pb-10">
                <span className="inline-flex translate-y-14 items-center gap-2 rounded-full bg-[#C1714F] px-6 py-3 text-sm font-semibold text-white opacity-0 shadow-lg transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                  Explore
                  <span aria-hidden className="text-base leading-none">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
