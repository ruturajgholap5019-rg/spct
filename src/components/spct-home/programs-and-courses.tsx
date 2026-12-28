import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
} from "lucide-react";

import { courseList, filterCourses, type CourseCategory } from "@/data/courses";
import {
  programmeGroups,
  type ProgrammeGroupId,
} from "@/data/programme-content";

const groupIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

const categoryFilters: { id: CourseCategory; label: string }[] = [
  { id: "all", label: "All course areas" },
  { id: "fashion", label: "Fashion & personal care" },
  { id: "it", label: "Digital & workplace skills" },
  { id: "govt", label: "Government-linked training" },
];

const categoryLabels = {
  fashion: "Fashion & personal care",
  it: "Digital & workplace skills",
  govt: "Government-linked training",
} as const;

export function ProgramExplorer() {
  const [activeId, setActiveId] = useState<ProgrammeGroupId>("education");
  const activeGroup =
    programmeGroups.find((item) => item.id === activeId) ?? programmeGroups[0];

  return (
    <section id="programs" className="bg-background" aria-labelledby="programs-title">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              What we do
            </p>
            <h2
              id="programs-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Four areas of work, one community focus
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Explore the programme areas described in SPCT’s records. Each area links to more
              detailed information, including the status of individual activities.
            </p>
          </div>
          <Link
            to="/programs"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            View Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-7">
          <div
            role="tablist"
            aria-label="SPCT programme areas"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:flex-col"
          >
            {programmeGroups.map((group, index) => {
              const Icon = groupIcons[group.id];
              const selected = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`programme-tab-${group.id}`}
                  aria-selected={selected}
                  aria-controls="programme-panel"
                  onClick={() => setActiveId(group.id)}
                  className={`group relative flex min-h-[64px] items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected
                      ? "border-brand-navy/20 bg-surface shadow-sm"
                      : "border-border bg-background hover:bg-surface"
                  }`}
                >
                  <span
                    className={`absolute bottom-3 left-0 top-3 w-1 rounded-r-full transition-colors ${
                      selected ? "bg-brand-crimson" : "bg-transparent"
                    }`}
                  />
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${
                      selected
                        ? "bg-brand-navy text-primary-foreground"
                        : "bg-secondary text-brand-navy"
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      Area 0{index + 1}
                    </span>
                    <span
                      className={`mt-0.5 block font-semibold leading-5 ${
                        selected ? "text-brand-navy" : "text-foreground"
                      }`}
                    >
                      {group.title}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      selected
                        ? "text-brand-crimson"
                        : "text-muted-foreground group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div
            id="programme-panel"
            role="tabpanel"
            aria-labelledby={`programme-tab-${activeId}`}
            tabIndex={0}
            className="min-w-0 rounded-[1.7rem] border border-border bg-surface p-5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-7 lg:p-8"
          >
            <div key={activeGroup.id} className="animate-panel-in">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Programme Area 0{programmeGroups.findIndex((item) => item.id === activeId) + 1}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
                {activeGroup.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                {activeGroup.summary}
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {activeGroup.focus.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-xl bg-background px-4 py-3 text-sm leading-6 text-foreground/80">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-crimson" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-5">
                {activeGroup.links.map((item) => (
                  <Link
                    key={item.slug}
                    to="/programs/$slug"
                    params={{ slug: item.slug }}
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CourseFinder() {
  const [category, setCategory] = useState<CourseCategory>("all");
  const visibleCourses = filterCourses(category).slice(0, 6);

  return (
    <section id="courses" className="border-y border-border bg-mist" aria-labelledby="courses-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-22">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Learning opportunities
            </p>
            <h2
              id="courses-title"
              className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Explore course areas
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Browse the course information recorded by SPCT. Availability, eligibility, duration
              and fees should be confirmed with the Trust before applying.
            </p>
          </div>
          <div
            role="group"
            aria-label="Filter course areas by category"
            className="flex flex-wrap gap-2"
          >
            {categoryFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
                className={`min-h-10 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  category === item.id
                    ? "border-brand-navy bg-brand-navy text-primary-foreground"
                    : "border-brand-navy/15 bg-background text-brand-navy hover:border-brand-navy/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5">
          {visibleCourses.map((course) => (
            <article
              key={course.id}
              className="flex min-h-[280px] w-[min(86vw,340px)] shrink-0 snap-start flex-col justify-between rounded-[1.35rem] border border-brand-navy/10 bg-background p-6 shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-brand-navy/25 hover:shadow-lg sm:w-[320px] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-crimson">
                  {categoryLabels[course.category]}
                </p>
                <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-brand-navy">
                  {course.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {course.note}
                </p>
              </div>
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs leading-5 text-muted-foreground">
                  Confirm current batch details with SPCT.
                </p>
                <Link
                  to="/courses/$courseId"
                  params={{ courseId: course.id }}
                  className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Course information <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Course availability and terms vary by batch. Please confirm the latest details before applying.
          </p>
          <Link
            to="/programs"
            hash="course-directory"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Explore all {courseList.length} course areas{" "}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
