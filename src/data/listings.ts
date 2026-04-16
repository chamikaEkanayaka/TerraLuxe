export type ListingCategory =
  | "luxury-apartments"
  | "villas"
  | "waterfront"
  | "commercial"
  | "new-developments";

export type Listing = {
  id: string;
  slug: string;
  name: string;
  location: string;
  price: string;
  /** LKR millions — for sorting */
  priceMillion: number;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  category: ListingCategory;
  featured: boolean;
  excerpt: string;
  description: string;
};

export const CATEGORY_LABELS: Record<ListingCategory, string> = {
  "luxury-apartments": "Luxury Apartments",
  villas: "Private Villas",
  waterfront: "Waterfront Properties",
  commercial: "Commercial Spaces",
  "new-developments": "New Developments",
};

export const LISTINGS: Listing[] = [
  {
    id: "1",
    slug: "greenwood-estate",
    name: "Greenwood Estate",
    location: "Battaramulla, Colombo",
    price: "LKR 485M",
    priceMillion: 485,
    beds: 5,
    baths: 4,
    sqft: "4,800",
    image: "/Images/GreenwoodEstate.png",
    category: "villas",
    featured: true,
    excerpt: "A gated estate with mature gardens and sunset views over the Diyawanna.",
    description:
      "Greenwood Estate offers generous living across two levels, a private pool terrace, and a separate staff wing. Minutes from diplomatic enclaves yet wrapped in greenery.",
  },
  {
    id: "2",
    slug: "ocean-pearl-tower",
    name: "Ocean Pearl Tower",
    location: "Colombo 03",
    price: "LKR 92M",
    priceMillion: 92,
    beds: 3,
    baths: 2,
    sqft: "2,100",
    image: "/Images/OceanPearlTower.png",
    category: "luxury-apartments",
    featured: true,
    excerpt: "Floor-to-ceiling glass, sea breezes, and a concierge that remembers your name.",
    description:
      "High-floor residence in Ocean Pearl Tower with dual aspects, imported finishes, and direct access to the city’s finest dining and retail.",
  },
  {
    id: "3",
    slug: "the-crest-residences",
    name: "The Crest Residences",
    location: "Cinnamon Gardens",
    price: "LKR 210M",
    priceMillion: 210,
    beds: 4,
    baths: 3,
    sqft: "3,200",
    image: "/Images/TheCrestResidences.png",
    category: "luxury-apartments",
    featured: true,
    excerpt: "Tree-lined quiet with the pulse of Colombo a short drive away.",
    description:
      "Corner unit with wraparound terraces, formal dining, and a study that doubles as a quiet library. Designed for families who entertain.",
  },
  {
    id: "4",
    slug: "the-harbour-suites",
    name: "The Harbour Suites",
    location: "Port City, Colombo",
    price: "LKR 168M",
    priceMillion: 168,
    beds: 3,
    baths: 3,
    sqft: "2,450",
    image: "/Images/TheHarbourSuites.png",
    category: "waterfront",
    featured: false,
    excerpt: "Marina views and a walkable waterfront lifestyle.",
    description:
      "Contemporary suites with yacht-club access, smart-home ready wiring, and sunrise light across the living spaces.",
  },
  {
    id: "5",
    slug: "villa-serenity",
    name: "Villa Serenity",
    location: "Negombo Lagoon",
    price: "LKR 320M",
    priceMillion: 320,
    beds: 6,
    baths: 5,
    sqft: "5,200",
    image: "/Images/VillaSerenity.png",
    category: "villas",
    featured: true,
    excerpt: "Lagoon-edge living with room for everyone—and a few guests.",
    description:
      "Six-bedroom villa with pool pavilion, outdoor kitchen, and a private jetty berth option. Ideal as a legacy home or low-density retreat.",
  },
  {
    id: "6",
    slug: "azure-business-hub",
    name: "Azure Business Hub",
    location: "Orugodawatta",
    price: "LKR 124M",
    priceMillion: 124,
    beds: 2,
    baths: 2,
    sqft: "1,850",
    image: "/Images/AzureBusinessHub.png",
    category: "commercial",
    featured: false,
    excerpt: "Grade-A office shell with flexible fit-out potential.",
    description:
      "Corner floor plate with natural light, dedicated lift lobby access, and parking allocation suited to growing teams.",
  },
  {
    id: "7",
    slug: "skyline-penthouse-01",
    name: "Skyline Penthouse I",
    location: "Colombo 07",
    price: "LKR 275M",
    priceMillion: 275,
    beds: 4,
    baths: 4,
    sqft: "3,600",
    image: "/Images/Category_LuxuryApartment.png",
    category: "luxury-apartments",
    featured: false,
    excerpt: "Duplex penthouse with private lift and wraparound deck.",
    description:
      "Rare duplex configuration with cinema room, wine wall, and uninterrupted city-to-sea panoramas from the master suite.",
  },
  {
    id: "8",
    slug: "lagoon-villa-estate",
    name: "Lagoon Villa Estate",
    location: "Battaramulla",
    price: "LKR 410M",
    priceMillion: 410,
    beds: 5,
    baths: 5,
    sqft: "4,200",
    image: "/Images/Category_PrivateVillas.png",
    category: "villas",
    featured: false,
    excerpt: "Courtyard plan with water features and mature palms.",
    description:
      "Designed around a central courtyard, this villa balances privacy and flow with separate guest quarters and a home office wing.",
  },
  {
    id: "9",
    slug: "marina-waterfront-residence",
    name: "Marina Waterfront Residence",
    location: "Port City, Colombo",
    price: "LKR 198M",
    priceMillion: 198,
    beds: 3,
    baths: 3,
    sqft: "2,600",
    image: "/Images/Category_Waterfront.png",
    category: "waterfront",
    featured: true,
    excerpt: "Direct marina frontage with private terrace mooring access.",
    description:
      "Wake to water at your doorstep. This residence pairs premium appliances with outdoor living scaled for weekend gatherings.",
  },
  {
    id: "10",
    slug: "metro-commercial-plaza",
    name: "Metro Commercial Plaza",
    location: "Colombo 04",
    price: "LKR 89M",
    priceMillion: 89,
    beds: 0,
    baths: 2,
    sqft: "2,400",
    image: "/Images/Category_Commercial.png",
    category: "commercial",
    featured: false,
    excerpt: "Showroom-ready shell on a high-visibility corridor.",
    description:
      "Ground-plus-mezzanine commercial space with loading access, strong ceiling heights, and signage visibility from the main road.",
  },
  {
    id: "11",
    slug: "harbour-rise-phase-b",
    name: "Harbour Rise — Phase B",
    location: "Port City, Colombo",
    price: "LKR 142M",
    priceMillion: 142,
    beds: 3,
    baths: 2,
    sqft: "2,050",
    image: "/Images/TheHarbourSuites.png",
    category: "new-developments",
    featured: true,
    excerpt: "Pre-completion pricing with phased handover options.",
    description:
      "Phase B introduces larger balconies and upgraded MEP. Buyers may select from two interior palettes prior to handover.",
  },
];

