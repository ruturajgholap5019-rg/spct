import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import { programmeGroups, type ProgrammeGroupId } from "@/data/programme-content";
import { trustInfo, trustees } from "@/data/trust";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SPCT | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Learn about Shankarrao Patil Charitable Trust, its legacy, purpose, community work and leadership in Indapur, Maharashtra.",
      },
    ],
  }),
  component: AboutPage,
});

const audienceFocus = [
  {
    id: "students",
    label: "Students",
    heading: "Learning opportunities for children and students",
    description:
      "SPCT's recorded education portfolio includes learning support for children from seasonal sugarcane-worker families and educational assistance for students facing financial hardship.",
    examples: "Kopivarchi Shala · Student Support",
    programme: "education",
  },
  {
    id: "youth",
    label: "Young people",
    heading: "Practical skills for a more confident future",
    description:
      "The Trust's programme records include vocational and practical learning across computer literacy, accounting, technical skills and workplace readiness.",
    examples: "Digital learning · Vocational skills",
    programme: "skills",
  },
  {
    id: "women",
    label: "Women",
    heading: "Skills that can support independence",
    description:
      "SPCT's recorded skills portfolio includes tailoring, fashion, garment-related and personal-care learning intended to support employment and self-employment pathways.",
    examples: "Tailoring · Fashion · Personal-care skills",
    programme: "skills",
  },
  {
    id: "farmers",
    label: "Farmers",
    heading: "Knowledge and participation in rural development",
    description:
      "The Trust's programme material includes farmer awareness and agricultural development initiatives. Individual activities should be checked with SPCT for their latest status.",
    examples: "Agricultural awareness · Community initiatives",
    programme: "community",
  },
] as const;

const areaMedia: Record<
  ProgrammeGroupId,
  { image: string; alt: string; imagePosition?: string }
