/**
 * CLIENT DEMO CONFIG — edit this file to rebrand the whole site.
 * `icon` values must be keys in src/components/icons.ts.
 */
export type CleanType = "standard" | "deep" | "moveOut";
export type Frequency = "oneTime" | "weekly" | "biWeekly";

export interface SiteConfig {
  businessName: string; tagline: string; phone: string; phoneHref: string; email: string;
  currency: "$" | "£"; city: string; region: string; address: string; serviceAreas: string[]; hours: { days: string; time: string }[];
  theme: { brand: string; brandDark: string; accent: string; ink: string; soft: string; paper: string };
  pricing: { base: Record<CleanType, number>; perBedroom: number; perBathroom: number; frequencyDiscount: Record<Frequency, number> };
  services: { title: string; blurb: string; icon: string; from: number; big?: boolean; includes?: string[] }[];
  addOns: { name: string; price: number }[];
  tiers: { name: string; price: number; features: string[]; popular?: boolean }[];
  checklist: Record<string, string[]>;
  reviews: { name: string; location: string; rating: number; text: string; service: string }[];
  faqs: { q: string; a: string }[];
  vetting: { title: string; text: string }[];
  gallery: { id: string; category: "Kitchen" | "Bathroom" | "Living Room" | "Commercial"; title: string; note: string }[];
  rating: { score: string; count: string; source: string };
  stats: { value: string; label: string }[];
  /** Latitude / longitude of the business, used to centre the dotted globe on the home page. */
  mapCenter: { lat: number; lon: number };
  serviceRadius: string;
  /** Leave a field empty ("") to hide it everywhere. */
  social: { instagram: string; facebook: string; google: string; whatsapp: string };
  license: string;
  team: { name: string; role: string; bio: string }[];
  offers: { badge: string; title: string; text: string }[];
  languages: string[];
  tagline2: string;
}

