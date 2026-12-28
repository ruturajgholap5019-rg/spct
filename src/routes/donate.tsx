import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Contact Shankarrao Patil Charitable Trust in Indapur to confirm verified donation methods and support its community work.",
      },
    ],
  }),
  component: DonatePage,
});

const supportAreas = [
  "Education and student support",
  "Skills and livelihood development",
  "Healthcare and medical outreach",
  "Rural and community initiatives",
];

function DonatePage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Donate to SPCT"
        title="Support work that strengthens the community."
        description="Your contribution can support SPCT's work in education, skills, healthcare and rural development in and around Indapur."
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Support areas
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
              Help strengthen opportunities in Indapur.
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              SPCT's documented work spans these four areas. If you have a preferred area of
              support, discuss it with the Trust before making a contribution.
            </p>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {supportAreas.map((area) => (
                <li key={area} className="py-3 text-sm font-medium text-brand-navy">
                  {area}
                </li>
              ))}
            </ul>
            <Link
              to="/programs"
              className="mt-5 inline-flex items-center text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson"
            >
              Explore SPCT's work
            </Link>
          </div>

          <aside className="rounded-[1.5rem] border border-border bg-mist p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Make a contribution
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy">
              Contact the Trust for donation details.
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Please confirm the current payment instructions, beneficiary name and receipt
              requirements directly with SPCT before transferring funds.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={trustInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-brand-crimson/90"
              >
                Enquire on WhatsApp
              </a>
              <a
                href={`tel:${trustInfo.phone}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy/20 bg-background px-5 py-2.5 text-sm font-bold text-brand-navy"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                {trustInfo.phoneDisplay}
              </a>
              <a
                href={`mailto:${trustInfo.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy/20 bg-background px-5 py-2.5 text-sm font-bold text-brand-navy"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                Email the Trust
              </a>
            </div>
          </aside>
        </div>
      </section>
    </PageLayout>
  );
}
