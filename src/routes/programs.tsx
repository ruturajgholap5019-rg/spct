import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
} from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import { courseList } from "@/data/courses";
import { programmeGroups, type ProgrammeGroupId } from "@/data/programme-content";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Our Work | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Explore SPCT's work across education, skills, healthcare and rural community development.",
      },
    ],
  }),
  component: ProgramsPage,
});

const areaIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

const areaMedia: Record<ProgrammeGroupId, { src: string; alt: string; caption: string }> = {
  education: {
    src: "/spct-media/csr/shikshan/pic3.webp",
    alt: "Children taking part in an SPCT education activity",
    caption: "Learning and student support",
  },
  skills: {
    src: "/spct-media/home/img2.webp",
    alt: "A group photographed outside the Jawed Habib Academy",
    caption: "Vocational training and learner participation",
  },
  healthcare: {
    src: "/spct-media/csr/arogya/pic5.webp",
    alt: "A healthcare consultation at a setting displaying the SPCT banner",
    caption: "Primary healthcare consultations",
  },
  community: {
    src: "/spct-media/csr/women/pic1.webp",
    alt: "Student-created work displayed at a community exhibition",
    caption: "Creative and cultural activity",
  },
};

const areaOrder: ProgrammeGroupId[] = ["education", "skills", "healthcare", "community"];

const fieldStories = [
  {
    date: "15 FEB 2026",
    title: "Parenting, Adolescence & Tomorrow's Technology",
    description:
      "SPCT and Vidyarthi Sahayyak Samiti, Pune, jointly held a one-time workshop on adolescent psychology, exam stress, gadget use and parent-child communication.",
    publisher: "Sakal · Published 16 February 2026",
    url: "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
  },
  {
    date: "13 JUN 2025",
    title: "Health Awareness & Volunteer Workshop",
    description:
      "A workshop held at SPCT with Arogya Sandesh Pratishthan brought more than 150 volunteers into the Aarogyadoot / Aarogyatai health-awareness initiative, according to the published report.",
    publisher: "Times45 News · 13 June 2025",
    url: "https://www.times45news.in/2025/06/blog-post_42.html",
  },
  {
    date: "28 AUG 2025",
    title: "An Eco-conscious Ganeshotsav",
    description:
      "Students from SPCT's Jawed Habib and fashion-design departments created a Ganesh idol, decoration and clothing using paper materials. The festival carried a message about excessive mobile-phone use.",
    publisher: "Shivsrushti News · 28 August 2025",
    url: "https://shivsrusthi.blogspot.com/2025/08/blog-post_28.html",
  },
  {
    date: "23 DEC 2024 – 23 JAN 2025",
    title: "Mobile Health Outreach Across 51 Villages",
    description:
      "Dainik Prabhat reported that 3,545 sugarcane workers received free health examinations and treatment during a 32-day mobile-clinic initiative in the Karmayogi factory area.",
    publisher: "Dainik Prabhat · January 2025",
    url: "https://archive.dainikprabhat.com/pune-district-free-health-checkup-of-3545-sugarcane-labourers/",
  },
];

