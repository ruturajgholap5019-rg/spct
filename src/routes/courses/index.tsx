import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { courseList, filterCourses, type CourseCategory } from "@/data/courses";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Course Directory | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Browse course areas listed in Shankarrao Patil Charitable Trust's existing course catalogue and contact the Trust for current batch information.",
      },
    ],
  }),
  component: CourseDirectoryPage,
});

const filters: { id: CourseCategory; label: string }[] = [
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

function CourseDirectoryPage() {
  const [category, setCategory] = useState<CourseCategory>("all");
  const [query, setQuery] = useState("");
  const filteredCourses = filterCourses(category).filter((course) => {
    const searchText = `${course.title} ${course.note}`.toLocaleLowerCase();
    return searchText.includes(query.trim().toLocaleLowerCase());
  });

  return (
    <PageLayout>
      <PageHero
        eyebrow="Our Work · Course Directory"
        title="Explore learning and skill-development areas."
        description="Browse course titles and learning areas listed in SPCT's existing course catalogue. The directory is an overview of recorded course information—not confirmation that admissions are currently open."
      >
        <Link
          to="/programs"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
        >
          <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-180" /> Back to Our Work
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
        >
          Ask about courses
        </Link>
      </PageHero>

      <section id="course-directory" className="scroll-mt-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Course catalogue
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                Find a course area.
              </h2>
              <p className="mt-3 text-base leading-7 text-foreground">
                Search by course name or choose a category. Open a course page to see its recorded
                description and the information to confirm with SPCT.
              </p>
            </div>

            <label className="relative block w-full lg:max-w-sm">
              <span className="sr-only">Search courses</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
                placeholder="Search course names"
                className="min-h-11 w-full rounded-full border border-input bg-surface py-2.5 pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/15"
              />
            </label>
          </div>

          <div
            className="mt-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter courses by category"
          >
            {filters.map((filter) => {
              const active = category === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(filter.id)}
                  className={
                    active
                      ? "min-h-10 rounded-full border border-brand-navy bg-brand-navy px-4 py-2 text-sm font-bold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      : "min-h-10 rounded-full border border-brand-navy/20 bg-surface px-4 py-2 text-sm font-bold text-brand-navy hover:border-brand-navy/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex items-center justify-between gap-3 border-b border-border pb-3">
            <p className="text-sm font-semibold text-brand-navy" aria-live="polite">
              {filteredCourses.length} {filteredCourses.length === 1 ? "course area" : "course areas"}
            </p>
            {(query || category !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
                className="text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredCourses.length > 0 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <article
                  key={course.id}
                  className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 sm:p-6"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.13em] text-brand-crimson">
                    {categoryLabels[course.category]}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-brand-navy">
                    {course.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-foreground">
                    {course.note}
                  </p>
                  <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-foreground">
                    Listed in SPCT's existing course catalogue. Ask the Trust to confirm whether
                    this course is currently available.
                  </p>
                  <Link
                    to="/courses/$courseId"
                    params={{ courseId: course.id }}
                    className="mt-4 inline-flex min-h-10 w-fit items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Course information <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-border bg-mist px-6 py-10 text-center">
              <h3 className="font-serif text-xl font-semibold text-brand-navy">
                No matching course areas.
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground">
                Try a different search term or clear the selected filters.
              </p>
            </div>
          )}

          <div className="mt-10 rounded-xl border border-border bg-mist p-5 sm:p-6">
            <h3 className="font-serif text-xl font-semibold text-brand-navy">
              Need current admission information?
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-foreground">
              Course batches, eligibility, duration, fees or subsidy, delivery mode and certification
              can vary. Please contact SPCT to confirm the latest details before making an application.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Contact SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
