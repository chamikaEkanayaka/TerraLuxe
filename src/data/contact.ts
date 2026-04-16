export const OFFICE = {
  label: "Showroom & private consultations",
  addressLines: ["Colombo 03", "Sri Lanka"] as const,
  mapQuery: "Colombo 03 Sri Lanka",
  phoneDisplay: "+94 11 234 5678",
  phoneHref: "tel:+94112345678",
  email: "hello@terraluxe.lk",
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday", time: "10:00 AM – 3:00 PM" },
    { days: "Sunday & public holidays", time: "By appointment" },
  ] as const,
} as const;

/** Inquiry reasons shown in the contact form dropdown */
export const INQUIRY_TYPES = [
  { value: "", label: "Select a topic" },
  { value: "buy", label: "Buying a property" },
  { value: "sell", label: "Selling or listing" },
  { value: "rent", label: "Rentals" },
  { value: "develop", label: "New developments" },
  { value: "other", label: "Something else" },
] as const;
