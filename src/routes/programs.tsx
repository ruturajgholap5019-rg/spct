import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import {
  courseList,
  filterCourses,
  type CourseCategory,
  type CourseEligibility,
} from "@/data/courses";
import { programsList } from "@/data/programs";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [{ title: "Programs & Courses | Shankarrao Patil Charitable Trust" }],
  }),
  component: ProgramsPage,
});

const categoryTabs: { id: CourseCategory; label: string }[] = [
  { id: "all", label: "All Categories" },
  { id: "fashion", label: "Fashion & Women" },
  { id: "it", label: "IT & Accounting" },
  { id: "govt", label: "Govt. / DDU-GKY" },
];

const eligibilityTabs: { id: CourseEligibility; label: string }[] = [
  { id: "all", label: "All Qualifications" },
  { id: "school", label: "5th–10th Pass" },
  { id: "higher", label: "12th Pass & Above" },
];

function ProgramsPage() {
  const [category, setCategory] = useState<CourseCategory>("all");
  const [eligibility, setEligibility] = useState<CourseEligibility>("all");

  const visibleCourses = filterCourses(category, eligibility);

  return (
    <PageLayout>
      <PageHero
        eyebrow="Programs & Courses"
        title="Practical pathways from rural classrooms to self-reliance"
        description="Explore SPCT’s field initiatives—from Kopivarchi Shala and women’s fashion training to DDU-GKY batches and SPCT Arogya Kendra."
      >
        <a
          href="#courses"
          className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
        >
          Browse {courseList.length} Courses <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
        <Link
          to="/csr"
          className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
        >
          Partner via CSR
        </Link>
      </PageHero>

      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Problem &amp; Solution</p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-serif text-lg font-semibold text-brand-navy">1. Listen to rural families</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Identify barriers in Indapur block: youth unemployment, women needing local livelihoods, and migrant sugarcane workers’ children missing school.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-serif text-lg font-semibold text-brand-navy">2. Deliver practical support</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Run subsidized fashion, tailoring, IT, and DDU-GKY batches alongside Kopivarchi Shala study centers, hostel care, and Arogya Kendra clinics.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="font-serif text-lg font-semibold text-brand-navy">3. Connect to livelihoods</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Support employment via SPCT GAJAB and guide women toward micro-enterprises and government beneficiary schemes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
          {programsList.map((program) => (
            <article
              key={program.id}
              id={program.id}
              className="scroll-mt-24 grid items-center gap-8 rounded-[1.75rem] border border-border bg-surface p-6 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-8"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">{program.eyebrow}</p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">{program.title}</h2>
                <p className="mt-3 text-base leading-7 text-muted-foreground">{program.summary}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {program.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground/85">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand-navy" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-l-2 border-brand-crimson pl-3 text-sm text-muted-foreground">
                  <span className="font-semibold text-brand-navy">For: </span>
                  {program.audience}
                </p>
                <div className="mt-6">
                  <Link
                    to={program.primaryAction.to}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
                  >
                    {program.primaryAction.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <img
                src={program.image}
                alt={program.imageAlt}
                className="aspect-[4/3] w-full rounded-[1.25rem] object-cover"
                loading="lazy"
              />
            </article>
          ))}
        </div>
      </section>

      <section id="courses" className="scroll-mt-24 bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Course Directory</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
              Fashion, Women Empowerment, IT &amp; Govt. Courses
            </h2>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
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
            <div role="group" aria-label="Filter by qualification" className="flex flex-wrap gap-2">
              {eligibilityTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={eligibility === tab.id}
                  onClick={() => setEligibility(tab.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    eligibility === tab.id
                      ? "border-brand-crimson bg-brand-crimson text-primary-foreground"
                      : "border-border bg-surface text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => (
              <article key={course.id} className="flex flex-col justify-between rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-navy">{course.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{course.note}</p>
                  <dl className="mt-4 space-y-1 text-sm">
                    <div>
                      <dt className="inline font-semibold text-brand-navy">Duration: </dt>
                      <dd className="inline text-muted-foreground">{course.duration}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-brand-navy">Eligibility: </dt>
                      <dd className="inline text-muted-foreground">{course.qualification}</dd>
                    </div>
                  </dl>
                </div>
                <a
                  href={trustInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand-crimson px-4 py-2 text-sm font-bold text-primary-foreground"
                >
                  Enquire on WhatsApp <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
