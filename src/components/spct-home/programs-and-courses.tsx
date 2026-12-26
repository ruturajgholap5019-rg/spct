import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  Code2,
  GraduationCap,
  HeartPulse,
  Laptop,
  Scissors,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { courseList, filterCourses, type CourseFilter } from "./data";

const programs = {
  skills: {
    id: "skills",
    title: "Skill & Vocational Training",
    eyebrow: "Pillar 01 · Skills for local opportunity",
    summary:
      "Practical, confidence-building courses help students and young adults prepare for work, further learning and self-reliance.",
    audience: "Students and young adults looking for accessible, livelihood-linked skills.",
    highlights: ["Tally Prime & Accounting", "Hardware & Networking", "Fashion Design", "Robotics, AI & Government batches"],
    image: "/spct-learning-illustration.jpg",
    imageAlt: "Illustrative vocational classroom with learners practicing computer and design skills",
    action: "Find a course",
    href: "#courses",
  },
  hostel: {
    id: "hostel",
    title: "Akshay Shikshan & Hostel",
    eyebrow: "Pillar 02 · A place to learn and belong",
    summary:
      "Education support is paired with a safe stay and the everyday essentials that help students keep going.",
    audience: "Students who need financial, residential and day-to-day support to continue their education.",
    highlights: ["Fee sponsorships", "Earn-and-learn stay and meals", "Water purification", "Cricket, badminton, carrom & chess"],
    image: "/spct-hostel-illustration.jpg",
    imageAlt: "Illustrative student hostel common area with chess and sports facilities",
    action: "Ask about student support",
    href: "https://wa.me/917057633555",
  },
  health: {
    id: "health",
    title: "SPCT Arogya Kendra",
    eyebrow: "Pillar 03 · Community health and care",
    summary:
      "Primary healthcare and practical assistance help bring care closer to people and workers who need it.",
    audience: "Local families, sugarcane workers and patients seeking medical support.",
    highlights: ["Primary healthcare", "Mobile clinics for sugarcane workers", "Patient medical aid", "Community-first care"],
    image: "/spct-health-illustration.jpg",
    imageAlt: "Illustrative community health worker speaking with a patient in a clinic",
    action: "Contact the Trust",
    href: "#contact",
  },
  uplift: {
    id: "uplift",
    title: "Women & Rural Upliftment",
    eyebrow: "Pillar 04 · Learning within the community",
    summary:
      "Study centers, livelihood opportunities and practical workshops bring new choices closer to rural families.",
    audience: "Women, rural students and farming families across the Indapur region.",
    highlights: ["Kopivarchi Shala study centers", "Women’s micro-enterprises", "Farmer technology workshops", "Local learning and opportunity"],
    image: "/spct-community-illustration.jpg",
    imageAlt: "Illustrative village study-center class led by women learners",
    action: "Explore community programs",
    href: "#contact",
  },
} as const;

type ProgramId = keyof typeof programs;

const programOrder: { id: ProgramId; icon: typeof GraduationCap }[] = [
  { id: "skills", icon: GraduationCap },
  { id: "hostel", icon: BookOpenCheck },
  { id: "health", icon: HeartPulse },
  { id: "uplift", icon: UsersRound },
];

const filters: { id: CourseFilter; label: string }[] = [
  { id: "all", label: "All Courses" },
  { id: "school", label: "5th–10th Pass" },
  { id: "higher", label: "12th Pass & Above" },
];

