import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  Droplets,
  GraduationCap,
  HeartPulse,
  Laptop,
  Scissors,
  Sparkles,
  Sprout,
  UsersRound,
} from "lucide-react";

import { courseList, filterCourses, type CourseCategory } from "@/data/courses";
import { programsList, type ProgramId } from "@/data/programs";

const iconMap: Record<ProgramId, typeof GraduationCap> = {
  skills: GraduationCap,
  women: Scissors,
  kopivarchi: Sprout,
  education: BookOpenCheck,
  health: HeartPulse,
  community: Droplets,
};

const categoryFilters: { id: CourseCategory; label: string }[] = [
  { id: "all", label: "All Courses" },
  { id: "fashion", label: "Fashion & Women" },
  { id: "it", label: "Computer & Tally" },
  { id: "govt", label: "Govt. / DDU-GKY" },
];

export function ProgramExplorer() {
  const [activeId, setActiveId] = useState<ProgramId>("skills");
  const activeProgram =
    programsList.find((item) => item.id === activeId) ?? programsList[0];

  return (
    <section id="programs" className="bg-background" aria-labelledby="programs-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">What we do</p>
            <h2 id="programs-title" className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Rural outreach, skills, and care working together
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              From Kopivarchi Shala for migrant children to fashion and IT training for youth and women, explore how SPCT serves Indapur.
            </p>
          </div>
          <Link
            to="/programs"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
          >
            View all programs <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-8">
          <div role="tablist" aria-label="SPCT programs" className="flex flex-col gap-2">
            {programsList.map((program, index) => {
              const Icon = iconMap[program.id] ?? UsersRound;
              const selected = program.id === activeId;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  id={`program-tab-${program.id}`}
                  aria-selected={selected}
                  aria-controls="program-panel"
                  onClick={() => setActiveId(program.id)}
                  className={`group relative flex min-h-[68px] items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected
                      ? "border-brand-navy/20 bg-surface shadow-sm"
                      : "border-transparent bg-transparent hover:-translate-y-0.5 hover:border-border hover:bg-surface"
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
                        : "bg-secondary text-brand-navy group-hover:bg-brand-navy group-hover:text-primary-foreground"
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      0{index + 1}
                    </span>
                    <span className={`mt-0.5 block font-semibold leading-5 ${selected ? "text-brand-navy" : "text-foreground"}`}>
                      {program.navLabel}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      selected ? "translate-x-0 text-brand-crimson" : "-translate-x-1 text-muted-foreground group-hover:translate-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div
            id="program-panel"
            role="tabpanel"
            aria-labelledby={`program-tab-${activeId}`}
            tabIndex={0}
            className="min-w-0 rounded-[1.7rem] border border-border bg-surface p-4 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6 lg:p-7"
          >
            <div key={activeProgram.id} className="grid items-center gap-7 animate-panel-in lg:grid-cols-[1.02fr_0.98fr]">
              <div className="py-1">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">{activeProgram.eyebrow}</p>
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
                  {activeProgram.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-muted-foreground">{activeProgram.summary}</p>
                <div className="mt-6">
                  <p className="text-sm font-bold text-brand-navy">Key highlights</p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {activeProgram.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-sm leading-6 text-foreground/80">
                        <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand-navy" /> {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 border-l-2 border-brand-crimson pl-3 text-sm leading-6 text-muted-foreground">
                  <span className="font-semibold text-brand-navy">For: </span>
                  {activeProgram.audience}
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    to="/programs"
                    hash={activeProgram.id}
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
                  >
                    Read program details <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <figure className="relative min-w-0 overflow-hidden rounded-[1.35rem] bg-mist">
                <img
                  src={activeProgram.image}
                  alt={activeProgram.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-brand-navy backdrop-blur-sm">
                  {activeProgram.navLabel}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CourseIcon({ category }: { category: string }) {
  if (category === "fashion") return <Scissors aria-hidden="true" className="h-5 w-5" />;
  if (category === "govt") return <BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />;
  if (category === "it") return <Laptop aria-hidden="true" className="h-5 w-5" />;
  return <BookOpen aria-hidden="true" className="h-5 w-5" />;
}

export function CourseFinder() {
  const [category, setCategory] = useState<CourseCategory>("all");
  const visibleCourses = filterCourses(category);

  return (
    <section id="courses" className="border-y border-border bg-mist" aria-labelledby="courses-title">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Course quick-finder</p>
            <h2 id="courses-title" className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Skill, fashion &amp; career courses
            </h2>
          </div>
          <div role="group" aria-label="Filter courses by category" className="flex flex-wrap gap-2">
            {categoryFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  category === item.id
                    ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-sm"
                    : "border-brand-navy/15 bg-surface text-brand-navy hover:border-brand-navy/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {visibleCourses.map((course) => (
            <article
              key={course.id}
              className="flex w-[275px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:w-[295px]"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary text-brand-navy">
                    <CourseIcon category={course.category} />
                  </span>
                  <h3 className="line-clamp-2 font-serif text-base font-semibold leading-snug text-brand-navy">
                    {course.title}
                  </h3>
                </div>
                <p className="mt-3 line-clamp-2 text-xs leading-5 text-muted-foreground">{course.note}</p>
              </div>

              <div className="mt-4 border-t border-border pt-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-foreground">{course.duration}</span>
                  <span className="truncate text-muted-foreground">{course.qualification}</span>
                </div>
                <a
                  href="https://wa.me/917057633555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-crimson px-4 py-2 text-xs font-bold text-primary-foreground transition duration-200 hover:opacity-95"
                  aria-label={`Enquire on WhatsApp about ${course.title}`}
                >
                  Enquire <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-navy" />
            Scroll horizontally to browse courses · Confirm batch dates with SPCT.
          </p>
          <Link
            to="/programs"
            hash="courses"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson"
          >
            See all {courseList.length} courses <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
