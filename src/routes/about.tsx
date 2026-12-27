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
        description="Shankarrao Patil Charitable Trust (SPCT) is a public charitable trust based in Indapur, Maharashtra. Its work connects education, practical skills, healthcare and rural community development, with a focus on students, young people, women, farmers and families."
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
              Shankarrao Patil Charitable Trust was formed to carry forward the legacy of Late Shri
              Shankarrao Patil. His daughter, Smt. Padmatai Maloji Bhonsle, contributed the family’s
              residence in Indapur for the Trust’s activities, giving the organisation a place from
              which to serve the community.
            </p>
            <p className="mt-5 border-t border-border pt-5 text-sm leading-7 text-foreground/85">
              The Trust’s work has included educational support for children and students,
              vocational learning for women and young people, medical assistance, agricultural
              awareness, sports and cultural activities. These initiatives reflect a continued
              focus on practical needs and opportunities within rural communities.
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
            <article className="rounded-[1.75rem] border border-border bg-surface p-7 sm:p-9">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                Our Vision
              </span>
              <h3 className="mt-6 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                {trustInfo.vision}
              </h3>
              <p className="mt-5 max-w-md text-sm leading-7 text-foreground/85">
                A rural community where people have the knowledge, skills and support to improve
                their lives and take part in local development.
              </p>
            </article>
            <article className="rounded-[1.75rem] border border-border bg-mist p-7 sm:p-9">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                Our Mission
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
                To strengthen people through education, skills and opportunity.
              </h3>
              <p className="mt-5 text-sm leading-7 text-foreground/85">
                To encourage and support students, young people, women and farmers through
                education, skill development, healthcare and community initiatives that contribute
                to a better quality of life in rural areas.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                03 / Our Areas of Work
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Our work across four areas of community life.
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
                <p className="mt-3 flex-1 text-sm leading-7 text-foreground/85">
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
          <p className="mt-5 text-sm leading-6 text-foreground/80">
            These areas bring together initiatives described in SPCT’s programme records. Contact
            the Trust for the latest information about individual activities.
          </p>
        </div>
      </section>

      <section id="trustees" className="border-y border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
              04 / Leadership &amp; Governance
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              Board of Trustees
            </h2>
            <p className="mt-3 text-sm leading-7 text-foreground/85">
              The people guiding the Trust’s work and carrying forward its commitment to Indapur.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustees.map((trustee) => {
              const profileUrl =
                trustee.profileUrl ??
                (trustee.role === "Chairperson"
                  ? "https://www.esakal.com/pune/former-mp-inspired-shankrrao-patil-5000-women-became-selt-reliant-ass97"
                  : undefined);

              return (
                <article
                  key={trustee.name}
                  className="flex flex-col items-center rounded-[1.5rem] border border-border bg-surface p-5 text-center shadow-sm"
                >
                  {trustee.image ? (
                    <img
                      src={trustee.image}
                      alt={trustee.name}
                      className={`rounded-full border border-brand-navy/15 object-cover object-top ${trustee.role === "Chairperson" ? "h-[6.5rem] w-[6.5rem]" : "h-24 w-24"}`}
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
                  <p className="mt-3 flex-1 border-t border-border pt-3 text-sm leading-6 text-foreground/85">
                    {trustee.bio}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-brand-navy">
                Be part of the work in Indapur.
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground/85">
                Connect with SPCT to learn more about its initiatives and ways to participate.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-3 text-sm font-bold text-primary-foreground transition hover:bg-brand-navy/90"
            >
              Contact SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
