// Single source for the studio's business content: contact details, services, rate card,
// packages and terms. Pages read from here so a price or number changes in one place.

export const STUDIO = {
  name: "Chanu SK AI Studio",
  company: "Chanu SK Info Tech Pvt Ltd",
  phoneDisplay: "+91 9014791883",
  whatsappNumber: "919014791883",
  cities: ["Hyderabad", "Bangalore", "Vijayawada", "Guntur"],
  languages: "Telugu, English & Hindi",
} as const;

const GREETING = `Hello ${STUDIO.name}, `;

/** WhatsApp chat link to the studio with the message pre-filled. */
export function waLink(message: string): string {
  return `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general: waLink(`${GREETING}I would like to discuss an AI video project.`),
  enquire: waLink(`${GREETING}I want to enquire about AI video creation.`),
};

export type Service = {
  id: string;
  title: string;
  description: string;
  image: "film" | "business" | "kids" | "events" | "product" | "avatar";
  href: string;
};

export const SERVICES: Service[] = [
  {
    id: "films",
    title: "AI Film Making & Short Films",
    description:
      "End-to-end AI cinema production including concept visualization, character design, movie posters, 5–20 minute short films, teasers, trailers, and feature film prototypes.",
    image: "film",
    href: waLink(`${GREETING}I am interested in AI Film Making / Short Film production.`),
  },
  {
    id: "business",
    title: "Business, Shops & Hospital Ads",
    description:
      "High-impact promotional videos and commercial advertisements for retail stores, clinics, hospitals, educational institutes, and corporate brands.",
    image: "business",
    href: waLink(`${GREETING}I need an AI Advertisement for my Business/Shop/Hospital.`),
  },
  {
    id: "kids",
    title: "Custom Kids' Stories & Rhymes",
    description:
      "Personalized animated bedtime stories, moral tales, rhymes, and educational adventures created specifically around your child's name, photo, and parents' preferences.",
    image: "kids",
    href: waLink(`${GREETING}I want to create a custom AI video for Kids.`),
  },
  {
    id: "events",
    title: "Personal Memories & Events",
    description:
      "Cinematic wedding invitation teasers, birthday tribute films, anniversary reels, festival wishes, and photo-to-video restoration that brings old family portraits to life.",
    image: "events",
    href: waLink(`${GREETING}I want a Personal / Event AI video.`),
  },
  {
    id: "product",
    title: "E-Commerce & Product Reveals",
    description:
      "Transform simple smartphone photos of sarees, jewellery, food, or gadgets into luxury 3D-style commercial product advertisements and storefront VFX reveals.",
    image: "product",
    href: waLink(`${GREETING}I am interested in AI Product Advertisement / E-Commerce video.`),
  },
  {
    id: "avatar",
    title: "AI Spokesperson & Social Reels",
    description:
      "Realistic AI digital avatars, multilingual voiceovers (Telugu, English, Hindi), logo animations, and scroll-stopping Instagram Reels & YouTube Shorts.",
    image: "avatar",
    href: waLink(`${GREETING}I am interested in AI Digital Avatar / Social Media Reels.`),
  },
];

export const SUITE = [
  { title: "AI Films", detail: "Short Films, Teasers, Trailers & Feature Concepts" },
  { title: "Commercial Ads", detail: "Shops, Hospitals, Real Estate & Brands" },
  { title: "Kids & Personal", detail: "Custom Moral Stories, Birthdays & Invites" },
  { title: "Social & VFX", detail: "Viral Reels, AI Avatars & Product Reveals" },
];

export const SHOWCASE = [
  {
    id: "mythic",
    tag: "AI Trailer",
    duration: "02:30",
    title: "Mythological & Action AI Short Film",
    description:
      "Consistent character design, cinematic lighting, VFX sequences, and orchestral sound design.",
    image: "mythic",
  },
  {
    id: "hospital",
    tag: "Commercial Ad",
    duration: "00:30",
    title: "Multi-Specialty Hospital & Retail Promo",
    description:
      "AI presenter with natural Telugu & English voiceover, architectural visuals, and brand graphics.",
    image: "hospital",
  },
  {
    id: "kids",
    tag: "Kids Custom",
    duration: "01:00",
    title: "Personalized Magical Adventure for Kids",
    description:
      "Custom animated story starring the child in a vibrant fantasy world tailored to parents' moral theme.",
    image: "kids",
  },
] as const;

export const PROCESS = [
  {
    title: "Share Your Idea or Photos",
    description:
      "Message us on WhatsApp with your concept, script, product photos, or reference details.",
  },
  {
    title: "AI Production & First Cut",
    description:
      "We craft visuals, animation, voiceovers, and music—sharing a preview draft for your review.",
  },
  {
    title: "Revisions & HD Delivery",
    description:
      "After your included revision rounds, receive your final high-definition video ready to publish.",
  },
];

export type RateItem = { name: string; price: string; message?: string };
export type RateCategory = { id: string; title: string; items: RateItem[] };

export const RATE_CARD: RateCategory[] = [
  {
    id: "video-production",
    title: "AI Video Production",
    items: [
      { name: "AI Reel (15–30 seconds)", price: "₹5,000" },
      { name: "AI Reel (30–60 seconds)", price: "₹10,000" },
      { name: "Cinematic AI Reel", price: "₹15,000" },
      { name: "AI Promotional Video (1 minute)", price: "₹20,000" },
      { name: "AI Commercial Advertisement (30 seconds)", price: "₹25,000" },
      { name: "Premium AI Advertisement (60 seconds)", price: "₹50,000" },
      { name: "AI Brand Film (2–3 minutes)", price: "₹75,000" },
      { name: "Corporate AI Film (5 minutes)", price: "₹1,00,000" },
    ],
  },
  {
    id: "movie-entertainment",
    title: "AI Movie & Entertainment Production",
    items: [
      { name: "AI Movie Poster", price: "₹5,000" },
      { name: "AI Character Design", price: "₹5,000" },
      { name: "AI Character Animation", price: "₹10,000 onwards" },
      { name: "AI Movie Teaser (30–60 seconds)", price: "₹25,000" },
      { name: "AI Movie Trailer (2–3 minutes)", price: "₹75,000" },
      { name: "AI Short Film (5 minutes)", price: "₹1,00,000" },
      { name: "AI Short Film (10 minutes)", price: "₹2,00,000" },
      { name: "AI Short Film (20 minutes)", price: "₹3,50,000" },
      {
        name: "AI Feature Film",
        price: "Custom quotation",
        message: "I would like a custom quotation for an AI Feature Film.",
      },
    ],
  },
  {
    id: "creative-services",
    title: "AI Creative Services",
    items: [
      { name: "AI Image Generation (10 images)", price: "₹3,000" },
      { name: "AI Celebrity-style Creative (subject to rights/consent)", price: "₹5,000" },
      { name: "AI Digital Avatar", price: "₹10,000" },
      { name: "AI Voice-over Production", price: "₹5,000 onwards" },
      { name: "AI Music Video", price: "₹15,000 onwards" },
      { name: "AI Logo Animation", price: "₹8,000" },
      { name: "AI Product Advertisement", price: "₹15,000" },
      { name: "AI Social Media Campaign", price: "₹25,000 onwards" },
    ],
  },
];

export const RATE_COUNT = RATE_CARD.reduce((n, c) => n + c.items.length, 0);

/** Booking link for one rate card line, with the service and price pre-selected. */
export function rateItemLink(item: RateItem): string {
  if (item.message) return waLink(`${GREETING}${item.message}`);
  const price = item.price.includes("onwards") ? ` (${item.price})` : ` - ${item.price}`;
  return waLink(`${GREETING}I want to book: ${item.name}${price}`);
}

export const PACKAGES = [
  {
    name: "Starter",
    price: "₹25,000",
    featured: false,
    features: ["5 AI Reels", "Basic AI creatives", "Editing and captions"],
    href: waLink(`${GREETING}I want to book the STARTER Monthly Package (₹25,000/month).`),
  },
  {
    name: "Professional",
    price: "Contact for Quote",
    featured: true,
    features: ["10 AI Reels", "2 promotional videos", "Premium editing", "Creative direction"],
    href: waLink(`${GREETING}I would like a quote for the PROFESSIONAL Monthly Package.`),
  },
  {
    name: "Enterprise",
    price: "Contact for Quote",
    featured: false,
    features: [
      "15–20 AI videos",
      "Premium cinematic visuals",
      "Brand promotions",
      "Dedicated production support",
    ],
    href: waLink(`${GREETING}I would like a quote for the ENTERPRISE Monthly Package.`),
  },
];

export const TERMS = [
  {
    label: "Payment",
    text: "50% advance, 30% after first-cut approval and 20% before final delivery.",
  },
  {
    label: "Revisions",
    text: "Two reasonable revision rounds included unless otherwise agreed. Extra revisions or scope changes may be charged.",
  },
  {
    label: "Third-party costs",
    text: "Voice artists, premium AI subscriptions, licensed music, stock assets and rendering may be extra.",
  },
  {
    label: "Usage rights",
    text: "Broadcast, OTT, theatrical, advertising and other commercial rights must be agreed in writing in the project quotation.",
  },
  { label: "Taxes", text: "GST extra, as applicable." },
  {
    label: "Final pricing",
    text: "These are indicative starting rates. Final quotation depends on duration, complexity, scenes, character consistency and delivery specifications.",
  },
];

export const ENQUIRY_CATEGORIES = [
  "AI Reel / Social Media Video (₹5,000 – ₹15,000)",
  "Business / Shop / Hospital Advertisement (₹20,000 – ₹50,000)",
  "AI Film / Short Film / Movie Trailer",
  "Custom Kids Story / Personal Event Video",
  "AI Creative (Avatar / Logo / Product Ad / Voiceover)",
  "Monthly Production Package",
] as const;

export type Enquiry = { name: string; phone: string; category: string; details: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** Name, phone and service are required; details are optional. */
export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = e.name.trim();
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 80) errors.name = "Please keep your name under 80 characters.";

  const digits = e.phone.replace(/\D/g, "");
  if (!e.phone.trim()) errors.phone = "Please enter your phone or WhatsApp number.";
  else if (digits.length < 10 || digits.length > 13 || /[^\d+\s()-]/.test(e.phone))
    errors.phone = "Please enter a valid phone number.";

  if (!(ENQUIRY_CATEGORIES as readonly string[]).includes(e.category))
    errors.category = "Please choose a service.";

  if (e.details.length > 1000) errors.details = "Please keep the details under 1000 characters.";
  return errors;
}

/** WhatsApp link carrying a validated project requirement from the enquiry form. */
export function enquiryLink(e: Enquiry): string {
  const lines = [
    `${GREETING}I would like to send a project requirement.`,
    "",
    `Name: ${e.name.trim()}`,
    `Phone: ${e.phone.trim()}`,
    `Service: ${e.category}`,
  ];
  const details = e.details.trim();
  if (details) lines.push(`Details: ${details}`);
  return waLink(lines.join("\n"));
}
