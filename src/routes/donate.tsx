import { createFileRoute } from "@tanstack/react-router";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { GivingSupport } from "@/components/spct-home/community-and-giving";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [{ title: "Donate | Shankarrao Patil Charitable Trust" }],
  }),
  component: DonatePage,
});

const impactAreas = [
  {
    title: "Education & Akshay Shikshan Yojana",
    detail: "Subsidized computer and vocational course fees for financially vulnerable students.",
  },
  {
    title: "Women Empowerment & Fashion Courses",
    detail: "Tailoring, fashion design, and beauty culture training enabling women’s self-reliance.",
  },
  {
    title: "Kopivarchi Shala & Arogya Kendra",
    detail: "Rural study centers for sugarcane workers’ children and medical aid for needy patients.",
  },
];

function DonatePage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Support SPCT"
        title="Your contribution builds skills, dignity, and care"
        description="Donations to Shankarrao Patil Charitable Trust are eligible for tax exemption under Section 80G of the Income Tax Act, 1961."
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-brand-navy">Where your support goes</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {impactAreas.map((area) => (
              <div key={area.title} className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-brand-navy">{area.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{area.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GivingSupport />
    </PageLayout>
  );
}
