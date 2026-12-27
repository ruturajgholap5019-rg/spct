import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartHandshake,
  HeartPulse,
  Sprout,
  Users,
} from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import {
  programmeGroups,
  type ProgrammeGroupId,
} from "@/data/programme-content";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Our Work | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Explore the programme areas, initiatives and course information recorded by Shankarrao Patil Charitable Trust in Indapur, Maharashtra.",
      },
    ],
  }),
  component: ProgramsPage,
});

const groupIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

const initiativeSummaries: Record<string, string> = {
  "kopivarchi-shala":
    "Learning support described for children in seasonal sugarcane-worker settlements.",
  "student-support":
    "Educational assistance and Earn-and-Learn support recorded for students facing financial hardship.",
  "women-skills":
    "Vocational and practical learning recorded across tailoring, fashion, personal care and digital skills.",
  healthcare:
    "Primary healthcare and rural outreach described in SPCT's programme records.",
  community:
    "Farmer awareness and community initiatives included in the Trust's programme material.",
};

const groupVisuals: Record<
  ProgrammeGroupId,
  { image?: string; alt?: string; caption?: string }
> = {
  education: {
    image: "/spct-media/csr/shikshan/pic3.webp",
    alt: "SPCT archive collage showing a learning activity and student recognition",
    caption: "Education and student-support archive",
  },
  skills: {
    image: "/spct-media/csr/shikshan/pic2.webp",
    alt: "SPCT archive collage showing a computer-learning room and learner gathering",
    caption: "Computer-learning archive",
  },
  healthcare: {
    image: "/spct-media/csr/arogya/pic5.webp",
    alt: "SPCT archive collage showing medical check-up activity",
    caption: "Healthcare activity archive",
  },
  community: {},
};

const audienceLinks = [
  {
    title: "Families and students",
    description:
      "Find information about education, student assistance and support described in the Trust's programme records.",
    to: "/contact" as const,
    label: "Ask about support",
  },
  {
    title: "Learners and job seekers",
    description:
      "Explore course areas and ask the Trust about current batches, eligibility and course details.",
    to: "/courses/" as const,
    label: "Explore courses",
  },
  {
    title: "Donors and organisations",
    description:
      "Discuss how you may support documented work or explore a potential CSR conversation with SPCT.",
    to: "/csr" as const,
    label: "Explore collaboration",
  },
];

