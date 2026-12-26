import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Mail, Phone } from "lucide-react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import {
  getProgrammeDetail,
  programmeGroups,
} from "@/data/programme-content";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/programs/$slug")({
  head: () => ({
    meta: [{ title: "Programme Details | Shankarrao Patil Charitable Trust" }],
  }),
  component: ProgrammeDetailPage,
});

function ProgrammeDetailPage() {
  const { slug } = Route.useParams();
  const programme = getProgrammeDetail(slug);
  const group = programme
    ? programmeGroups.find((item) => item.id === programme.group)
    : undefined;

  if (!programme || !group) {
    return (
      <PageLayout>
        <PageHero
          eyebrow="Programme information"
          title="This programme page is not available"
          description="The requested programme could not be found. Browse the programme areas to see the available information."
        >
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Our Work
          </Link>
        </PageHero>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHero
        eyebrow={group.title}
        title={programme.title}
        description={programme.introduction}
      >
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All programme areas
        </Link>
      </PageHero>

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:px-8">
          <div className="space-y-8">
            {programme.sections.map((section) => (
              <article key={section.heading} className="border-b border-border pb-7 last:border-0">
                <h2 className="font-serif text-2xl font-semibold text-brand-navy">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-8 text-muted-foreground">
                  {section.body}
                </p>
              </article>
            ))}
          </div>

          <aside className="space-y-5">
            <div className="rounded-[1.5rem] border border-border bg-surface p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Intended audience
              </p>
              <p className="mt-3 text-sm leading-6 text-brand-navy">{programme.audience}</p>
            </div>

            <div className="rounded-[1.5rem] border border-brand-crimson/20 bg-mist p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Programme information
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {programme.verificationNote}
              </p>
            </div>

            <div className="rounded-[1.5rem] bg-brand-navy p-6 text-primary-foreground">
              <h2 className="font-serif text-xl font-semibold">Ask the Trust</h2>
              <p className="mt-2 text-sm leading-6 text-primary-foreground/75">
                Contact SPCT to confirm current availability, schedules and eligibility.
              </p>
              <a
                href={`tel:${trustInfo.phone}`}
                className="mt-4 flex items-center gap-2 text-sm font-bold"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                {trustInfo.phone}
              </a>
              <a
                href={`mailto:${trustInfo.email}`}
                className="mt-3 flex items-center gap-2 text-sm font-bold"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                Email SPCT
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border bg-mist">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-brand-navy">
              Explore related work
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Browse other programme areas and documented activities.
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
              className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
            >
              Stories &amp; Media
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
