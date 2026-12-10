import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { STUDIO, WA } from "@/lib/studio";

import { BrandMark } from "./Brand";
import { WhatsAppLink } from "./Cta";

const linkClass =
  "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link to="/" hash="services" onClick={onNavigate} className={linkClass}>
        Services
      </Link>
      <Link to="/" hash="showcase" onClick={onNavigate} className={linkClass}>
        Our Films
      </Link>
      <Link to="/" hash="process" onClick={onNavigate} className={linkClass}>
        How It Works
      </Link>
      <Link to="/" hash="packages" onClick={onNavigate} className={linkClass}>
        Packages
      </Link>
      <a
        href={STUDIO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={linkClass}
      >
        Instagram
      </a>
      <Link
        to="/contact"
        onClick={onNavigate}
        className={linkClass}
        activeProps={{ className: "text-primary" }}
      >
        Contact
      </Link>
    </>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <BrandMark className="shrink-0" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-xl">{STUDIO.name}</span>
            <span className="block truncate font-mono text-[0.6rem] tracking-[0.2em] text-primary uppercase">
              {STUDIO.company}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          <NavLinks />
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppLink href={WA.general} className="hidden sm:inline-flex">
            Book Now
          </WhatsAppLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="flex flex-col gap-5 border-t border-border bg-background px-5 py-6 lg:hidden"
          aria-label="Mobile"
        >
          <NavLinks onNavigate={() => setOpen(false)} />
          <WhatsAppLink href={WA.general} className="sm:hidden">
            Book Now
          </WhatsAppLink>
        </nav>
      ) : null}
    </header>
  );
}
