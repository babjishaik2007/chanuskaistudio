import { describe, expect, it } from "vitest";

import {
  ENQUIRY_CATEGORIES,
  PACKAGES,
  REELS,
  SERVICES,
  STUDIO,
  WA,
  enquiryLink,
  reelEmbedUrl,
  validateEnquiry,
  waLink,
} from "@/lib/studio";

const text = (link: string) => new URL(link).searchParams.get("text");

describe("WhatsApp booking links", () => {
  it("go to the studio's WhatsApp number", () => {
    expect(waLink("Hi")).toBe("https://wa.me/919014791883?text=Hi");
  });

  it("greet the studio by its name, Ai Film Making World", () => {
    expect(text(WA.general)).toBe(
      "Hello Ai Film Making World, I would like to discuss an AI video project.",
    );
  });
});

describe("site content", () => {
  it("shows no prices anywhere in the business content", () => {
    const all = JSON.stringify({ SERVICES, PACKAGES, ENQUIRY_CATEGORIES, STUDIO }) +
      PACKAGES.map((p) => text(p.href)).join(" ");
    expect(all).not.toMatch(/₹|Rs\.?\s?\d/);
  });

  it("embeds the 12 Instagram reels the owner chose", () => {
    expect(REELS).toHaveLength(12);
    expect(new Set(REELS).size).toBe(12);
    expect(reelEmbedUrl(REELS[0])).toBe("https://www.instagram.com/reel/DgvNMStuUkh/embed/");
  });

  it("credits the designer", () => {
    expect(STUDIO.designer).toEqual({ name: "Babji Shaik", phone: "9848533345" });
  });
});

describe("project requirement form", () => {
  const valid = {
    name: "Ravi Kumar",
    phone: "+91 98765 43210",
    category: ENQUIRY_CATEGORIES[0],
    details: "30 second Telugu reel",
  };

  it("accepts a complete enquiry and carries every field to WhatsApp", () => {
    expect(validateEnquiry(valid)).toEqual({});
    const message = text(enquiryLink(valid));
    expect(message).toContain("Name: Ravi Kumar");
    expect(message).toContain("Phone: +91 98765 43210");
    expect(message).toContain(`Service: ${ENQUIRY_CATEGORIES[0]}`);
    expect(message).toContain("Details: 30 second Telugu reel");
  });

  it("requires name, phone and service but not details", () => {
    const errors = validateEnquiry({ name: " ", phone: "", category: "", details: "" });
    expect(Object.keys(errors).sort()).toEqual(["category", "name", "phone"]);
  });

  it("rejects a phone number that is too short", () => {
    expect(validateEnquiry({ ...valid, phone: "12345" }).phone).toBeDefined();
  });
});
