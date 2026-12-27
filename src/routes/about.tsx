import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
  Users,
  ExternalLink,
} from "lucide-react";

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

const audienceFocus: {
  id: string;
  label: string;
  heading: string;
  description: string;
  examples: string;
  programme: ProgrammeGroupId;
}[] = [
  {
    id: "students",
    label: "Children & students",
    heading: "Learning opportunities for children and students",
    description:
      "SPCT's programme records include learning support for children from seasonal sugarcane-worker families and educational assistance for students facing financial hardship.",
    examples: "Kopivarchi Shala · Student support",
    programme: "education",
  },
  {
    id: "youth",
    label: "Young people",
    heading: "Practical skills for future opportunities",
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
  {
    id: "rural-families",
    label: "Rural workers & families",
    heading: "Community support shaped around rural needs",
    description:
      "Programme records also refer to healthcare outreach and support activities involving sugarcane workers and rural families. Current services and schedules should be confirmed directly with the Trust.",
    examples: "Healthcare records · Rural outreach",
    programme: "healthcare",
  },
];

const areaMedia: Record<
  ProgrammeGroupId,
  { image: string; alt: string }
> = {
  education: {
    image: "/spct-media/csr/shikshan/pic1.webp",
    alt: "Classroom teaching and a student receiving a certificate in SPCT's education archive",
  },
  skills: {
    image: "/spct-media/csr/women/pic2.webp",
    alt: "Archived photographs of a student receiving learning material and a course certificate",
  },
  healthcare: {
    image: "/spct-media/csr/arogya/pic3.webp",
    alt: "A healthcare outreach collage from SPCT's archived activities",
  },
  community: {
    image: "/spct-media/home/pic1.webp",
    alt: "A group photograph from SPCT's website media archive",
  },
};

const areaDescriptions: Record<ProgrammeGroupId, string> = {
  education:
    "Learning support for children and educational assistance for students.",
  skills:
    "Vocational, digital and practical learning recorded in the Trust's programme portfolio.",
  healthcare:
    "Primary healthcare and rural outreach described in SPCT's programme records.",
  community:
    "Farmer awareness and community initiatives documented in the Trust's programme material.",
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
  const [selectedAudience, setSelectedAudience] = useState("students");
  const activeAudience =
    audienceFocus.find((audience) => audience.id === selectedAudience) ??
    audienceFocus[0];

  return (
    <PageLayout>
      <section className="border-b border-border bg-surface" aria-labelledby="about-title">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:py-14">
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
              stated mission focuses on students, young people, women and farmers, while its
              programme records also describe work involving children, sugarcane workers and
              rural families.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/programs"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                Explore Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-navy/20 bg-background px-5 py-2.5 text-sm font-bold text-brand-navy"
              >
                Contact SPCT
              </Link>
            </div>
          </div>

          <aside className="rounded-2xl border border-border bg-mist p-6 sm:p-7" aria-label="SPCT areas of work">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Our work at a glance
            </p>
            <h2 className="mt-3 max-w-md font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
              Community development through opportunity and support.
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface p-4">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-brand-crimson" />
                <p className="mt-3 text-sm font-bold text-brand-navy">Education</p>
                <p className="mt-1 text-xs leading-5 text-foreground">Learning and student support</p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <BriefcaseBusiness aria-hidden="true" className="h-5 w-5 text-brand-crimson" />
                <p className="mt-3 text-sm font-bold text-brand-navy">Skills</p>
                <p className="mt-1 text-xs leading-5 text-foreground">Vocational and practical learning</p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <HeartPulse aria-hidden="true" className="h-5 w-5 text-brand-crimson" />
                <p className="mt-3 text-sm font-bold text-brand-navy">Healthcare</p>
                <p className="mt-1 text-xs leading-5 text-foreground">Medical support and outreach</p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <Sprout aria-hidden="true" className="h-5 w-5 text-brand-crimson" />
                <p className="mt-3 text-sm font-bold text-brand-navy">Rural development</p>
                <p className="mt-1 text-xs leading-5 text-foreground">Farmer and community initiatives</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="our-story" className="scroll-mt-24 border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_280px] lg:gap-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Our Story
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                A family legacy carried forward through community service.
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-foreground">
                Shankarrao Patil Charitable Trust was established to carry forward the legacy of
                Late Shri Shankarrao Patil. His daughter, Smt. Padmatai Maloji Bhonsle, contributed
                the family's residence in Indapur for the Trust's activities, providing a base
                from which the organisation could serve the community.
              </p>
              <p className="mt-4 max-w-3xl text-base leading-8 text-foreground">
                The Trust's programme records include educational support, vocational learning,
                medical assistance, agricultural awareness, sports and cultural activities. These
                records reflect a broad commitment to practical needs and opportunities in and
                around Indapur.
              </p>
              <div className="mt-6 rounded-xl border border-border bg-surface px-5 py-4">
                <p className="text-sm font-bold text-brand-navy">
                  A legacy connected to a place—and carried forward through service to people.
                </p>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-[280px]">
              <img
                src="/shankarrao-patil.png"
                alt="Portrait of Late Shri Shankarrao Patil"
                className="aspect-square w-full rounded-2xl border border-border bg-surface object-cover object-top"
                loading="lazy"
              />
              <figcaption className="mt-3 text-center text-sm font-semibold text-brand-navy">
                Late Shri Shankarrao Patil
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="purpose" className="scroll-mt-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                What guides our work
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                A stronger rural community begins with people.
              </h2>
              <p className="mt-5 text-base leading-8 text-foreground">
                SPCT's vision is to upscale the rural community. Its mission is to strengthen,
                encourage and support people through education, skills, healthcare and community
                initiatives that contribute to a better quality of life.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-mist p-6 sm:p-7">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                  Our Vision
                </p>
                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
                  Upscaling the Rural Community
                </h3>
                <p className="mt-4 text-sm leading-7 text-foreground">
                  A rural community where people can access opportunities, build capabilities
                  and take part in local development.
                </p>
              </article>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                  Our Mission
                </p>
                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
                  Strengthening people and their potential
                </h3>
                <p className="mt-4 text-sm leading-7 text-foreground">
                  To support students, young people, women and farmers through education,
                  skill development, healthcare and community initiatives.
                </p>
              </article>
            </div>
          </div>

          <div className="mt-9 border-t border-border pt-7">
            <div className="max-w-3xl">
              <h3 className="font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                People and communities at the heart of our work
              </h3>
              <p className="mt-2 text-sm leading-7 text-foreground">
                The Trust's stated mission names students, young people, women and farmers.
                Its programme records also describe children, sugarcane workers and rural families.
                Select a group to explore the related recorded work.
              </p>
            </div>

            <div
              className="mt-5 flex flex-wrap gap-2"
              role="group"
              aria-label="Explore the communities SPCT's programme records refer to"
            >
              {audienceFocus.map((audience) => (
                <button
                  key={audience.id}
                  type="button"
                  aria-pressed={selectedAudience === audience.id}
                  onClick={() => setSelectedAudience(audience.id)}
                  className={
                    selectedAudience === audience.id
                      ? "min-h-10 rounded-full border border-brand-navy bg-brand-navy px-4 py-2 text-sm font-bold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      : "min-h-10 rounded-full border border-brand-navy/20 bg-surface px-4 py-2 text-sm font-bold text-brand-navy hover:border-brand-navy/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  }
                >
                  {audience.label}
                </button>
              ))}
            </div>

            <div
              className="mt-4 grid gap-4 rounded-2xl border border-border bg-mist p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
              aria-live="polite"
            >
              <div>
                <h4 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                  {activeAudience.heading}
                </h4>
                <p className="mt-2 max-w-3xl text-sm leading-7 text-foreground">
                  {activeAudience.description}
                </p>
                <p className="mt-2 text-sm font-semibold text-brand-crimson">
                  {activeAudience.examples}
                </p>
              </div>
              <Link
                to="/programs"
                hash={activeAudience.programme}
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-4 py-2 text-sm font-bold text-brand-navy hover:border-brand-navy/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Related programmes <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="areas-of-work" className="scroll-mt-24 border-y border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Areas of Work
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                Four connected areas of community development.
              </h2>
            </div>
            <Link
              to="/programs"
              className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson"
            >
              All programmes <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {programmeGroups.map((group) => {
              const media = areaMedia[group.id];

              return (
                <Link
                  key={group.id}
                  to="/programs"
                  hash={group.id}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <div className="flex h-36 items-center justify-center overflow-hidden bg-background sm:h-40">
                    <img
                      src={media.image}
                      alt={media.alt}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-brand-navy">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-foreground">
                      {areaDescriptions[group.id]}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-navy">
                      Explore this area
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="mt-4 text-sm leading-6 text-foreground">
            These descriptions reflect SPCT's available programme records. Contact the Trust for
            current schedules, eligibility and service availability.
          </p>
        </div>
      </section>

      <section id="trustees" className="scroll-mt-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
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
                  className={`flex min-h-[300px] flex-col items-center rounded-2xl border bg-surface p-5 text-center ${isChairperson ? "border-brand-crimson/30 shadow-sm" : "border-border"}`}
                >
                  {trustee.image ? (
                    <img
                      src={trustee.image}
                      alt={trustee.name}
                      className="h-24 w-24 rounded-full border border-brand-navy/15 bg-mist object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    <span className="grid h-24 w-24 place-items-center rounded-full border border-brand-navy/15 bg-mist font-serif text-xl font-bold text-brand-navy">
                      {getInitials(trustee.name)}
                    </span>
                  )}
                  <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-brand-navy">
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
                  <p className="mt-3 flex-1 text-sm leading-6 text-foreground">
                    {trustee.bio}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-mist p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                Be part of SPCT's community work.
              </h3>
              <p className="mt-2 text-sm leading-7 text-foreground">
                Connect with the Trust to learn about its initiatives, discuss ways to contribute
                or find out how your support can help community work in and around Indapur.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-3 text-sm font-bold text-brand-navy"
              >
                Get in touch
              </Link>
              <a
                href={trustInfo.onlinePayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-5 py-3 text-sm font-bold text-primary-foreground"
              >
                Donate to SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
