import { useState, type FormEvent } from "react";

import {
  ENQUIRY_CATEGORIES,
  enquiryLink,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/studio";

import { WhatsAppIcon } from "./Brand";
import { ctaSizes, ctaStyles } from "./Cta";

const field =
  "mt-2 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40";
const label = "block text-sm font-medium";

const empty: Enquiry = { name: "", phone: "", category: "", details: "" };

export function EnquiryForm() {
  const [values, setValues] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof Enquiry) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setSent(false);
  };

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    window.open(enquiryLink(values), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const error = (key: keyof Enquiry) =>
    errors[key] ? (
      <p id={`${key}-error`} role="alert" className="mt-2 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10"
    >
      <h2 className="font-display text-3xl sm:text-4xl">Send Project Requirement</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Your Name *
          </label>
          <input
            id="name"
            autoComplete="name"
            maxLength={80}
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={field}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={field}
          />
          {error("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="category" className={label}>
            Select Service Category *
          </label>
          <select
            id="category"
            value={values.category}
            onChange={(e) => set("category")(e.target.value)}
            aria-invalid={Boolean(errors.category)}
            className={field}
          >
            <option value="">-- Choose a Service --</option>
            {ENQUIRY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {error("category")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="details" className={label}>
            Project Details (Duration, Language, Idea)
          </label>
          <textarea
            id="details"
            rows={5}
            maxLength={1000}
            value={values.details}
            onChange={(e) => set("details")(e.target.value)}
            className={field}
          />
          {error("details")}
        </div>
      </div>
      <button type="submit" className={`${ctaStyles.whatsapp} ${ctaSizes.lg} mt-8 w-full`}>
        <WhatsAppIcon />
        Send Directly via WhatsApp
      </button>
      {sent ? (
        <p role="status" className="mt-4 text-center text-sm text-muted-foreground">
          WhatsApp opened with your details — press send there to reach us.
        </p>
      ) : null}
    </form>
  );
}
