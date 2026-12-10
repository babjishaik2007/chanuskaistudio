// Single source for the studio's business content: contact details, services, reels and
// packages. Pages read from here so a detail or number changes in one place.

export const STUDIO = {
  name: "Ai Film Making World",
  company: "Chanu SK Info Tech Pvt Ltd",
  phoneDisplay: "+91 9014791883",
  whatsappNumber: "919014791883",
  cities: ["Hyderabad", "Bangalore", "Vijayawada", "Guntur"],
  languages: "Telugu, English & Hindi",
  website: "www.aifilmmakingworld.com",
  websiteUrl: "https://www.aifilmmakingworld.com",
  instagramHandle: "@chanusk_ai_film_maker",
  instagramUrl: "https://www.instagram.com/chanusk_ai_film_maker/reels/",
  designer: { name: "Babji Shaik", phone: "9848533345" },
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

/** Instagram reel codes shown in the showcase, newest first. */
export const REELS = [
  "DgvNMStuUkh",
  "DgufHNOutwb",
  "DgqT2gfTOVg",
  "Dgos0dqpTSQ",
  "Dgik1HLzNwH",
  "DgVtZEwTpVY",
  "DgSWyKZyPcg",
  "DgNHpSposTw",
  "DgDn7vETd5O",
  "DgDg9jpS0tV",
  "Df_lgsixvdT",
  "Df-ZizevVsH",
] as const;

/** Page of one reel on the studio's Instagram profile. */
export function reelUrl(code: string): string {
  return `https://www.instagram.com/chanusk_ai_film_maker/reel/${code}/`;
}

/** Address of Instagram's embeddable player for one reel. */
export function reelEmbedUrl(code: string): string {
  return `https://www.instagram.com/reel/${code}/embed/`;
}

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

export const PACKAGES = [
  {
    name: "Starter",
    featured: false,
    features: ["5 AI Reels", "Basic AI creatives", "Editing and captions"],
    href: waLink(`${GREETING}I would like a quote for the STARTER Monthly Package.`),
  },
  {
    name: "Professional",
    featured: true,
    features: ["10 AI Reels", "2 promotional videos", "Premium editing", "Creative direction"],
    href: waLink(`${GREETING}I would like a quote for the PROFESSIONAL Monthly Package.`),
  },
  {
    name: "Enterprise",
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

export const ENQUIRY_CATEGORIES = [
  "AI Reel / Social Media Video",
  "Business / Shop / Hospital Advertisement",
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
