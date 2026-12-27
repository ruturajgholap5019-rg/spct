import { createFileRoute, Link } from "@tanstack/react-router";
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
    src: "/spct-media/csr/women/pic2.webp",
    alt: "Participants at an SPCT skills and training activity",
    caption: "Skills and livelihood learning",
  },
  healthcare: {
    src: "/spct-media/csr/arogya/pic3.webp",
    alt: "Healthcare outreach activity from SPCT's archive",
    caption: "Healthcare outreach",
  },
  community: {
    src: "/spct-media/home/pic1.webp",
    alt: "Group photograph from an SPCT community activity archive",
    caption: "Community participation",
  },
};

const areaOrder: ProgrammeGroupId[] = ["education", "skills", "healthcare", "community"];

const fieldStories = [
  {
    date: "15 FEB 2026",
    title: "Successful Parenting & Tomorrow's Technology",
    description:
      "SPCT and Vidyarthi Sahayyak Samiti, Pune, jointly held a one-time workshop on parenting, adolescent wellbeing and the role of technology in young people's lives.",
    publisher: "Reported by Sakal · 16 February 2026",
    url: "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
  },
  {
    date: "09 DEC 2024",
    title: "Volunteer Meet",
    description:
      "A public account of a volunteer gathering hosted by SPCT, with discussion around education, healthcare, skills and community initiatives.",
    publisher: "Public post by SPCT Treasurer · December 2024",
    url: "https://www.linkedin.com/posts/tushar-ranjankar-9582872a8_communityservice-volunteermeet-socialimpact-activity-7275946567071653888-gJrG",
  },
];

function ProgramsPage() {
  const featuredCourses = courseList.slice(0, 6);

  return (
    <PageLayout>
      <section
        className="relative flex min-h-[calc(100svh-76px)] flex-col overflow-hidden border-b border-border bg-surface"
        aria-labelledby="work-title"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-9 sm:px-6 sm:py-11 lg:px-8 lg:py-12">
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.17em] text-brand-crimson">
                <span className="h-px w-8 bg-brand-crimson" />
                Our Work
              </p>
              <h1
                id="work-title"
                className="mt-5 max-w-xl font-serif text-[2.15rem] font-semibold leading-[1.13] text-brand-navy sm:text-4xl lg:text-[2.8rem]"
              >
                Opportunity grows when people are supported.
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-foreground sm:text-[1.05rem] sm:leading-8">
                SPCT brings together learning, practical skills, healthcare support and community
                initiatives. Each area responds to a different part of everyday rural life.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#our-programmes"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-navy/90"
                >
                  Explore our work <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-11 items-center rounded-full border border-brand-navy/20 px-5 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy/50"
                >
                  Connect with SPCT
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-0 hidden h-full w-px bg-brand-crimson/40 lg:block" />
              <div className="border-y border-border">
                {programmeGroups.map((group, index) => {
                  const Icon = areaIcons[group.id];
                  return (
                    <a
                      key={group.id}
                      href={`#${group.id}`}
                      className="group flex min-h-[76px] items-center gap-4 border-b border-border py-4 last:border-b-0 sm:min-h-[82px]"
                    >
                      <span className="w-7 shrink-0 font-serif text-sm text-brand-crimson">
                        0{index + 1}
                      </span>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mist text-brand-navy transition-colors group-hover:bg-brand-navy group-hover:text-primary-foreground">
                        <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-lg font-semibold leading-snug text-brand-navy sm:text-xl">
                          {group.title}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-foreground sm:text-sm">
                          {group.focus[0]}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-brand-crimson transition-transform group-hover:translate-x-1"
                      />
                    </a>
                  );
                })}
              </div>
              <p className="mt-4 text-xs leading-5 text-foreground">
                Four connected areas. A range of initiatives, learning and community support.
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-border px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-foreground/75 sm:px-6 lg:px-8">
          <span>Education · Skills · Healthcare · Community</span>
          <a href="#our-programmes" className="inline-flex items-center gap-2 text-brand-crimson">
            Discover the work <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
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
                    {group.links.slice(0, 2).map((item) => (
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
                Visit stories &amp; media <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {fieldStories.map((story, index) => (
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
