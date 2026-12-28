import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Mail,
  MessageCircle,
  Phone,
  Sprout,
} from "lucide-react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Support the community work of Shankarrao Patil Charitable Trust in Indapur. Contact SPCT to discuss a contribution and confirm current donation details.",
      },
    ],
  }),
  component: DonatePage,
});

const supportAreas = [
  {
    number: "01",
    title: "Education & student support",
    description:
      "Help strengthen access to learning and educational support for children and young people.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Skills & livelihoods",
    description:
      "Support opportunities for practical learning, vocational skills and livelihood development.",
    icon: BriefcaseBusiness,
  },
  {
    number: "03",
    title: "Healthcare & medical support",
    description:
      "Contribute towards community health awareness and medical-support initiatives.",
    icon: HeartPulse,
  },
  {
    number: "04",
    title: "Rural & community development",
    description:
      "Help support initiatives shaped around the needs of families and rural communities.",
    icon: Sprout,
  },
];

const contributionSteps = [
  {
    number: "01",
    title: "Speak with the Trust",
    description:
      "Share your interest and, if you have one, the area of work you would like to support.",
  },
  {
    number: "02",
    title: "Confirm the details",
    description:
      "Ask SPCT for the current beneficiary name, payment instructions and any relevant documentation.",
  },
  {
    number: "03",
    title: "Keep your acknowledgement",
    description:
      "Confirm how the contribution will be acknowledged and whether a receipt or other record will be provided.",
  },
];

function DonatePage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Support SPCT"
        title="Be part of work that strengthens the community."
        description="A contribution can help sustain opportunities in education, skills, healthcare and rural development. Speak with the Trust to understand current needs and the right way to contribute."
      >
        <a
          href={trustInfo.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          Discuss a contribution
        </a>
        <Link
          to="/programs"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-background px-6 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:bg-secondary"
        >
          Explore our work <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="border-b border-border bg-background" aria-labelledby="support-areas-title">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Where support can make a difference
            </p>
            <h2
              id="support-areas-title"
              className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl"
            >
              Four connected areas of community work.
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              These are the broad areas reflected in SPCT's work. Discuss a preferred purpose
              with the Trust before making a contribution.
            </p>
          </div>

          <div className="mt-7 grid gap-x-8 gap-y-0 sm:grid-cols-2">
            {supportAreas.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.number}
                  className="flex gap-4 border-t border-border py-5"
                >
                  <span className="pt-1 text-xs font-bold tabular-nums text-brand-crimson">
                    {area.number}
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mist text-brand-navy">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-brand-navy">{area.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      {area.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-mist" aria-labelledby="how-to-contribute-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1fr_0.85fr] lg:gap-14 lg:px-8 lg:py-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              A clear process
            </p>
            <h2
              id="how-to-contribute-title"
              className="mt-2 max-w-xl font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl"
            >
              How to make a contribution.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
              Get the current information directly from SPCT before sending money. This helps
              ensure that the contribution reaches the intended Trust account and is recorded
              correctly.
            </p>

            <ol className="mt-7 divide-y divide-brand-navy/10 border-y border-brand-navy/10">
              {contributionSteps.map((step) => (
                <li key={step.number} className="flex gap-4 py-4">
                  <span className="pt-0.5 text-xs font-bold tabular-nums text-brand-crimson">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-brand-navy">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="self-start rounded-[1.5rem] border border-brand-navy/10 bg-background p-6 shadow-sm sm:p-7">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-brand-crimson">
              <HeartHandshake aria-hidden="true" className="h-6 w-6" />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Speak with SPCT
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy">
              Get the right details before you give.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              The Trust can confirm current donation instructions, the purpose of support and
              the acknowledgement process.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={trustInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
              <a
                href={`tel:${trustInfo.phone}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:bg-mist"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
                {trustInfo.phoneDisplay}
              </a>
              <a
                href={`mailto:${trustInfo.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:bg-mist"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
                Email the Trust
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-background" aria-labelledby="donation-checklist-title">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-9 sm:px-6 sm:py-11 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Before making a transfer
            </p>
            <h2
              id="donation-checklist-title"
              className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy"
            >
              A few details worth confirming.
            </h2>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "The Trust's current official beneficiary name",
                "Current bank or digital payment instructions shared by SPCT",
                "Whether your contribution is general or for a specific purpose",
                "Receipt and applicable tax-documentation details",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground">
                  <FileCheck2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
              Please rely on current details confirmed directly by the Trust. Tax treatment and
              eligibility for any deduction should be checked against valid, current documents.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
