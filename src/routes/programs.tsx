import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, BriefcaseBusiness, HeartPulse, Sprout } from "lucide-react";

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
          "Explore SPCT's work in education, skills, healthcare and rural community development in and around Indapur.",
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
    src: "/spct-media/csr/women/pic4-rural.webp",
    alt: "Rural community activity from SPCT's archive",
    caption: "Rural and community initiatives",
  },
};

const areaIntros: Record<ProgrammeGroupId, string> = {
  education:
    "Learning continuity for children from seasonal-worker families, early learning initiatives and educational support for students.",
  skills:
    "Vocational, digital and workplace learning that helps women and young people build practical capabilities.",
  healthcare:
    "Primary healthcare records and outreach activities for sugarcane workers and rural families.",
  community:
    "Volunteer engagement, farmer awareness, educational gatherings and activities shaped around local needs.",
};

const areaOrder: ProgrammeGroupId[] = ["education", "skills", "healthcare", "community"];

const fieldStories = [
  {
    date: "15 FEB 2026",
    title: "Successful Parenting & Tomorrow's Technology",
    description:
      "A one-time workshop organised jointly by SPCT and Vidyarthi Sahayyak Samiti, Pune, exploring parenting, adolescent wellbeing and technology.",
    publisher: "Sakal · 16 February 2026",
    url: "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
  },
  {
    date: "09 DEC 2024",
    title: "Volunteer Meet at Indapur",
    description:
      "A gathering described by SPCT Treasurer Tushar Ranjankar, with discussion around education, healthcare, skills and local initiatives.",
    publisher: "Public post by Tushar Ranjankar · December 2024",
    url: "https://www.linkedin.com/posts/tushar-ranjankar-9582872a8_communityservice-volunteermeet-socialimpact-activity-7275946567071653888-gJrG",
  },
];

function ProgramsPage() {
  const featuredCourses = courseList.slice(0, 3);

  return (
    <PageLayout>
      <section className="border-b border-border bg-surface" aria-labelledby="work-title">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid items-end gap-7 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Our Work · Indapur, Maharashtra
              </p>
              <h1
                id="work-title"
                className="mt-3 font-serif text-3xl font-semibold leading-[1.12] text-brand-navy sm:text-4xl lg:text-[3.45rem]"
              >
                Where learning, care and opportunity meet community needs.
              </h1>
            </div>
            <div className="max-w-xl pb-1">
              <p className="text-base leading-7 text-foreground">
                SPCT's work spans education, livelihood skills, healthcare and rural development.
                Explore the four areas to see the initiatives, activities and public records behind
                that work.
              </p>
              <a
                href="#our-programmes"
                className="mt-5 inline-flex min-h-10 items-center gap-2 border-b-2 border-brand-crimson pb-1 text-sm font-bold text-brand-navy"
              >
                Explore our work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-2 border-t border-border pt-4 sm:grid-cols-4 sm:gap-4">
            {programmeGroups.map((group) => {
              const Icon = areaIcons[group.id];
              return (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="flex items-center gap-2 py-2 text-sm font-semibold text-brand-navy hover:text-brand-crimson"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>{group.title}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="our-programmes" className="scroll-mt-20 bg-background" aria-label="SPCT programme areas">
        {areaOrder.map((id, index) => {
          const group = programmeGroups.find((item) => item.id === id);
          if (!group) return null;
          const Icon = areaIcons[id];
          const media = areaMedia[id];
          const detailLinks = group.links.slice(0, 2);
          const imageFirst = index % 2 === 0;

          return (
            <article
              key={group.id}
              id={group.id}
              className="scroll-mt-20 border-b border-border"
            >
              <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-7 sm:px-6 md:py-9 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-10">
                <figure className={imageFirst ? "order-1" : "order-2 lg:order-2"}>
                  <div className="overflow-hidden rounded-xl border border-border bg-mist">
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="h-[210px] w-full object-cover sm:h-[250px] lg:h-[270px]"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs text-foreground">{media.caption}</figcaption>
                </figure>

                <div className={imageFirst ? "order-2" : "order-1 lg:order-1"}>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                    Programme area
                  </div>
                  <h2 className="mt-3 max-w-xl font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl lg:text-[2.15rem]">
                    {group.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-foreground sm:text-base">
                    {areaIntros[id]}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      to="/programs/area/$area"
                      params={{ area: id }}
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-navy px-5 py-2 text-sm font-bold text-primary-foreground"
                    >
                      Explore this area <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    {detailLinks.map((item) => (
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
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8 lg:py-11">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                From the field
              </p>
              <h2 id="field-journal-title" className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                The work is more than a programme name.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-foreground">
                Workshops, volunteer gatherings and community activities show how people come
                together around local needs. Explore selected, dated public records.
              </p>
              <Link
                to="/stories"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Explore stories &amp; media <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {fieldStories.map((story, index) => (
                <article
                  key={story.url}
                  className={index === 0 ? "rounded-xl border border-border bg-background p-5 sm:col-span-2 sm:p-6" : "rounded-xl border border-border bg-background p-5"}
                >
                  <p className="text-[11px] font-bold tracking-[0.14em] text-brand-crimson">
                    {story.date}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-brand-navy">
                    {story.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground">
                    {story.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                    <span className="text-xs text-foreground">{story.publisher}</span>
                    <a
                      href={story.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                    >
                      Read original <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background" aria-labelledby="courses-preview-title">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Learning opportunities
              </p>
              <h2 id="courses-preview-title" className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                Explore courses at SPCT.
              </h2>
            </div>
            <Link
              to="/courses/"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
            >
              View all courses <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {featuredCourses.map((course) => (
              <article key={course.id} className="rounded-xl border border-border bg-surface p-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">
                  {course.category === "fashion" ? "Vocational skills" : "Digital skills"}
                </p>
                <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-brand-navy">
                  {course.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-foreground">{course.note}</p>
              </article>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-foreground">
            Course listings reflect the existing catalogue. Contact SPCT to confirm current batches and admissions.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-surface" aria-labelledby="work-connect-title">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 id="work-connect-title" className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
              Be part of the work in Indapur.
            </h2>
            <p className="mt-1 text-sm leading-6 text-foreground">
              Connect with SPCT to learn about its initiatives, discuss a partnership or support community work.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-10 items-center rounded-full border border-brand-navy/20 bg-background px-5 py-2 text-sm font-bold text-brand-navy">
              Contact SPCT
            </Link>
            <Link to="/donate" className="inline-flex min-h-10 items-center rounded-full bg-brand-crimson px-5 py-2 text-sm font-bold text-primary-foreground">
              Donate to SPCT
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