export const siteConfig: SiteConfig = {
  // Brooklyn Cleaning Services Inc. demo. Pricing figures are DEMO placeholders: confirm real rates with the client.
  businessName: "Brooklyn Cleaning Services",
  tagline: "Spotless homes & offices across NYC. Guaranteed in 24 hours.",
  tagline2: "Brooklyn Cleaning Services Inc.",
  phone: "(929) 377-1090",
  phoneHref: "+19293771090",
  email: "info@bklnclean.com",
  currency: "$",
  city: "Brooklyn, NY",
  region: "New York City",
  address: "1620 Bay Ridge Ave, Brooklyn, NY 11204",
  serviceAreas: [
    "Brooklyn",
    "Manhattan",
    "The Bronx",
    "Bay Ridge",
    "Williamsburg",
    "Park Slope",
    "Downtown Brooklyn",
    "Greater NYC",
  ],
  hours: [
    { days: "Every day", time: "Open 7 days a week" },
    { days: "Scheduling", time: "24/7 flexible booking" },
    { days: "Languages", time: "English · Русский · Қазақша" },
  ],
  theme: {
    brand: "#0B5ED7",
    brandDark: "#0A2A5C",
    accent: "#F5B82E",
    ink: "#0B1424",
    soft: "#E8EFFA",
    paper: "#F8FAFD",
  },
  pricing: {
    base: { standard: 120, deep: 220, moveOut: 260 },
    perBedroom: 30,
    perBathroom: 25,
    frequencyDiscount: { oneTime: 0, weekly: 0.15, biWeekly: 0.1 },
  },
  services: [
    {
      title: "Residential Cleaning",
      blurb: "Apartments and homes, weekly, bi-weekly or one-time.",
      icon: "home",
      from: 120,
      big: true,
      includes: [
        "Weekly, bi-weekly or one-time visits",
        "Kitchens, bathrooms, floors and surfaces",
        "Supplies and equipment included",
      ],
    },
    {
      title: "Deep Cleaning",
      blurb: "Eco-steam and non-toxic formulas reach every corner.",
      icon: "sparkles",
      from: 220,
      includes: [
        "Walls, bathroom tile and grout",
        "Kitchen appliances detailed",
        "High-temperature eco-steam, non-toxic",
      ],
    },
    {
      title: "Commercial & Office",
      blurb: "Offices, studios, shops, salons and showrooms, on your hours.",
      icon: "building",
      from: 150,
      big: true,
      includes: [
        "Scheduled around your business hours",
        "Offices, studios, retail, salons, showrooms",
        "Custom scope and monthly invoicing",
      ],
    },
    {
      title: "Move-In / Move-Out",
      blurb: "A full apartment reset before or after you move.",
      icon: "key",
      from: 260,
      includes: [
        "Whole-apartment clean, empty or furnished",
        "Inside cabinets, closets and appliances",
        "Ready for keys, inspection or move-in",
      ],
    },
    {
      title: "Upholstery & Carpet",
      blurb: "Deep extraction lifts stains and odors from sofas and rugs.",
      icon: "sofa",
      from: 90,
      includes: [
        "Deep extraction cleaning",
        "Stain and odor removal",
        "Sofas, chairs, carpets and rugs",
      ],
    },
    {
      title: "Window & Bathroom",
      blurb: "Streak-free glass and fully sanitized bathrooms.",
      icon: "droplets",
      from: 80,
      includes: [
        "Window glass cleaned inside and out where reachable",
        "Full bathroom sanitization",
        "Tile, fixtures and mirrors polished",
      ],
    },
  ],
  addOns: [
    { name: "Inside Fridge", price: 35 },
    { name: "Inside Oven", price: 40 },
    { name: "Interior Windows", price: 60 },
    { name: "Sofa Extraction Clean", price: 90 },
    { name: "Inside Cabinets", price: 45 },
  ],
  tiers: [
    { name: "Standard", price: 120, features: ["Dusting & vacuuming", "Kitchen & bath sanitizing", "Floors mopped", "Trash removed"] },
    { name: "Deep", price: 220, popular: true, features: ["Everything in Standard", "Walls, grout & tile", "Appliances detailed", "Eco-steam treatment"] },
    { name: "Move-Out", price: 260, features: ["Everything in Deep", "Inside cabinets & closets", "Inside oven & fridge", "Photo report included"] },
  ],
  checklist: {
    Kitchen: [
      "Counters and backsplash sanitised",
      "Sink and fixtures polished",
      "Appliance exteriors wiped",
      "Microwave cleaned inside",
      "Floors vacuumed and mopped",
      "Trash and recycling emptied",
    ],
    Bathrooms: [
      "Toilet disinfected inside and out",
      "Shower and tub scrubbed",
      "Mirrors streak-free",
      "Vanity and sink sanitised",
      "Floors mopped",
      "Towels neatly hung",
    ],
    Bedrooms: [
      "Beds made, linens straightened",
      "Surfaces dusted",
      "Floors vacuumed",
      "Mirrors and glass wiped",
      "Under-bed vacuumed where reachable",
      "Trash emptied",
    ],
    "Living Areas": [
      "Furniture dusted and tidied",
      "Upholstery vacuumed",
      "Electronics dusted",
      "Floors vacuumed and mopped",
      "Light switches disinfected",
      "Cobwebs removed",
    ],
  },
  reviews: [
    // DEMO placeholders: replace with real customer reviews before launch.
    { name: "Client name", location: "Brooklyn", rating: 5, service: "Residential Cleaning", text: "Add a real customer review here. The team arrived on time and the apartment looked great." },
    { name: "Client name", location: "Manhattan", rating: 5, service: "Office Cleaning", text: "Add a real customer review here. Quiet, professional and consistent after hours." },
    { name: "Client name", location: "The Bronx", rating: 5, service: "Move-Out Cleaning", text: "Add a real customer review here. Photo report made the handover easy." },
  ],
  faqs: [
    { q: "Are your cleaners insured and background-checked?", a: "Yes. Our team is fully insured and every member is background-checked and verified." },
    { q: "What is the 24-Hour Redo Guarantee?", a: "If you are not satisfied with any part of the clean, tell us within 24 hours and we will re-clean it for free." },
    { q: "Will I see proof of the work?", a: "Yes. Every clean ends with a photo report so you can see the results, even if you were not home." },
    { q: "Which areas do you serve?", a: "Brooklyn, Manhattan, The Bronx and across New York City." },
    { q: "Are your products safe for pets and kids?", a: "Our deep cleans use high-temperature eco-steam and non-toxic formulas, safe for families and pets." },
    { q: "Can you work around my schedule?", a: "Yes. We are open every day with flexible, 24/7 scheduling for homes and businesses." },
    { q: "Do you speak languages other than English?", a: "Yes. Our team speaks English, Russian and Kazakh." },
    { q: "How do I get the first-booking discount?", a: "Book your first clean and take $20 off. First upholstery order is 50% off." },
    { q: "Do you offer gift certificates?", a: "Yes. Gift certificates are valid for 12 months." },
  ],
  vetting: [
    { title: "Application review", text: "Experience and references are checked before an interview is offered." },
    { title: "Identity verification", text: "Government ID and work eligibility are verified." },
    { title: "Background check", text: "Every team member is background-checked before any visit." },
    { title: "Skills assessment", text: "Candidates clean a test space against our scorecard." },
    { title: "Training & shadowing", text: "New cleaners shadow a senior team member before working solo." },
  ],
  gallery: [
    {
      id: "k1",
      category: "Kitchen",
      title: "Greasy range to showroom shine",
      note: "6 hours, 2 cleaners. Degreased hood, oven, and tile grout.",
    },
    {
      id: "b1",
      category: "Bathroom",
      title: "Hard-water shower reset",
      note: "Descaled glass and deep-scrubbed grout lines.",
    },
    {
      id: "l1",
      category: "Living Room",
      title: "Pet-hair recovery",
      note: "Upholstery vacuum, baseboards, and pet-safe floor care.",
    },
    {
      id: "c1",
      category: "Commercial",
      title: "Open-plan office refresh",
      note: "After-hours clean of 40 desks and a kitchenette.",
    },
    {
      id: "k2",
      category: "Kitchen",
      title: "Move-out kitchen",
      note: "Inside cabinets, oven, and fridge for a full deposit return.",
    },
    {
      id: "b2",
      category: "Bathroom",
      title: "Master bath sanitisation",
      note: "Full disinfection with eco-certified products.",
    },
  ],
  // No review count is published in the brief, so none is shown. Add real numbers when the client confirms them.
  rating: { score: "", count: "", source: "" },
  stats: [
    { value: "24/7", label: "Flexible scheduling" },
    { value: "24 hr", label: "Free redo guarantee" },
    { value: "3", label: "Languages spoken" },
    { value: "$20 off", label: "Your first booking" },
  ],
  mapCenter: { lat: 40.6169, lon: -74.0286 },
  serviceRadius: "citywide NYC service area",
  social: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", google: "https://g.page/", whatsapp: "19293771090" },
  license: "Fully insured · Background-checked team · Brooklyn, NY",
  languages: ["English", "Русский", "Қазақша"],
  offers: [
    { badge: "$20 OFF", title: "Your first booking", text: "New to us? Take $20 off your first clean." },
    { badge: "50% OFF", title: "First upholstery order", text: "Half price on your first sofa or carpet deep-extraction." },
    { badge: "12 MONTHS", title: "Gift certificates", text: "Give the gift of a clean home. Valid for a full year." },
  ],
  team: [
    { name: "Nazym Nurbayeva", role: "Founder & CEO", bio: "Leads Brooklyn Cleaning Services Inc. and sets the standard for every clean." },
    { name: "Aruzhan", role: "Customer Service Manager", bio: "Your first call for scheduling, changes and anything you need." },
    { name: "Zainab", role: "Sales Manager", bio: "Builds the right cleaning plan and quote for your home or business." },
    { name: "Dariga", role: "Senior Sales Manager", bio: "Looks after larger homes, offices and recurring accounts." },
  ],
};
