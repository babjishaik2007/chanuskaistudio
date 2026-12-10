import { createFileRoute } from "@tanstack/react-router";

import { WhatsAppIcon } from "@/components/site/Brand";
import { WhatsAppLink } from "@/components/site/Cta";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { STUDIO, WA } from "@/lib/studio";

const TITLE = "Start Your Project — Ai Film Making World";
const DESCRIPTION =
  "Send your AI video requirement to Ai Film Making World on WhatsApp (+91 9014791883) or fill out the quick project brief. Hyderabad, Bangalore, Vijayawada, Guntur.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="ambient py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:px-8">
        <div>
          <p className="eyebrow">Start Your Project</p>
          <h1 className="mt-5 font-display text-6xl leading-[0.98] text-balance sm:text-7xl">
            Let's Bring Your Vision <em className="text-gold">to Life</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Send us your requirement directly on WhatsApp or fill out the quick project brief. We
            respond rapidly with concepts, timelines, and custom quotes.
          </p>

          <dl className="mt-12 divide-y divide-border border-y border-border">
            <div className="py-5">
              <dt className="eyebrow">Studio Name</dt>
              <dd className="mt-2 text-lg">
                {STUDIO.name} <span className="text-muted-foreground">({STUDIO.company})</span>
              </dd>
            </div>
            <div className="py-5">
              <dt className="eyebrow">WhatsApp / Call</dt>
              <dd className="mt-2">
                <a
                  href={WA.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-4xl hover:text-primary"
                >
                  {STUDIO.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="eyebrow">Instagram</dt>
              <dd className="mt-2 text-lg">
                <a
                  href={STUDIO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  {STUDIO.instagramHandle}
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="eyebrow">Website</dt>
              <dd className="mt-2 text-lg">{STUDIO.website}</dd>
            </div>
            <div className="py-5">
              <dt className="eyebrow">Service Locations</dt>
              <dd className="mt-2 text-lg">{STUDIO.cities.join(" | ")}</dd>
            </div>
          </dl>

          <WhatsAppLink href={WA.general} variant="whatsapp" size="lg" className="mt-10">
            <WhatsAppIcon />
            Chat on WhatsApp
          </WhatsAppLink>
        </div>

        <EnquiryForm />
      </div>
    </section>
  );
}
