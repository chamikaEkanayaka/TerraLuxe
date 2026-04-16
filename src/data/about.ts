export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export type PressItem = {
  outlet: string;
  title: string;
  year: string;
};

export const VALUE_PILLARS = [
  {
    title: "Discretion first",
    body: "High-value moves deserve quiet confidence. We protect your time, your privacy, and your negotiating position at every step.",
  },
  {
    title: "Colombo-native insight",
    body: "Neighborhoods evolve block by block. Our advisors live the market—not just read the listings—so guidance stays grounded in reality.",
  },
  {
    title: "Editorial clarity",
    body: "No noise, no pressure. We present options with context and let you decide on your timeline, with documentation you can trust.",
  },
] as const;

export const TEAM: TeamMember[] = [
  {
    name: "Amaya Perera",
    role: "Founder & Managing Director",
    bio: "Former private banking lead turned broker, Amaya built Terra Luxe around long relationships and unhurried counsel.",
    initials: "AP",
  },
  {
    name: "Rohan De Silva",
    role: "Head of Residential Sales",
    bio: "Specialist in Cinnamon Gardens, Colombo 7, and waterfront stock—Rohan pairs comps with lifestyle fit, not just square footage.",
    initials: "RD",
  },
  {
    name: "Nethra Jayawardena",
    role: "Director, New Developments",
    bio: "From off-plan launches to investor roadmaps, Nethra coordinates developers, legal, and buyers into one calm thread.",
    initials: "NJ",
  },
  {
    name: "Dilan Fernando",
    role: "Client Experience Lead",
    bio: "Every viewing, document, and handover runs through Dilan’s team—so nothing falls through when timelines tighten.",
    initials: "DF",
  },
];

export const PRESS: PressItem[] = [
  {
    outlet: "Daily Financial Review",
    title: "How boutique agencies are reshaping Colombo’s luxury housing ladder",
    year: "2024",
  },
  {
    outlet: "South Asian Property Quarterly",
    title: "Terra Luxe on curating waterfront inventory without the auction-room drama",
    year: "2023",
  },
  {
    outlet: "Lanka Living",
    title: "Inside the calm consultation room: Terra Luxe’s slower approach to fast-moving deals",
    year: "2023",
  },
];

export const AWARDS = [
  { name: "Best Luxury Brokerage — Western Province", org: "Sri Lanka Property Awards", year: "2024" },
  { name: "Excellence in Client Service", org: "Asia Real Estate Federation", year: "2023" },
  { name: "Editor’s Choice: Boutique Agency", org: "Colombo Design & Living", year: "2022" },
] as const;