function ProgramsPage() {
  const [activeArea, setActiveArea] = useState<ProgrammeGroupId>("education");
  const selectedGroup =
    programmeGroups.find((group) => group.id === activeArea) ?? programmeGroups[0];
  const SelectedIcon = groupIcons[selectedGroup.id];
  const selectedVisual = groupVisuals[selectedGroup.id];
  const selectedDetails = selectedGroup.links.map((item) => ({
    ...item,
    summary: initiativeSummaries[item.slug] ?? "Read the programme information recorded by SPCT.",
  }));

  return (
    <PageLayout>
      <section className="border-b border-border bg-surface" aria-labelledby="work-title">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:gap-12 lg:px-8 lg:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Our Work <span aria-hidden="true">·</span> Indapur, Maharashtra
            </p>
            <h1
              id="work-title"
              className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl lg:text-[3.25rem]"
            >
              Creating opportunities. Supporting communities.
            </h1>
            <p className="mt-5 text-base leading-8 text-foreground sm:text-lg">
              Shankarrao Patil Charitable Trust's programme records bring together work in
              education, skills and livelihoods, healthcare, and rural community development.
              Explore these areas to understand the initiatives described by the Trust and find
              the right information for your next step.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#programme-explorer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                Explore programme areas <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                to="/courses/"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-navy/20 bg-background px-5 py-2.5 text-sm font-bold text-brand-navy"
              >
                Explore courses
              </Link>
            </div>
          </div>

          <aside className="rounded-2xl border border-border bg-mist p-6 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Four connected areas
            </p>
            <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
              A range of work shaped around rural community needs.
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {programmeGroups.map((group) => {
                const Icon = groupIcons[group.id];

                return (
                  <a
                    key={group.id}
                    href="#programme-explorer"
                    onClick={() => setActiveArea(group.id)}
                    className="flex min-h-[88px] items-start gap-3 rounded-xl border border-border bg-surface p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                    <span className="text-sm font-semibold leading-5 text-brand-navy">
                      {group.title}
                    </span>
                  </a>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      <section
        id="programme-explorer"
        className="scroll-mt-24 border-b border-border bg-background"
        aria-labelledby="programme-explorer-title"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Explore by area
            </p>
            <h2
              id="programme-explorer-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Find the work most relevant to you.
            </h2>
            <p className="mt-3 text-base leading-7 text-foreground">
              Choose an area to see its focus, recorded initiatives and related information.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Select a programme area">
            {programmeGroups.map((group) => {
              const Icon = groupIcons[group.id];
              const isSelected = activeArea === group.id;

              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveArea(group.id)}
                  className={
                    isSelected
                      ? "inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy bg-brand-navy px-4 py-2.5 text-sm font-bold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      : "inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-4 py-2.5 text-sm font-bold text-brand-navy hover:border-brand-navy/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  }
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {group.title}
                </button>
              );
            })}
          </div>

          <div
            className="mt-5 grid gap-6 rounded-2xl border border-border bg-surface p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.82fr)] lg:gap-9"
            aria-live="polite"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-brand-navy">
                  <SelectedIcon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                    Programme area
                  </p>
                  <h3 className="font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
                    {selectedGroup.title}
                  </h3>
                </div>
              </div>
              <p className="mt-5 text-base leading-7 text-foreground">
                {selectedGroup.summary}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-bold text-brand-navy">Focus areas</h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selectedGroup.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-foreground">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-crimson" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedDetails.length > 0 && (
                <div className="mt-6 border-t border-border pt-5">
                  <h4 className="text-sm font-bold text-brand-navy">Explore recorded initiatives</h4>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
                    {selectedDetails.map((item) => (
                      <Link
                        key={item.slug}
                        to="/programs/$slug"
                        params={{ slug: item.slug }}
                        className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {item.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex min-h-[210px] flex-col justify-center overflow-hidden rounded-xl border border-border bg-mist">
              {selectedVisual.image ? (
                <>
                  <img
                    src={selectedVisual.image}
                    alt={selectedVisual.alt ?? ""}
                    className="max-h-[300px] w-full bg-background object-contain"
                    loading="lazy"
                  />
                  {selectedVisual.caption ? (
                    <p className="border-t border-border px-4 py-2.5 text-xs font-semibold text-foreground">
                      {selectedVisual.caption}
                    </p>
                  ) : null}
                </>
              ) : (
                <div className="flex min-h-[210px] flex-col items-center justify-center px-6 py-8 text-center">
                  <SelectedIcon aria-hidden="true" className="h-9 w-9 text-brand-crimson" />
                  <h4 className="mt-4 font-serif text-xl font-semibold text-brand-navy">
                    {selectedGroup.title}
                  </h4>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-foreground">
                    Explore the documented focus areas and related initiatives.
                  </p>
                </div>
              )}
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-foreground">
            This overview organises initiatives described in SPCT's programme records. It does not
            mean that every activity or service is currently operating. Contact the Trust to confirm
            the latest status.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-mist" aria-labelledby="initiatives-title">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Programme information
            </p>
            <h2
              id="initiatives-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Explore individual initiatives.
            </h2>
            <p className="mt-3 text-base leading-7 text-foreground">
              Read about the purpose and background of the initiatives recorded by SPCT. Current
              schedules, eligibility and service availability should be confirmed with the Trust.
            </p>
          </div>

          <div className="mt-7 grid gap-3 md:grid-cols-2">
            {programmeGroups.flatMap((group) =>
              group.links.map((item) => {
                const detail = programmeDetails.find((programme) => programme.slug === item.slug);

                return (
                  <Link
                    key={item.slug}
                    to="/programs/$slug"
                    params={{ slug: item.slug }}
                    className="group flex min-h-[132px] items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">
                        {group.title}
                      </span>
                      <span className="mt-2 block font-serif text-xl font-semibold text-brand-navy">
                        {item.label}
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-foreground">
                        {initiativeSummaries[item.slug] ?? "Read the programme information recorded by SPCT."}
                      </span>
                    </span>
                    <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-navy" />
                  </Link>
                );
              }),
            )}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background" aria-labelledby="courses-intro-title">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Learning opportunities
            </p>
            <h2
              id="courses-intro-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Explore courses and skill-training areas.
            </h2>
            <p className="mt-3 text-base leading-7 text-foreground">
              SPCT's existing course catalogue covers fashion and personal care, digital and
              workplace skills, and government-linked training references. Course availability,
              eligibility, duration, fees and certification vary and must be confirmed before applying.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold text-brand-navy">
              <span className="rounded-full border border-border bg-surface px-3 py-2">Fashion &amp; personal care</span>
              <span className="rounded-full border border-border bg-surface px-3 py-2">Digital &amp; workplace skills</span>
              <span className="rounded-full border border-border bg-surface px-3 py-2">Government-linked references</span>
            </div>
          </div>
          <Link
            to="/courses/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-primary-foreground"
          >
            View course directory <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-mist" aria-labelledby="next-steps-title">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Take the next step
            </p>
            <h2
              id="next-steps-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              How would you like to connect with SPCT?
            </h2>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {audienceLinks.map((item, index) => {
              const Icon = index === 0 ? Users : index === 1 ? BookOpen : HeartHandshake;

              return (
                <article key={item.title} className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 sm:p-6">
                  <Icon aria-hidden="true" className="h-6 w-6 text-brand-crimson" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-foreground">
                    {item.description}
                  </p>
                  <Link
                    to={item.to}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-brand-navy">
                Support community work in and around Indapur.
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground">
                Speak with SPCT about contribution options and confirm current payment details
                directly with the Trust.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/media"
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-brand-navy/20 px-4 py-2 text-sm font-bold text-brand-navy"
              >
                Stories &amp; Media
              </Link>
              <Link
                to="/donate"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                Support SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <p className="mt-4 text-xs leading-5 text-foreground">
            For programme enquiries, contact SPCT at {trustInfo.phone} or {trustInfo.email}.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
