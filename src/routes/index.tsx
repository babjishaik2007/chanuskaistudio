import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import heroImage from "@/assets/hero-cinema.webp";
import showHospital from "@/assets/show-hospital.webp";
import showKids from "@/assets/show-kids.webp";
import showMythic from "@/assets/show-mythic.webp";
import svcAvatar from "@/assets/svc-avatar.webp";
import svcBusiness from "@/assets/svc-business.webp";
import svcEvents from "@/assets/svc-events.webp";
import svcFilm from "@/assets/svc-film.webp";
import svcKids from "@/assets/svc-kids.webp";
import svcProduct from "@/assets/svc-product.webp";
import { WhatsAppIcon } from "@/components/site/Brand";
import { SectionHeading, WhatsAppLink, ctaSizes, ctaStyles } from "@/components/site/Cta";
import { Packages } from "@/components/site/Packages";
import { PROCESS, RATE_COUNT, SERVICES, SHOWCASE, STUDIO, SUITE, WA, waLink } from "@/lib/studio";
import { cn } from "@/lib/utils";

const TITLE = "Chanu SK AI Studio — Turning Imagination into Cinematic Reality";
const DESCRIPTION =
  "AI short films, trailers, shop and hospital commercials, custom kids' stories, reels and AI avatars. Book on WhatsApp — serving Hyderabad, Bangalore, Vijayawada, Guntur and Pan-India.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const serviceImages = {
  film: svcFilm,
  business: svcBusiness,
  kids: svcKids,
  events: svcEvents,
  product: svcProduct,
  avatar: svcAvatar,
};

const showcaseImages = { mythic: showMythic, hospital: showHospital, kids: showKids };

const two = (n: number) => String(n).padStart(2, "0");

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={heroImage}
        alt=""
        fetchPriority="high"
        width={1792}
        height={1008}
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/60 lg:to-background/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-background to-transparent" />

      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:pt-28 lg:px-8 lg:pt-36">
        <div className="max-w-3xl animate-rise">
          <p className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            AI Creative & Digital Production Studio
          </p>
          <h1 className="mt-6 font-display text-[3.4rem] leading-[0.95] text-balance sm:text-7xl lg:text-[6.5rem]">
            Turning Imagination into <em className="text-gold pr-2">Cinematic Reality</em>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-foreground/80">
            From viral Instagram Reels, bespoke kids' animated stories, and high-converting shop &
            hospital commercials to full-scale AI Short Films and Movie Trailers—crafted with
            next-generation AI filmmaking.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink href={WA.general} size="lg">
              <WhatsAppIcon />
              Chat on WhatsApp (9014791883)
            </WhatsAppLink>
            <Link to="/rate-card" className={cn(ctaStyles.outline, ctaSizes.lg)}>
              Explore 2026 Rate Card
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Serving Clients Across:{" "}
            {STUDIO.cities.map((c) => (
              <span key={c}>
                <strong className="font-semibold text-foreground">{c}</strong>
                <span className="mx-2 text-primary">•</span>
              </span>
            ))}
            Pan-India
          </p>
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-border bg-card/60 backdrop-blur-xl lg:mt-24">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-6 py-3">
            <p className="eyebrow">Studio Production Suite</p>
            <p className="font-mono text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase">
              Fast Delivery • 4K Upscaling • {STUDIO.languages}
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
            {SUITE.map((s, i) => (
              <li
                key={s.title}
                className="border-border p-6 not-last:border-b sm:odd:border-r lg:border-b-0 lg:not-last:border-r"
              >
                <p className="font-mono text-xs text-muted-foreground">{two(i + 1)}</p>
                <h2 className="mt-2 font-display text-2xl text-primary-glow">{s.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="ambient relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="What We Create"
          title={
            <>
              Complete AI Video & Film <em className="text-gold">Production Services</em>
            </>
          }
        >
          Tailored AI video solutions for individuals, parents, local businesses, hospitals, brands,
          and filmmakers.
        </SectionHeading>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article
              key={s.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-colors hover:border-primary/50"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <img
                  src={serviceImages[s.image]}
                  alt=""
                  loading="lazy"
                  width={960}
                  height={720}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-background/70 px-3 py-1 font-mono text-xs text-primary backdrop-blur-sm">
                  {two(i + 1)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 pt-3">
                <h3 className="font-display text-3xl leading-tight">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-glow"
                >
                  Book on WhatsApp
                  <ArrowUpRight className="size-4" />
                  <span className="sr-only">: {s.title}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="border-y border-border bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio Preview"
          align="left"
          title={
            <>
              Featured Production <em className="text-gold">Categories</em>
            </>
          }
        >
          Concept stills for the kinds of productions we create — ask us on WhatsApp for samples
          in your category.
        </SectionHeading>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {SHOWCASE.map((item, i) => (
            <article
              key={item.id}
              className={cn(
                "group relative isolate flex min-h-96 flex-col justify-end overflow-hidden rounded-3xl border border-border p-7 shadow-card",
                i === 0 && "lg:col-span-3 lg:min-h-[32rem] lg:p-12",
                i > 0 && "lg:col-span-1",
                i === 1 && "lg:col-span-2",
              )}
            >
              <img
                src={showcaseImages[item.image]}
                alt=""
                loading="lazy"
                width={1280}
                height={720}
                className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/55 to-transparent" />
              <p className="font-mono text-xs tracking-[0.18em] text-primary uppercase">
                {item.duration} • {item.tag}
              </p>
              <h3 className="mt-3 max-w-2xl font-display text-3xl leading-tight sm:text-4xl">
                {item.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/80">
                {item.description}
              </p>
              <a
                href={waLink(
                  `Hello ${STUDIO.name}, I would like to see samples and discuss: ${item.title}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-glow"
              >
                Ask for samples
                <ArrowUpRight className="size-4" />
                <span className="sr-only">: {item.title}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Simple Workflow"
          title={
            <>
              How Your Video <em className="text-gold">Is Created</em>
            </>
          }
        />
        <ol className="mt-16 grid gap-10 lg:grid-cols-3 lg:gap-0">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="relative lg:px-10 lg:not-first:border-l lg:border-border">
              <p className="text-gold font-display text-8xl leading-none italic">{two(i + 1)}</p>
              <h3 className="mt-6 font-display text-3xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function RateCardTeaser() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-8">
        <div>
          <p className="eyebrow">Transparent Pricing</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Professional Rate Card 2026 — {RATE_COUNT} services, starting at ₹3,000
          </h2>
        </div>
        <Link to="/rate-card" className={cn(ctaStyles.gold, ctaSizes.lg)}>
          View Full Rate Card
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="ambient py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
        <p className="eyebrow">Start Your Project</p>
        <h2 className="mt-4 font-display text-5xl leading-[1.02] text-balance sm:text-7xl">
          Let's Bring Your Vision <em className="text-gold">to Life</em>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Send us your requirement directly on WhatsApp or fill out the quick project brief. We
          respond rapidly with concepts, timelines, and custom quotes.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppLink href={WA.general} variant="whatsapp" size="lg">
            <WhatsAppIcon />
            WhatsApp {STUDIO.phoneDisplay}
          </WhatsAppLink>
          <Link to="/contact" className={cn(ctaStyles.outline, ctaSizes.lg)}>
            Fill the Project Brief
          </Link>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Services />
      <Showcase />
      <Process />
      <RateCardTeaser />
      <Packages />
      <Closing />
    </>
  );
}
