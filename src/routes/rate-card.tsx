import { createFileRoute } from "@tanstack/react-router";

import { WhatsAppIcon } from "@/components/site/Brand";
import { SectionHeading, WhatsAppLink } from "@/components/site/Cta";
import { Packages } from "@/components/site/Packages";
import { RATE_CARD, RATE_COUNT, TERMS, rateItemLink } from "@/lib/studio";

const TITLE = "Rate Card 2026 — Chanu SK AI Studio";
const DESCRIPTION =
  "Transparent prices for AI reels, commercials, movie trailers, short films, avatars and creative services, plus monthly production packages. Book any service on WhatsApp.";

export const Route = createFileRoute("/rate-card")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RateCardPage,
});

const two = (n: number) => String(n).padStart(2, "0");

function RateCardPage() {
  return (
    <>
      <section className="ambient border-b border-border pt-20 pb-14 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow">Transparent Pricing</p>
          <h1 className="mt-5 font-display text-6xl leading-[0.98] sm:text-7xl lg:text-8xl">
            Professional <em className="text-gold">Rate Card 2026</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Click any service below to book directly on WhatsApp with the service pre-selected.
          </p>
          <nav aria-label="Rate card sections" className="mt-10 flex flex-wrap gap-3">
            <span className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-primary-foreground">
              All Services ({RATE_COUNT})
            </span>
            {RATE_CARD.map((c, i) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {two(i + 1)}. {c.title}
              </a>
            ))}
            <a
              href="#packages"
              className="rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              04. Monthly Packages
            </a>
            <a
              href="#terms"
              className="rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              05. Terms
            </a>
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-5 py-20 lg:px-8">
        {RATE_CARD.map((category, i) => (
          <section
            key={category.id}
            id={category.id}
            className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14"
          >
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-gold font-display text-7xl leading-none italic">{two(i + 1)}</p>
              <h2 className="mt-4 font-display text-4xl leading-tight">{category.title}</h2>
              <p className="mt-3 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                {category.items.length} services
              </p>
            </div>
            <ul className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 border-border p-5 not-last:border-b transition-colors hover:bg-accent/40 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:px-7"
                >
                  <h3 className="min-w-0 font-medium">{item.name}</h3>
                  <p className="font-display text-2xl whitespace-nowrap text-primary-glow">
                    {item.price}
                  </p>
                  <WhatsAppLink
                    href={rateItemLink(item)}
                    variant="outline"
                    className="col-span-2 sm:col-span-1"
                  >
                    <WhatsAppIcon className="size-4 text-whatsapp" />
                    Book on WhatsApp
                    <span className="sr-only">: {item.name}</span>
                  </WhatsAppLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="border-t border-border bg-surface">
        <Packages />
      </div>

      <section id="terms" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="05 • The Fine Print"
            align="left"
            title={
              <>
                Commercial Terms & <em className="text-gold">Conditions</em>
              </>
            }
          />
          <dl className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {TERMS.map((term) => (
              <div key={term.label} className="bg-card p-7">
                <dt className="eyebrow">{term.label}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-foreground/85">{term.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