function ProgramsPage() {
  const pathname = useLocation({ select: (location) => location.pathname });

  if (pathname !== "/programs") {
    return <Outlet />;
  }

  const featuredCourses = courseList.slice(0, 6);

  return (
    <PageLayout>
      <section
        className="flex min-h-[calc(100svh-76px)] items-center border-b border-border bg-surface"
        aria-labelledby="work-title"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
              <span className="h-px w-9 bg-brand-crimson" />
              Our Work
              <span className="text-foreground/40">/</span>
              <span className="font-semibold tracking-[0.14em] text-foreground/60">
                Indapur, Maharashtra
              </span>
            </p>
            <h1
              id="work-title"
              className="mt-7 max-w-2xl font-serif text-[2.65rem] font-semibold leading-[1.06] tracking-tight text-brand-navy sm:text-5xl lg:text-[4.15rem]"
            >
              Creating opportunities for stronger communities.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-foreground sm:text-lg sm:leading-8">
              SPCT's work brings together education, practical skills, healthcare support and
              rural community initiatives to respond to the needs of people and families.
            </p>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.15em] text-foreground/60">
              Learning <span className="mx-2 text-brand-crimson">/</span>
              Opportunity <span className="mx-2 text-brand-crimson">/</span>
              Community
            </p>
          </div>

          <div className="lg:border-l lg:border-brand-navy/15 lg:pl-10 xl:pl-14">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-crimson">
                  Explore our work
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-[1.75rem]">
                  Programme pathways
                </h2>
              </div>
              <span className="pb-1 text-xs font-semibold tabular-nums tracking-[0.12em] text-foreground/50">
                01 — 04
              </span>
            </div>
            <div
              className="space-y-4 border-y border-brand-navy/20 py-3 pr-2 lg:max-h-[32rem] lg:overflow-y-auto lg:overscroll-contain"
              aria-label="Individual programme links"
              role="region"
              tabIndex={0}
            >
              {programmeGroups.map((group, index) => (
                <section
                  key={group.id}
                  className={index > 0 ? "border-t border-brand-navy/10 pt-4" : "pt-1"}
                >
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.13em] text-foreground/60">
                    {group.title}
                  </h3>
                  <div className="mt-2 grid gap-x-5 gap-y-1 sm:grid-cols-2">
                    {group.links.map((item) => (
                      <Link
                        key={item.slug}
                        to="/programs/$slug"
                        params={{ slug: item.slug }}
                        className="group flex min-h-10 items-center justify-between gap-2 border-b border-brand-navy/10 py-2 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-brand-crimson/70 transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="our-programmes"
        className="scroll-mt-20 bg-background"
        aria-label="SPCT programme areas"
      >
        {areaOrder.map((id, index) => {
          const group = programmeGroups.find((item) => item.id === id);
          if (!group) return null;
          const Icon = areaIcons[id];
          const media = areaMedia[id];
          const imageFirst = index % 2 === 0;

          return (
            <article key={group.id} id={group.id} className="scroll-mt-20 border-b border-border">
              <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:px-6 md:py-10 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-12">
                <figure className={imageFirst ? "order-1" : "order-2 lg:order-2"}>
                  <div className="overflow-hidden rounded-xl border border-border bg-mist">
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="h-[220px] w-full object-cover sm:h-[270px] lg:h-[300px]"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs text-foreground">{media.caption}</figcaption>
                </figure>

                <div className={imageFirst ? "order-2" : "order-1 lg:order-1"}>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                    Programme area <span className="text-border">/</span> 0{index + 1}
                  </div>
                  <h2 className="mt-3 max-w-xl font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl lg:text-[2.1rem]">
                    {group.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-foreground sm:text-base">
                    {group.summary}
                  </p>
                  <ul className="mt-4 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                    {group.focus.slice(0, 4).map((focus) => (
                      <li key={focus} className="flex gap-2 text-sm leading-6 text-foreground">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-crimson" />
                        {focus}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      to="/programs/area/$area"
                      params={{ area: id }}
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-navy px-5 py-2 text-sm font-bold text-primary-foreground"
                    >
                      Explore this area <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    {group.links.map((item) => (
                      <Link
                        key={item.slug}
                        to="/programs/$slug"
                        params={{ slug: item.slug }}
                        className="text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="border-b border-border bg-mist" aria-labelledby="field-journal-title">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                <span className="h-px w-7 bg-brand-crimson" />
                Notes &amp; coverage
              </p>
              <h2
                id="field-journal-title"
                className="mt-4 max-w-md font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-[2.15rem]"
              >
                Moments that bring the work to life.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-foreground">
                A selection of dated activities and public coverage from SPCT's record. These
                snapshots sit alongside the wider programme areas and offer a closer look at
                people coming together around shared concerns.
              </p>
              <Link
                to="/media"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Visit the Media archive <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div
              className="divide-y divide-border border-y border-border lg:max-h-[32rem] lg:overflow-y-auto lg:overscroll-contain lg:pr-3 lg:focus-visible:outline-none lg:focus-visible:ring-2 lg:focus-visible:ring-inset lg:focus-visible:ring-brand-navy"
              aria-label="Scrollable notes and coverage"
              role="region"
              tabIndex={0}
            >
              {fieldStories.map((story) => (
                <article key={story.url} className="grid gap-3 py-5 sm:grid-cols-[100px_1fr] sm:gap-6 sm:py-6">
                  <p className="pt-1 text-[11px] font-bold tracking-[0.13em] text-brand-crimson">
                    {story.date}
                  </p>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                      {story.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground">
                      {story.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-foreground">{story.publisher}</span>
                      <a
                        href={story.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                      >
                        Read the source <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background" aria-labelledby="courses-preview-title">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Learning opportunities
              </p>
              <h2
                id="courses-preview-title"
                className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl"
              >
                Skills to learn. Possibilities to explore.
              </h2>
            </div>
            <Link
              to="/courses/"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
            >
              View all courses <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredCourses.map((course, index) => (
              <article
                key={course.id}
                className="flex min-h-[218px] flex-col rounded-xl border border-border bg-surface p-5 sm:min-h-[230px] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-crimson">
                    {course.category === "fashion"
                      ? "Vocational skills"
                      : course.category === "it"
                        ? "Digital & workplace skills"
                        : "Skills programme"}
                  </p>
                  <span className="font-serif text-sm text-foreground/60">0{index + 1}</span>
                </div>
                <h3 className="mt-3 max-w-sm font-serif text-xl font-semibold leading-snug text-brand-navy">
                  {course.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-foreground">{course.note}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-3 text-xs leading-5 text-foreground">
                  <span><strong className="font-semibold text-brand-navy">Duration:</strong> {course.duration}</span>
                  <span><strong className="font-semibold text-brand-navy">Eligibility:</strong> {course.qualification}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-foreground">
            Course details are drawn from the existing catalogue. Please contact SPCT to confirm current batches, eligibility and admissions.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-brand-navy px-6 py-8 sm:px-9 sm:py-9 lg:px-12 lg:py-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/70">
                Stay connected
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight text-primary-foreground sm:text-3xl">
                Be part of something that makes a difference.
              </h2>
              <p className="mt-3 text-sm leading-7 text-primary-foreground/80 sm:text-base">
                Learn more about SPCT's initiatives, explore ways to collaborate or support the work.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                to="/about"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary-foreground/40 px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                About SPCT
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90"
              >
                Contact SPCT <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
