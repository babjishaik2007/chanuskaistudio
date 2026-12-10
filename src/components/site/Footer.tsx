import { Link } from "@tanstack/react-router";

import { STUDIO, WA } from "@/lib/studio";

import { BrandMark, WhatsAppIcon } from "./Brand";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-primary";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark />
            <div className="leading-tight">
              <p className="font-display text-xl">{STUDIO.name}</p>
              <p className="font-mono text-[0.6rem] tracking-[0.2em] text-primary uppercase">
                {STUDIO.company}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            AI Creative & Digital Production Studio. Fast delivery, 4K upscaling, in{" "}
            {STUDIO.languages}.
          </p>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/" hash="services" className={linkClass}>
                Services
              </Link>
            </li>
            <li>
              <Link to="/" hash="showcase" className={linkClass}>
                Our Films
              </Link>
            </li>
            <li>
              <Link to="/" hash="process" className={linkClass}>
                How It Works
              </Link>
            </li>
            <li>
              <Link to="/" hash="packages" className={linkClass}>
                Monthly Packages
              </Link>
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Get in touch</p>
          <a
            href={WA.general}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-lg font-semibold hover:text-primary"
          >
            <WhatsAppIcon className="text-whatsapp" />
            {STUDIO.phoneDisplay}
          </a>
          <p className="mt-3 text-sm text-muted-foreground">
            {STUDIO.cities.join(" · ")} · Pan-India
          </p>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={STUDIO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Instagram {STUDIO.instagramHandle}
              </a>
            </li>
            <li>
              <a href={STUDIO.websiteUrl} className={linkClass}>
                {STUDIO.website}
              </a>
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                Send a project requirement →
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 py-6 pr-20 pl-5 text-xs text-muted-foreground sm:pr-48 lg:pl-8">
          <p>
            © 2026 {STUDIO.name} ({STUDIO.company}). All rights reserved.
          </p>
          <p>
            Designed by <span className="text-foreground">{STUDIO.designer.name}</span>{" "}
            <a href={`tel:+91${STUDIO.designer.phone}`} className="hover:text-primary">
              {STUDIO.designer.phone}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={WA.enquire}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-50 inline-flex h-13 items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-whatsapp-foreground shadow-card transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden sm:inline">WhatsApp Us</span>
      <span className="sr-only sm:hidden">WhatsApp Us</span>
    </a>
  );
}
