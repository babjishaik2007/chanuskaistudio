import { Check } from "lucide-react";

import { PACKAGES } from "@/lib/studio";
import { cn } from "@/lib/utils";

import { SectionHeading, WhatsAppLink } from "./Cta";

export function Packages() {
  return (
    <section id="packages" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Retainer Plans"
          title={
            <>
              Monthly Production <em className="text-gold">Packages</em>
            </>
          }
        >
          Consistent AI video and creative output for growing brands, clinics, institutes, and
          creators.
        </SectionHeading>

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {PACKAGES.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-3xl border bg-card p-8 shadow-card",
                plan.featured ? "border-primary/60 lg:-my-4 lg:py-12" : "border-border",
              )}
            >
              {plan.featured ? (
                <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 font-mono text-[0.65rem] font-medium tracking-[0.18em] text-primary-foreground uppercase">
                  Most Popular
                </span>
              ) : null}
              <h3 className="eyebrow">{plan.name}</h3>
              <p className="mt-5 font-display text-4xl sm:text-5xl">{plan.price}</p>
              <p className="mt-1 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                per month
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <WhatsAppLink
                href={plan.href}
                variant={plan.featured ? "gold" : "outline"}
                className="mt-10 w-full"
              >
                Book on WhatsApp
              </WhatsAppLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
