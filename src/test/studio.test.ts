import { describe, expect, it } from "vitest";

import {
  ENQUIRY_CATEGORIES,
  RATE_CARD,
  RATE_COUNT,
  enquiryLink,
  rateItemLink,
  validateEnquiry,
  waLink,
} from "@/lib/studio";

const text = (link: string) => new URL(link).searchParams.get("text");
const find = (name: string) => {
  const item = RATE_CARD.flatMap((c) => c.items).find((i) => i.name === name);
  if (!item) throw new Error(`missing rate item ${name}`);
  return item;
};

describe("WhatsApp booking links", () => {
  it("go to the studio's WhatsApp number", () => {
    expect(waLink("Hi")).toBe("https://wa.me/919014791883?text=Hi");
  });

  it("pre-select the service and its fixed price", () => {
    expect(text(rateItemLink(find("Cinematic AI Reel")))).toBe(
      "Hello Chanu SK AI Studio, I want to book: Cinematic AI Reel - ₹15,000",
    );
  });

  it("show an 'onwards' price in brackets", () => {
    expect(text(rateItemLink(find("AI Music Video")))).toBe(
      "Hello Chanu SK AI Studio, I want to book: AI Music Video (₹15,000 onwards)",
    );
  });

  it("ask for a quotation for the feature film", () => {
    expect(text(rateItemLink(find("AI Feature Film")))).toBe(
      "Hello Chanu SK AI Studio, I would like a custom quotation for an AI Feature Film.",
    );
  });

  it("list all 25 services", () => {
    expect(RATE_COUNT).toBe(25);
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
