import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  ChevronDown,
  HeartHandshake,
  HeartPulse,
  Sprout,
  Users,
} from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import {
  programmeDetails,
  programmeGroups,
  type ProgrammeGroupId,
} from "@/data/programme-content";
import { newsItems } from "@/data/media";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Our Work | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Explore Shankarrao Patil Charitable Trust's recorded initiatives in education, skills, healthcare and rural community development in and around Indapur.",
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

const groupMedia: Record<
  ProgrammeGroupId,
  { image?: string; alt?: string; caption: string }
> = {
  education: {
    image: "/spct-media/csr/shikshan/pic3.webp",
    alt: "SPCT education archive collage showing a learning activity and student recognition",
    caption: "Education and student-support archive. Specific activity dates are being verified.",
  },
  skills: {
    image: "/spct-media/csr/women/pic2.webp",
    alt: "SPCT skills and training archive collage showing a group activity and recognition",
    caption: "Skills and training archive. Course and event details require confirmation.",
  },
  healthcare: {
    image: "/spct-media/csr/arogya/pic3.webp",
    alt: "SPCT healthcare outreach collage showing a field health check and medical outreach setting",
    caption: "Healthcare outreach archive. Original event date and service details require confirmation.",
  },
  community: {
    caption: "SPCT's programme records include farmer awareness and community initiatives. A specifically matched activity photograph is not yet available.",
  },
};

const areaNarratives: Record<ProgrammeGroupId, string> = {
  education:
    "Seasonal migration for work and financial hardship can interrupt a child's learning. SPCT's education records describe support intended to help children stay connected to study and help students continue their education.",
  skills:
    "Practical skills can widen a person's options for employment and self-employment. SPCT's course and programme records include digital, office, vocational and personal-care learning areas.",
  healthcare:
    "Access to basic healthcare can be difficult for people living and working in rural areas. SPCT's historical programme descriptions include a primary health centre and outreach for sugarcane workers and rural families.",
  community:
    "Rural development also depends on awareness, participation and access to useful knowledge. SPCT's programme material records farmer outreach, agricultural awareness and community activities.",
};

const initiativeSummaries: Record<string, string> = {
  "kopivarchi-shala":
    "Learning support described for children in the temporary settlements of seasonal sugarcane-harvesting families.",
  "student-support":
    "Educational assistance and Earn-and-Learn residential support recorded for students facing financial hardship.",
  "women-skills":
    "Vocational learning recorded across tailoring, fashion, garment-related, personal-care and practical skills.",
  healthcare:
    "Primary healthcare and rural outreach described in the Trust's healthcare programme records.",
  community:
    "Farmer awareness, agricultural outreach and community activities described in SPCT's programme material.",
};

const audienceRoutes = [
  {
    title: "Families and students",
    description:
      "Ask about education-related initiatives and the support described in SPCT's programme records.",
    action: "Enquire about support",
    to: "/contact" as const,
    icon: Users,
  },
  {
    title: "Learners and job seekers",
    description:
      "Browse the recorded course areas and ask SPCT to confirm current batches and admission details.",
    action: "Explore courses",
    to: "/courses/" as const,
    icon: BookOpen,
  },
  {
    title: "Donors and organisations",
    description:
      "Discuss possible support for documented activities or a potential CSR collaboration.",
    action: "Explore collaboration",
    to: "/csr" as const,
    icon: HeartHandshake,
  },
];

