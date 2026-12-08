import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

export const ctaStyles = {
  gold: cn(base, "bg-gold text-primary-foreground shadow-glow hover:-translate-y-0.5 hover:brightness-110"),
  whatsapp: cn(
    base,
    "bg-whatsapp text-whatsapp-foreground hover:-translate-y-0.5 hover:brightness-110",
  ),
  outline: cn(
    base,
    "border border-foreground/25 bg-foreground/5 text-foreground backdrop-blur-sm hover:border-primary hover:text-primary",
  ),
};

export const ctaSizes = { md: "h-11 px-5 text-sm", lg: "h-13 px-7 text-base" };

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof ctaStyles;
  size?: keyof typeof ctaSizes;
  className?: string;
};

/** Link that opens the studio's WhatsApp chat in a new tab. */
export function WhatsAppLink({ href, children, variant = "gold", size = "md", className }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(ctaStyles[variant], ctaSizes[size], className)}
    >
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</p>
      ) : null}
    </div>
  );
}
