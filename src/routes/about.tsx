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
          "Learn about Shankarrao Patil Charitable Trust, its vision, mission, leadership and programme areas in Indapur.",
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
        title="Shankarrao Patil Charitable Trust"
        description="SPCT's programme records describe work connected with education, vocational skills, healthcare and rural community initiatives in and around Indapur. This website brings that work together and distinguishes documented history from current services."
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

      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-[1.5rem] border border-border border-l-4 border-l-brand-navy bg-surface p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                Our Vision
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                {trustInfo.vision}
              </h2>
            </article>
            <article className="rounded-[1.5rem] border border-border border-l-4 border-l-brand-crimson bg-surface p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                Our Mission
              </p>
              <p className="mt-3 font-serif text-lg leading-relaxed text-brand-navy sm:text-xl">
                {trustInfo.mission}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
              Our Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
              Four connected areas of focus
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              The programme groups below organise the initiatives described in SPCT's records.
              Individual pages identify details that need confirmation; the groupings do not imply
              that every listed activity is currently operating.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programmeGroups.map((group) => (
              <Link
                key={group.id}
                to="/programs"
                hash={group.id}
                className="group rounded-[1.5rem] border border-border bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-navy/30 hover:shadow-md"
              >
                <h3 className="font-serif text-lg font-semibold text-brand-navy">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{group.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-navy">
                  Explore area
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="trustees" className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                Leadership
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
                Board of Trustees
              </h2>
            </div>
            <p className="max-w-md text-xs leading-5 text-muted-foreground">
              Trustee names and roles are shown as listed in the current SPCT website records.
              The Trust should confirm the current roster and approve biographies before final
              publication.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                <p className="mt-3 flex-1 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">
                  {trustee.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
              Learn more about SPCT's work
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Browse programme information or read dated activities and press coverage.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to="/media"
              className="inline-flex items-center gap-2 rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Stories &amp; Media <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