> = {
  education: {
    image: "/spct-media/csr/shikshan/pic1.webp",
    alt: "SPCT photograph from its education and student-support archive",
    imagePosition: "object-center",
  },
  skills: {
    image: "/spct-media/csr/women/pic1.webp",
    alt: "SPCT photograph from its vocational and skills-development archive",
    imagePosition: "object-center",
  },
  healthcare: {
    image: "/spct-media/csr/arogya/pic4.webp",
    alt: "SPCT photograph from its healthcare and medical-support archive",
    imagePosition: "object-center",
  },
  community: {
    image: "/spct-media/home/pic1.webp",
    alt: "SPCT photograph from its community activity archive",
    imagePosition: "object-center",
  },
};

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
  const [selectedAudience, setSelectedAudience] = useState(0);
  const activeAudience = audienceFocus[selectedAudience];

  return (
    <PageLayout>
      <section className="border-b border-border bg-surface" aria-labelledby="about-title">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              About SPCT <span aria-hidden="true">·</span> Indapur, Maharashtra
            </p>
            <h1
              id="about-title"
              className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl lg:text-[3.25rem]"
            >
              Rooted in Indapur. Working for stronger communities.
            </h1>
            <p className="mt-5 text-base leading-8 text-foreground sm:text-lg">
              Shankarrao Patil Charitable Trust (SPCT) is a public charitable trust based in
              Indapur, Maharashtra. Its programme records span education and child development,
              vocational skills, healthcare support and rural community initiatives. The Trust's
              work is centred on students, young people, women, farmers and families.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/programs"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-navy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Explore Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a
                href="#trustees"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-navy/20 bg-background px-5 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Meet the Trustees
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-sm font-semibold text-brand-navy">
              <span>Indapur, Maharashtra</span>
              <span className="text-brand-crimson" aria-hidden="true">/</span>
              <span>Education</span>
              <span className="text-brand-crimson" aria-hidden="true">/</span>
              <span>Skills</span>
              <span className="text-brand-crimson" aria-hidden="true">/</span>
              <span>Healthcare</span>
              <span className="text-brand-crimson" aria-hidden="true">/</span>
              <span>Rural development</span>
            </div>
          </div>

          <div className="relative">
            <img
              src="/spct-media/home/img2.webp"
              alt="A photograph from the Shankarrao Patil Charitable Trust activity archive"
              className="aspect-[5/4] w-full rounded-2xl border border-border bg-mist object-cover object-center shadow-sm"
              fetchPriority="high"
            />
            <div className="mt-3 flex items-center justify-between gap-4 text-sm">
              <p className="font-semibold text-brand-navy">From SPCT's activity archive</p>
              <a
                href="/media"
                className="inline-flex shrink-0 items-center gap-1.5 font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson"
              >
                View media <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <nav
          aria-label="About page sections"
          className="border-t border-border bg-background"
        >
          <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-3 text-sm font-semibold sm:px-6 lg:px-8">
            <a className="shrink-0 text-brand-navy hover:text-brand-crimson" href="#our-story">Our Story</a>
            <a className="shrink-0 text-brand-navy hover:text-brand-crimson" href="#purpose">Our Purpose</a>
            <a className="shrink-0 text-brand-navy hover:text-brand-crimson" href="#areas-of-work">Areas of Work</a>
            <a className="shrink-0 text-brand-navy hover:text-brand-crimson" href="#trustees">Leadership</a>
          </div>
        </nav>
      </section>

      <section id="our-story" className="scroll-mt-24 border-b border-border bg-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12 lg:px-8 lg:py-16">
          <figure className="mx-auto w-full max-w-sm">
            <img
              src="/shankarrao-patil.png"
              alt="Portrait of Late Shri Shankarrao Patil"
              className="aspect-[4/5] w-full rounded-2xl border border-border bg-surface object-cover object-top shadow-sm"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm font-semibold text-brand-navy">
              Late Shri Shankarrao Patil
            </figcaption>
          </figure>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Our Story
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              A family legacy carried forward through community service.
            </h2>
            <p className="mt-5 text-base leading-8 text-foreground">
              Shankarrao Patil Charitable Trust was established to carry forward the legacy of
              Late Shri Shankarrao Patil. His daughter, Smt. Padmatai Maloji Bhonsle, contributed
              the family's residence in Indapur for the Trust's activities, giving the organisation
              a place from which to serve the community.
            </p>
            <div className="my-6 border-l-4 border-brand-crimson bg-surface px-5 py-4 sm:px-6">
              <p className="font-serif text-xl font-semibold leading-snug text-brand-navy sm:text-2xl">
                A place connected to one family's legacy became a base for work serving the wider community.
              </p>
            </div>
            <p className="text-base leading-8 text-foreground">
              SPCT's programme records include learning support for children from seasonal
              sugarcane-worker families, educational assistance, vocational learning, medical
              support, agricultural awareness, sports and cultural activities. Together, these
              areas reflect a practical focus on the needs and opportunities of people in and
              around Indapur.
            </p>
          </div>
        </div>
      </section>

      <section id="purpose" className="scroll-mt-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                What guides our work
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                A stronger rural community begins with people.
              </h2>
              <p className="mt-5 text-base leading-8 text-foreground">
                SPCT's vision is to upscale the rural community. Its mission is to strengthen,
                encourage and support students, young people, women and farmers in ways that
                contribute to a better quality of life.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <article className="border-l-2 border-brand-crimson bg-mist p-6 sm:p-7">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                  Our Vision
                </p>
                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
                  {trustInfo.vision}
                </h3>
                <p className="mt-4 text-sm leading-7 text-foreground">
                  A rural community where people can access opportunities, build capabilities
                  and take part in local development.
                </p>
              </article>
              <article className="border-l-2 border-brand-navy/25 bg-surface p-6 sm:p-7">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                  Our Mission
                </p>
                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
                  Strengthening people. Supporting progress.
                </h3>
                <p className="mt-4 text-sm leading-7 text-foreground">
                  To encourage and support students, young people, women and farmers through
                  education, skills, healthcare and community initiatives.
                </p>
              </article>
            </div>
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <div className="max-w-2xl">
              <h3 className="font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                Who does our work seek to support?
              </h3>
              <p className="mt-2 text-sm leading-7 text-foreground">
                Select a group to see how the Trust's recorded areas of work connect with their needs.
              </p>
            </div>

            <div
              className="mt-5 flex flex-wrap gap-2"
              role="group"
              aria-label="Explore the communities SPCT supports"
            >
              {audienceFocus.map((audience, index) => (
                <button
                  key={audience.id}
                  type="button"
                  aria-pressed={selectedAudience === index}
                  onClick={() => setSelectedAudience(index)}
                  className={
                    selectedAudience === index
                      ? "min-h-11 rounded-full border border-brand-navy bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      : "min-h-11 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy hover:border-brand-navy/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  }
                >
                  {audience.label}
                </button>
              ))}
            </div>

            <div
              className="mt-4 grid gap-5 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
              aria-live="polite"
            >
              <div>
                <h4 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                  {activeAudience.heading}
                </h4>
                <p className="mt-2 max-w-3xl text-sm leading-7 text-foreground">
                  {activeAudience.description}
                </p>
                <p className="mt-3 text-sm font-semibold text-brand-crimson">
                  {activeAudience.examples}
                </p>
              </div>
              <Link
                to="/programs"
                hash={activeAudience.programme}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-brand-navy/20 px-5 py-2.5 text-sm font-bold text-brand-navy hover:border-brand-navy/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Related work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="areas-of-work" className="scroll-mt-24 border-y border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Areas of Work
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                Four connected areas of community development.
              </h2>
              <p className="mt-3 text-base leading-7 text-foreground">
                Explore the fields represented in SPCT's programme records and find related initiatives.
              </p>
            </div>
            <Link
              to="/programs"
              className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson"
            >
              All programmes <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {programmeGroups.map((group) => {
              const media = areaMedia[group.id];

              return (
                <Link
                  key={group.id}
                  to="/programs"
                  hash={group.id}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <div className="overflow-hidden bg-background">
                    <img
                      src={media.image}
                      alt={media.alt}
                      className={`aspect-[16/9] w-full object-cover ${media.imagePosition} transition-transform duration-300 group-hover:scale-[1.02]`}
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-brand-navy sm:text-2xl">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-foreground">
                      {group.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-navy">
                      Explore this area
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="mt-5 text-sm leading-6 text-foreground">
            Programme descriptions reflect the Trust's available records. Please contact SPCT for
            current schedules, eligibility and service availability.
          </p>
        </div>
      </section>

      <section id="trustees" className="scroll-mt-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Leadership
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              Board of Trustees
            </h2>
            <p className="mt-3 text-base leading-7 text-foreground">
              The people entrusted with guiding SPCT and its work in the community.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustees.map((trustee) => {
              const profileUrl =
                trustee.profileUrl ??
                (trustee.role === "Chairperson"
                  ? "https://www.esakal.com/pune/former-mp-inspired-shankrrao-patil-5000-women-became-selt-reliant-ass97"
                  : undefined);
              const isChairperson = trustee.role === "Chairperson";

              return (
                <article
                  key={trustee.name}
                  className={`flex flex-col items-center rounded-2xl border border-border bg-surface p-5 text-center sm:p-6 ${isChairperson ? "lg:col-span-2 lg:flex-row lg:gap-6 lg:text-left" : ""}`}
                >
                  {trustee.image ? (
                    <img
                      src={trustee.image}
                      alt={trustee.name}
                      className={`shrink-0 rounded-full border border-brand-navy/15 bg-mist object-cover object-top ${isChairperson ? "h-28 w-28" : "h-24 w-24"}`}
                      loading="lazy"
                    />
                  ) : (
                    <span className="grid h-24 w-24 shrink-0 place-items-center rounded-full border border-brand-navy/15 bg-mist font-serif text-xl font-bold text-brand-navy">
                      {getInitials(trustee.name)}
                    </span>
                  )}
                  <div className="mt-4 min-w-0 flex-1 lg:mt-0">
                    <h3 className="font-serif text-lg font-semibold leading-snug text-brand-navy">
                      {profileUrl ? (
                        <a
                          href={profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 underline decoration-brand-crimson/50 underline-offset-4 hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {trustee.name}
                          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      ) : (
                        trustee.name
                      )}
                    </h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-crimson">
                      {trustee.role}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-foreground">
                      {trustee.bio}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-mist p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                Be part of the work in Indapur.
              </h3>
              <p className="mt-2 text-sm leading-7 text-foreground">
                Connect with SPCT to learn about its initiatives, ask a question or discuss ways to participate.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-navy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Contact SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