function ProgramsPage() {
  const [openArea, setOpenArea] = useState<ProgrammeGroupId | null>("education");
  const featuredActivity = newsItems[0];

  return (
    <PageLayout>
      <section className="border-b border-border bg-mist" aria-labelledby="work-title">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-11 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Our Work <span aria-hidden="true">·</span> Indapur, Maharashtra
            </p>
            <h1
              id="work-title"
              className="mt-4 font-serif text-4xl font-semibold leading-[1.08] text-brand-navy sm:text-5xl lg:text-[3.65rem]"
            >
              Work shaped around real community needs.
            </h1>
            <p className="mt-5 text-base leading-8 text-foreground sm:text-lg">
              From helping children stay connected to learning to building practical skills,
              supporting access to healthcare and encouraging rural development, SPCT's programme
              records reflect a range of work connected to the lives of people in and around
              Indapur.
            </p>
            <p className="mt-3 text-sm leading-7 text-foreground">
              Explore the initiatives, understand their purpose and find the right way to connect
              with the Trust.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#programme-explorer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                Explore the work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                to="/courses/"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
              >
                Course directory
              </Link>
            </div>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-sm">
            <img
              src="/spct-media/home/pic1.webp"
              alt="Group photograph from the Shankarrao Patil Charitable Trust activity archive"
              className="aspect-[2/1] w-full rounded-xl bg-mist object-contain"
              fetchPriority="high"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs">
              <span className="font-semibold text-brand-navy">From SPCT's activity archive</span>
              <span className="text-foreground">Indapur, Maharashtra</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        id="programme-explorer"
        className="scroll-mt-20 border-b border-border bg-background"
        aria-labelledby="programme-explorer-title"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Explore the work
              </p>
              <h2
                id="programme-explorer-title"
                className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
              >
                Each area responds to a different need.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-foreground lg:justify-self-end">
              Open an area to understand the work recorded by SPCT, see the initiatives connected
              to it and find further information. Select another area to explore a different part
              of the Trust's work.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface">
            {programmeGroups.map((group, index) => {
              const Icon = groupIcons[group.id];
              const isOpen = openArea === group.id;
              const panelId = `programme-panel-${group.id}`;
              const media = groupMedia[group.id];
              const relatedDetails = group.links.map((item) => ({
                ...item,
                detail: programmeDetails.find((programme) => programme.slug === item.slug),
              }));

              return (
                <article
                  key={group.id}
                  className={index > 0 ? "border-t border-border" : ""}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenArea((current) => (current === group.id ? null : group.id))
                      }
                      className="flex min-h-[88px] w-full items-center gap-4 px-4 py-4 text-left hover:bg-mist/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-navy sm:px-6"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-brand-navy">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-lg font-semibold leading-snug text-brand-navy sm:text-xl">
                          {group.title}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-foreground">
                          {group.summary}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-brand-navy ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </h3>

                  <div id={panelId} hidden={!isOpen}>
                    <div className="grid gap-6 border-t border-border bg-mist/50 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_0.82fr] lg:gap-9 lg:px-7 lg:py-8">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                          What this work involves
                        </p>
                        <p className="mt-3 text-base leading-7 text-foreground">
                          {areaNarratives[group.id]}
                        </p>

                        <h4 className="mt-6 text-sm font-bold text-brand-navy">
                          Focus areas in SPCT's records
                        </h4>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {group.focus.map((focus) => (
                            <li
                              key={focus}
                              className="flex items-start gap-2 text-sm leading-6 text-foreground"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-crimson"
                              />
                              <span>{focus}</span>
                            </li>
                          ))}
                        </ul>

                        {relatedDetails.length > 0 ? (
                          <div className="mt-7 border-t border-border pt-5">
                            <h4 className="text-sm font-bold text-brand-navy">
                              Explore named initiatives
                            </h4>
                            <div className="mt-3 grid gap-2 sm:grid-cols-2">
                              {relatedDetails.map((item) => (
                                <Link
                                  key={item.slug}
                                  to="/programs/$slug"
                                  params={{ slug: item.slug }}
                                  className="flex min-h-[84px] items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  <span className="min-w-0">
                                    <span className="block text-sm font-bold leading-5 text-brand-navy">
                                      {item.label}
                                    </span>
                                    <span className="mt-1 block text-xs leading-5 text-foreground">
                                      {initiativeSummaries[item.slug] ?? "Read the programme information recorded by SPCT."}
                                    </span>
                                  </span>
                                  <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4 shrink-0 text-brand-crimson"
                                  />
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>

                      <figure className="flex h-fit min-h-[220px] flex-col overflow-hidden rounded-xl border border-border bg-surface">
                        {media.image ? (
                          <img
                            src={media.image}
                            alt={media.alt ?? ""}
                            className="max-h-[310px] w-full bg-background object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex min-h-[220px] flex-1 flex-col items-center justify-center bg-background px-7 py-8 text-center">
                            <Icon aria-hidden="true" className="h-10 w-10 text-brand-crimson" />
                            <p className="mt-4 max-w-xs font-serif text-xl font-semibold text-brand-navy">
                              {group.title}
                            </p>
                            <p className="mt-2 max-w-xs text-sm leading-6 text-foreground">
                              {media.caption}
                            </p>
                          </div>
                        )}
                        {media.image ? (
                          <figcaption className="border-t border-border px-4 py-3 text-xs leading-5 text-foreground">
                            {media.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-4 max-w-4xl text-xs leading-6 text-foreground">
            These descriptions organise information available in SPCT's programme records. They
            do not confirm that every activity or service is currently operating. Please contact
            the Trust to confirm present availability, timings and eligibility.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-mist" aria-labelledby="documented-activity-title">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-11 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:px-8 lg:py-13">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              From the activity record
            </p>
            <h2
              id="documented-activity-title"
              className="mt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl"
            >
              Work is best understood through what has been done.
            </h2>
            <p className="mt-3 text-sm leading-7 text-foreground">
              Explore dated reports and documented activities in Stories &amp; Media.
            </p>
            <Link
              to="/media"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
            >
              Browse Stories &amp; Media <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <article className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">
              <span>{featuredActivity.outlet}</span>
              <span aria-hidden="true">·</span>
              <span>Event: {featuredActivity.eventDate}</span>
              <span aria-hidden="true">·</span>
              <span>Published: {featuredActivity.publicationDate}</span>
            </div>
            <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-brand-navy sm:text-2xl">
              {featuredActivity.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-foreground">
              {featuredActivity.summary}
            </p>
            <p className="mt-3 border-l-2 border-border pl-3 text-xs leading-6 text-foreground">
              {featuredActivity.contextNote}
            </p>
            <a
              href={featuredActivity.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
            >
              Read the original report <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </article>
        </div>
      </section>

      <section className="border-b border-border bg-background" aria-labelledby="course-pathway-title">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-11 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8 lg:py-13">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Learning opportunities
            </p>
            <h2
              id="course-pathway-title"
              className="mt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl"
            >
              Looking for a course or skill-training area?
            </h2>
            <p className="mt-3 text-sm leading-7 text-foreground">
              Browse the course titles recorded by SPCT across fashion and personal care, digital
              and workplace skills, and government-linked training references. Batch availability,
              eligibility, fees and certification should be confirmed before applying.
            </p>
          </div>
          <Link
            to="/courses/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-primary-foreground"
          >
            Open course directory <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-mist" aria-labelledby="next-steps-title">
        <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Connect with SPCT
            </p>
            <h2
              id="next-steps-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Find the right way to take part.
            </h2>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {audienceRoutes.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 sm:p-6"
                >
                  <Icon aria-hidden="true" className="h-6 w-6 text-brand-crimson" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-foreground">
                    {item.description}
                  </p>
                  <Link
                    to={item.to}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                  >
                    {item.action} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-brand-navy">
                Support community work in and around Indapur.
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground">
                Contact SPCT to discuss contribution options and confirm current payment details
                directly with the Trust.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-brand-navy/20 px-4 py-2 text-sm font-bold text-brand-navy"
              >
                Contact SPCT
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
            Programme enquiries: {trustInfo.phone} · {trustInfo.email}
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