export function getListingBySlug(slug: string): Listing | undefined {
  return LISTINGS.find((l) => l.slug === slug);
}

export type ListingSearchParams = {
  category?: string;
  q?: string;
  budget?: string;
  sort?: string;
  featured?: string;
};

export function filterAndSortListings(
  listings: Listing[],
  params: ListingSearchParams,
): Listing[] {
  let result = [...listings];

  if (params.category) {
    result = result.filter((l) => l.category === params.category);
  }

  if (params.featured === "1" || params.featured === "true") {
    result = result.filter((l) => l.featured);
  }

  if (params.q?.trim()) {
    const q = params.q.trim().toLowerCase();
    result = result.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q),
    );
  }

  if (params.budget) {
    const b = params.budget;
    if (b === "100") {
      result = result.filter((l) => l.priceMillion < 100);
    } else if (b === "100-250") {
      result = result.filter(
        (l) => l.priceMillion >= 100 && l.priceMillion <= 250,
      );
    } else if (b === "250") {
      result = result.filter((l) => l.priceMillion > 250);
    }
  }

  const sort = params.sort ?? "newest";
  if (sort === "price-asc") {
    result.sort((a, b) => a.priceMillion - b.priceMillion);
  } else if (sort === "price-desc") {
    result.sort((a, b) => b.priceMillion - a.priceMillion);
  } else {
    result.sort((a, b) => Number(b.id) - Number(a.id));
  }

  return result;
}