export function ProgramExplorer() {
  const [activeId, setActiveId] = useState<ProgramId>("skills");
  const activeProgram = programs[activeId];

  return (
    <section id="programs" className="bg-background" aria-labelledby="programs-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Four connected pillars</p>
          <h2 id="programs-title" className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
            Opportunity grows when support works together
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Explore how learning, wellbeing and community-led action come together through SPCT.
          </p>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
          <div role="tablist" aria-label="SPCT program pillars" className="flex flex-col gap-2">
            {programOrder.map(({ id, icon: Icon }, index) => {
              const program = programs[id];
              const selected = id === activeId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`program-tab-${id}`}
                  aria-selected={selected}
                  aria-controls="program-panel"
                  onClick={() => setActiveId(id)}
                  className={`group relative flex min-h-[72px] items-center gap-4 overflow-hidden rounded-2xl border px-4 py-3 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected ? "border-brand-navy/20 bg-surface shadow-sm" : "border-transparent bg-transparent hover:-translate-y-0.5 hover:border-border hover:bg-surface"}`}
                >
                  <span className={`absolute bottom-3 left-0 top-3 w-1 rounded-r-full transition-colors ${selected ? "bg-brand-crimson" : "bg-transparent"}`} />
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${selected ? "bg-brand-navy text-primary-foreground" : "bg-secondary text-brand-navy group-hover:bg-brand-navy group-hover:text-primary-foreground"}`}>
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Pillar 0{index + 1}</span>
                    <span className={`mt-0.5 block font-semibold leading-5 ${selected ? "text-brand-navy" : "text-foreground"}`}>{program.title}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform ${selected ? "translate-x-0 text-brand-crimson" : "-translate-x-1 text-muted-foreground group-hover:translate-x-0"}`} />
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
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">{activeProgram.title}</h3>
                <p className="mt-4 text-base leading-7 text-muted-foreground">{activeProgram.summary}</p>
                <div className="mt-6">
                  <p className="text-sm font-bold text-brand-navy">Program highlights</p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {activeProgram.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-sm leading-6 text-foreground/80">
                        <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand-navy" /> {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 border-l-2 border-brand-crimson pl-3 text-sm leading-6 text-muted-foreground">
                  <span className="font-semibold text-brand-navy">For: </span>{activeProgram.audience}
                </p>
                <a
                  href={activeProgram.href}
                  target={activeProgram.href.startsWith("https:") ? "_blank" : undefined}
                  rel={activeProgram.href.startsWith("https:") ? "noopener noreferrer" : undefined}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
                >
                  {activeProgram.action} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
              <figure className="relative min-w-0 overflow-hidden rounded-[1.35rem] bg-mist">
                <img
                  src={activeProgram.image}
                  alt={activeProgram.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-brand-navy backdrop-blur-sm">
                  Illustrative program imagery
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CourseIcon({ title }: { title: string }) {
  if (title.includes("Tally")) return <BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />;
  if (title.includes("Hardware")) return <Laptop aria-hidden="true" className="h-5 w-5" />;
  if (title.includes("Fashion")) return <Scissors aria-hidden="true" className="h-5 w-5" />;
  if (title.includes("Robotics")) return <Code2 aria-hidden="true" className="h-5 w-5" />;
  return <BookOpen aria-hidden="true" className="h-5 w-5" />;
}

export function CourseFinder() {
  const [filter, setFilter] = useState<CourseFilter>("all");
  const visibleCourses = filterCourses(filter);

  return (
    <section id="courses" className="border-y border-border bg-mist" aria-labelledby="courses-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Course quick-finder</p>
            <h2 id="courses-title" className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Find a skill course that fits your next step
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Explore practical learning options and ask the Trust about the next intake.
            </p>
          </div>
          <div role="group" aria-label="Filter courses by qualification" className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-full border px-4 py-2.5 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${filter === item.id ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-sm" : "border-brand-navy/15 bg-surface text-brand-navy hover:-translate-y-0.5 hover:border-brand-navy/40"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 divide-y divide-border overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-sm">
          {visibleCourses.map((course) => (
            <article key={course.title} className="group grid gap-4 px-4 py-5 transition duration-200 hover:-translate-y-0.5 hover:bg-surface hover:shadow-md sm:px-6 md:grid-cols-[minmax(0,1.2fr)_0.72fr_0.86fr_auto] md:items-center md:gap-5">
              <div className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-brand-navy">
                  <CourseIcon title={course.title} />
                </span>
                <span className="min-w-0">
                  <h3 className="font-semibold leading-6 text-brand-navy">{course.title}</h3>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">{course.note}</p>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pl-[52px] text-sm md:pl-0">
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Duration</span>
                  <span className="mt-1 block font-semibold text-foreground">{course.duration}</span>
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Minimum qualification</span>
                  <span className="mt-1 block font-semibold leading-5 text-foreground">{course.qualification}</span>
                </span>
              </div>
              <span className="ml-[52px] w-fit rounded-full border border-brand-navy/10 bg-secondary px-3 py-1.5 text-xs font-bold text-brand-navy md:ml-0">
                Free / Scholarship Available
              </span>
              <a
                href="https://wa.me/917057633555"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-[52px] inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-4 py-2 text-sm font-bold text-primary-foreground transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2 md:ml-0"
                aria-label={`Enquire on WhatsApp about ${course.title}`}
              >
                Enquire on WhatsApp <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-muted-foreground">
          <Sparkles aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand-navy" />
          Course length, entry criteria and scholarship availability can vary by batch. Please confirm current details with SPCT.
        </p>
      </div>
    </section>
  );
}