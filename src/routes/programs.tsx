import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
} from "lucide-react";
import { useState } from "react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { courseList, filterCourses, type CourseCategory } from "@/data/courses";
import { programmeGroups } from "@/data/programme-content";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Our Work | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Explore SPCT's programme areas in education, skills and livelihoods, healthcare, and rural community development in and around Indapur.",
      },
    ],
  }),
  component: ProgramsPage,
});

const categoryTabs: { id: CourseCategory; label: string }[] = [
  { id: "all", label: "All course areas" },
  { id: "fashion", label: "Fashion & personal care" },
  { id: "it", label: "Digital & workplace skills" },
  { id: "govt", label: "Government-linked training" },
];

const categoryLabels: Record<Exclude<CourseCategory, "all">, string> = {
  fashion: "Fashion & personal care",
  it: "Digital & workplace skills",
  govt: "Government-linked training",
};

const groupIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

function ProgramsPage() {
  const [category, setCategory] = useState<CourseCategory>("all");
  const visibleCourses = filterCourses(category, "all");

  return (
    <PageLayout>
      <PageHero
        eyebrow="Our Work"
        title="Practical support across education, skills, health and community life"
        description="Explore the programme areas and initiatives described in SPCT's records. Each programme page explains its purpose and identifies details that should be confirmed with the Trust."
      >
        <a
          href="#course-directory"
          className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
        >
          Explore course areas <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
        >
          Contact SPCT
        </Link>
      </PageHero>

      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Programme Areas
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
              Four connected areas of community support
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              This structure brings the Trust's recorded programmes together by purpose. It does not
              mean that every activity or service listed is currently operating.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {programmeGroups.map((group) => {
              const Icon = groupIcons[group.id];
              return (
                <article
                  key={group.id}
                  id={group.id}
                  className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mist text-brand-navy">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-brand-navy">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {group.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 grid gap-2 border-t border-border pt-4 sm:grid-cols-2">
                    {group.focus.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-foreground/85">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-crimson" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.links.map((item) => (
                      <Link
                        key={item.slug}
                        to="/programs/$slug"
                        params={{ slug: item.slug }}
                        className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-4 py-2 text-sm font-bold text-primary-foreground transition hover:bg-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {item.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="course-directory" className="scroll-mt-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Course Directory
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
              Course areas recorded by SPCT
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              The course catalogue includes the learning areas below. Batch availability, eligibility,
              duration, fees and certification can change; please confirm these details with the Trust
              before applying.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter course areas"
            className="mt-6 flex flex-wrap gap-2"
          >
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={category === tab.id}
                onClick={() => setCategory(tab.id)}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                  category === tab.id
                    ? "border-brand-navy bg-brand-navy text-primary-foreground"
                    : "border-brand-navy/15 bg-surface text-brand-navy"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-brand-crimson">
                  {categoryLabels[course.category]}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-brand-navy">
                  {course.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                  {course.note}
                </p>
                <p className="mt-4 text-xs font-semibold text-muted-foreground">
                  Confirm current batch details with SPCT
                </p>
                <Link
                  to="/courses/$courseId"
                  params={{ courseId: course.id }}
                  className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-brand-navy/20 px-4 py-2 text-sm font-bold text-brand-navy transition hover:border-brand-crimson hover:text-brand-crimson"
                >
                  Course information <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-[1.5rem] bg-brand-navy px-6 py-8 text-primary-foreground sm:px-8">
            <h2 className="font-serif text-2xl font-semibold">Need information about a programme?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-primary-foreground/75">
              Contact the Trust to confirm the latest programme schedule, service availability or
              course admission details.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`tel:${trustInfo.phone}`}
                className="inline-flex items-center rounded-full bg-primary-foreground px-5 py-2.5 text-sm font-bold text-brand-navy"
              >
                Call SPCT
              </a>
              <a
                href={`mailto:${trustInfo.email}`}
                className="inline-flex items-center rounded-full border border-primary-foreground/30 px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                Email SPCT
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
