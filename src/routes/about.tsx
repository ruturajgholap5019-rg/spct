import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import { trustInfo, trustees } from "@/data/trust";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "About Shankarrao Patil Charitable Trust (SPCT): our work in Indapur, Vision & Mission, Late Shri Shankarrao Patil’s legacy, and 4-member Board of Trustees.",
      },
    ],
  }),
  component: AboutPage,
});

const highlights = [
  {
    title: "Own Indapur Premises",
    text: "Dedicated offices, classrooms, and workshops on the Pune–Solapur Old Highway.",
  },
  {
    title: "Free Vocational Training",
    text: "Courses in fashion, tailoring, beauty culture, MS-CIT, Tally, and hardware for youth and homemakers.",
  },
  {
    title: "Earn & Learn Support",
    text: "Stay, meals, and higher education support paired with sports and cultural growth.",
  },
  {
    title: "Rural & Medical Outreach",
    text: "Kopivarchi Shala study centers, mobile clinics for sugarcane workers, and farmer outreach.",
  },
];

function getInitials(name: string): string {
  const parts = name
    .replaceAll(/^(Smt\.|Dr\.|Shree|Shri)\s+/g, "")
    .trim()
    .split(/\s+/);
  return parts
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

function AboutPage() {
  return (
    <PageLayout>
      {/* Hero: Focused on SPCT (Light Theme) */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-mist px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                About SPCT · Indapur, Maharashtra
              </p>
              <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] text-brand-navy sm:text-5xl">
                Shankarrao Patil Charitable Trust
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-foreground/85 sm:text-lg">
                A rural development trust in Indapur working across education, skill training, medical aid, agriculture technologies, sports, and culture—helping students, youth, women, and farmers build self-reliant lives.
              </p>
              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-border pt-6 sm:max-w-lg">
                <div>
                  <p className="font-serif text-2xl font-semibold text-brand-navy">Indapur</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Working center</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-brand-navy">6 Fields</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Skills to health</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-brand-navy">Free</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Vocational courses</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-[1.5rem] border border-border bg-mist p-2 shadow-sm">
                <img
                  src="/spct-media/csr/shikshan/pic1.webp"
                  alt="SPCT Indapur skill education classroom"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <figcaption className="px-2 py-2.5 text-xs font-semibold text-brand-navy">
                  Indapur Skill &amp; Training Center
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-[1.5rem] border border-border bg-mist p-2 shadow-sm">
                <img
                  src="/spct-media/csr/women/pic4-rural.webp"
                  alt="SPCT rural community outreach in Indapur"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <figcaption className="px-2 py-2.5 text-xs font-semibold text-brand-navy">
                  Rural &amp; Village Outreach
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Our Inspiration & Origin: Late Shri Shankarrao Patil */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[1.75rem] border border-border bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-[240px_1fr] lg:gap-10">
            <figure className="mx-auto w-full max-w-[220px]">
              <div className="overflow-hidden rounded-2xl border border-brand-navy/15 bg-mist">
                <img
                  src="/shankarrao-patil.png"
                  alt="Late Shri Shankarrao Patil"
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
            </figure>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                Our Inspiration &amp; Origin
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                Carrying forward Late Shri Shankarrao Patil’s legacy
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                Late Shri Shankarrao Patil served Maharashtra as a Cabinet Minister (Labour, Rural Development, Co-operation, Dairy Development &amp; Finance) and two-time Member of Parliament, and founded the Indapur cooperative sugar factory. To continue his service for rural families, his daughter donated his Indapur residence bungalow to establish SPCT.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission — Light Warm Band */}
      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-border border-l-4 border-l-brand-navy bg-surface p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                Our Vision
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                {trustInfo.vision}
              </h2>
            </div>
            <div className="rounded-[1.5rem] border border-border border-l-4 border-l-brand-crimson bg-surface p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                Our Mission
              </p>
              <p className="mt-2 font-serif text-lg leading-relaxed text-brand-navy sm:text-xl">
                {trustInfo.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Defines SPCT — 4 Short Impactful Points */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
              On the Ground
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
              Practical support across Indapur block
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.title} className="border-t-2 border-brand-crimson/70 pt-4">
                <h3 className="font-serif text-lg font-semibold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Trustees — 4 Verified Trustees with Real Photos & Links */}
      <section id="trustees" className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                Leadership
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
                Board of Trustees
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              Four trustees guiding SPCT’s governance and rural initiatives.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustees.map((trustee) => (
              <article
                key={trustee.name}
                className="flex flex-col justify-between rounded-[1.5rem] border border-border bg-surface p-5 shadow-sm"
              >
                <div>
                  {trustee.image ? (
                    <img
                      src={trustee.image}
                      alt={trustee.name}
                      className="h-20 w-20 rounded-2xl border border-brand-navy/15 object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    <span className="grid h-20 w-20 place-items-center rounded-2xl border border-brand-navy/15 bg-mist font-serif text-xl font-bold text-brand-navy">
                      {getInitials(trustee.name)}
                    </span>
                  )}
                  <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-brand-navy">
                    {trustee.profileUrl ? (
                      <a
                        href={trustee.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 underline decoration-brand-crimson/50 underline-offset-4 hover:text-brand-crimson"
                      >
                        {trustee.name}
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      trustee.name
                    )}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-brand-crimson">
                    {trustee.role}
                  </p>
                  <p className="mt-3 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">
                    {trustee.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
              See how SPCT puts this mission into action
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Explore our vocational courses, Kopivarchi Shala, and CSR initiatives in Indapur.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Programs &amp; Courses <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to="/csr"
              className="inline-flex items-center gap-2 rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Partner via CSR <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
