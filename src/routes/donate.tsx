import { createFileRoute } from "@tanstack/react-router";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { GivingSupport } from "@/components/spct-home/community-and-giving";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [{ title: "Support SPCT | Shankarrao Patil Charitable Trust" }],
  }),
  component: DonatePage,
});

const supportAreas = [
  {
    title: "Education & Child Development",
    detail:
      "Discuss support for learning continuity, student assistance and educational opportunities described in SPCT's programme records.",
  },
  {
    title: "Skills & Livelihood Development",
    detail:
      "Discuss vocational learning and practical skills in digital literacy, accounting, fashion, garment-related and personal-care areas.",
  },
  {
    title: "Healthcare & Community Initiatives",
    detail:
      "Discuss documented healthcare outreach and rural community activities, subject to current programme scope.",
  },
];

function DonatePage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Support SPCT"
        title="Explore ways to support community initiatives"
        description="Contact Shankarrao Patil Charitable Trust directly to confirm current donation methods, beneficiary details and applicable tax documentation before making a contribution."
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold text-brand-navy">
              Areas to discuss with the Trust
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              These are programme areas described in SPCT's records, not a statement that a
              particular donation amount is allocated to a specific service. Any proposed use of
              funds should be agreed directly with the Trust.
            </p>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {supportAreas.map((area) => (
              <article
                key={area.title}
                className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm"
              >
                <h3 className="font-serif text-lg font-semibold text-brand-navy">{area.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{area.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GivingSupport />
    </PageLayout>
  );
}
