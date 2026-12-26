import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { programmeGroups } from "@/data/programme-content";
import { trustInfo, trustees } from "@/data/trust";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SPCT | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Discover the story, vision, mission, programme areas and leadership of Shankarrao Patil Charitable Trust in Indapur.",
      },
    ],
  }),
  component: AboutPage,
});

const objectives = [
  "Expand access to education and learning opportunities.",
  "Encourage practical skills and vocational development.",
  "Support women and young people in building independent livelihoods.",
  "Promote healthcare awareness and medical assistance.",
  "Encourage rural development and community participation.",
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
      <PageHero
        eyebrow="About SPCT · Indapur, Maharashtra"
        title="A legacy of service. A commitment to community."
        description="Shankarrao Patil Charitable Trust (SPCT) is a charitable organisation based in Indapur, Maharashtra. Through initiatives connected with education, vocational skills, healthcare and rural development, the Trust seeks to create opportunities for individuals and families."
      >
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
        >
          Explore Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
        >
          Contact SPCT
        </Link>
      </PageHero>

      <section className="border-y border-border bg-mist">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[0.7fr_1.3fr] md:items-center lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
              01 / Our Story
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Continuing a legacy through community service.
            </h2>
          </div>
          <div className="rounded-[1.75rem] border border-brand-navy/10 bg-surface p-6 shadow-sm sm:p-9">
            <p className="text-base leading-8 text-foreground">
              {trustInfo.legacySummary}
            </p>
            <p className="mt-5 border-t border-border pt-5 text-sm leading-7 text-muted-foreground">
              The Trust’s programme records describe initiatives across education, skill
              development, healthcare and rural community support. Its work is guided by a belief
              that meaningful development begins with access to opportunity, support and
              encouragement.
            </p>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              Historical details in this section are drawn from existing SPCT website records and
              should be confirmed by the Trust before final publication.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
              02 / Our Direction
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              Vision &amp; Mission
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              A clear direction for supporting people and strengthening rural communities.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="relative overflow-hidden rounded-[1.75rem] bg-brand-navy p-7 text-primary-foreground sm:p-9">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/65">
                Our Vision
              </span>
              <h3 className="mt-6 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                {trustInfo.vision}
              </h3>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
                A stronger, more capable rural community where people can access opportunities,
                resources and support to improve their quality of life.
              </p>
            </article>
            <article className="rounded-[1.75rem] border border-border bg-mist p-7 sm:p-9">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                Our Mission
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
                Strengthening and supporting people to build a better quality of life.
              </h3>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                To strengthen, encourage and support students, young people, women and farmers
                through initiatives that contribute to education, skills, livelihoods and overall
                rural development.
              </p>
              <p className="mt-4 text-xs leading-5 text-muted-foreground">
                Editorial wording adapted from the mission statement recorded on the existing SPCT
                website.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-mist">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
              03 / Our Objectives
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Turning purpose into meaningful action.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              These focus areas summarise the kinds of work described in SPCT’s programme records.
              They are not presented as a formally adopted objectives statement.
            </p>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {objectives.map((objective, index) => (
              <li key={objective} className="flex gap-5 py-5">
                <span className="font-serif text-lg font-semibold text-brand-crimson">
                  0{index + 1}
                </span>
                <p className="max-w-xl text-base leading-7 text-brand-navy">{objective}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                04 / Our Areas of Commitment
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Four connected areas of community development.
              </h2>
            </div>
            <Link
              to="/programs"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
            >
              Explore all programmes <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {programmeGroups.map((group, index) => (
              <Link
                key={group.id}
                to="/programs"
                hash={group.id}
                className="group flex min-h-48 flex-col rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-navy/30 hover:shadow-md sm:p-7"
              >
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-brand-navy">
                  {group.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  {group.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy">
                  Explore area
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            These groupings reflect initiatives recorded by SPCT. They do not imply that every
            listed activity is currently operating; please check individual programme information
            for details and confirmation notes.
          </p>
        </div>
      </section>

      <section id="trustees" className="border-y border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                05 / Leadership &amp; Governance
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Board of Trustees
              </h2>
            </div>
            <p className="max-w-md text-xs leading-6 text-muted-foreground">
              Names and designations below are reproduced from the existing SPCT website records.
              The Trust should confirm the current roster and approve biographies before final
              publication.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustees.map((trustee) => (
              <article
                key={trustee.name}
                className="flex flex-col rounded-[1.5rem] border border-border bg-surface p-5 shadow-sm"
              >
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
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-crimson">
                  {trustee.role}
                </p>
                <p className="mt-3 flex-1 border-t border-border pt-3 text-xs leading-6 text-muted-foreground">
                  {trustee.bio}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-5 rounded-[1.75rem] bg-brand-navy p-7 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/65">
                06 / Our Commitment to Indapur
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                Working towards stronger communities and better opportunities.
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/75">
                We welcome individuals, institutions and organisations who share a commitment to
                education, skills, access to opportunity and rural community development.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-surface px-5 py-3 text-sm font-bold text-brand-navy transition hover:bg-white"
            >
              Connect with SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
