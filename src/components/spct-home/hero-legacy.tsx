import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, GraduationCap, HeartPulse, MapPin } from "lucide-react";

const credentials = [
  {
    icon: MapPin,
    title: "Rooted in Indapur",
    description: "Serving rural youth, women, and families across Indapur block.",
  },
  {
    icon: BookOpenCheck,
    title: "Skills & Livelihood Learning",
    description: "Vocational and practical learning areas recorded in the Trust’s course portfolio.",
  },
  {
    icon: HeartPulse,
    title: "Rural & Health Outreach",
    description: "Education and healthcare initiatives described in SPCT’s programme records.",
  },
];

const focusAreas = [
  "Education & child development",
  "Skills & livelihood learning",
  "Healthcare & medical support",
  "Rural & community development",
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-surface" aria-labelledby="hero-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] border-l border-brand-navy/5 bg-mist lg:block"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.75fr)] lg:gap-14 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-background px-4 py-1.5 text-sm font-semibold text-brand-navy">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-crimson" />
            Shankarrao Patil Charitable Trust <span className="text-muted-foreground">·</span> Indapur, Maharashtra
          </p>
          <h1
            id="hero-title"
            className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-[3.65rem]"
          >
            Education, skills and care for every family in Indapur
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-foreground/80 sm:text-lg">
            Explore SPCT’s work across education, vocational learning, healthcare and rural
            community initiatives — and find the programme or course information you need.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/programs"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition-colors hover:bg-brand-navy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              Explore Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to="/csr"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-background px-6 py-3 text-sm font-bold text-brand-navy transition-colors hover:border-brand-crimson/50 hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
            >
              Partner via CSR <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-brand-navy/10 pt-6 text-sm font-semibold text-muted-foreground">
            <a href="#programs" className="inline-flex items-center gap-2 transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <GraduationCap aria-hidden="true" className="h-4 w-4 text-brand-navy" /> Education & programmes
            </a>
            <a href="#courses" className="inline-flex items-center gap-2 transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <BookOpenCheck aria-hidden="true" className="h-4 w-4 text-brand-navy" /> Course information
            </a>
          </div>
        </div>

        <aside
          aria-label="SPCT areas of work"
          className="relative rounded-[1.75rem] border border-brand-navy/10 bg-background p-6 shadow-[0_20px_60px_-42px_rgba(15,61,104,0.55)] sm:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-crimson">
            Explore SPCT
          </p>
          <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
            Work shaped around community needs
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Browse the four broad areas used to organise the Trust’s programme information.
          </p>
          <ol className="mt-6 divide-y divide-border">
            {focusAreas.map((area, index) => (
              <li key={area} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <span className="font-serif text-lg font-semibold tabular-nums text-brand-crimson">
                  0{index + 1}
                </span>
                <span className="text-sm font-semibold leading-6 text-brand-navy">{area}</span>
              </li>
            ))}
          </ol>
          <Link
            to="/programs"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            See all programme areas <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </aside>
      </div>
    </section>
  );
}

export function LegacyStrip() {
  return (
    <section id="about" className="border-b border-border bg-background" aria-labelledby="legacy-title">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-12 lg:px-8 lg:py-16">
        <div className="relative overflow-hidden rounded-[1.6rem] border border-brand-navy/15 bg-mist p-6">
          <div aria-hidden="true" className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-brand-navy/10" />
          <div className="relative flex items-center gap-5">
            <img
              src="/shankarrao-patil.png"
              alt="Late Shri Shankarrao Patil"
              className="h-20 w-20 shrink-0 rounded-full border border-brand-navy/20 bg-surface object-cover object-top shadow-sm sm:h-24 sm:w-24"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">A legacy of public service</p>
              <h2 id="legacy-title" className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-brand-navy">
                Late Shri Shankarrao Patil
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Remembered in the Trust’s name
              </p>
            </div>
          </div>
          <p className="relative mt-5 border-t border-brand-navy/10 pt-4 text-sm leading-6 text-foreground/80">
            SPCT’s name honours Late Shri Shankarrao Patil. The Trust’s programme records describe a focus on education, vocational skills, healthcare and rural community initiatives.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Our story</p>
          <h3 className="mt-2 max-w-2xl font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
            Local roots. Practical support. A legacy that lives on.
          </h3>
          <div className="mt-6 grid gap-5 border-t border-border pt-6 sm:grid-cols-3">
            {credentials.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-3">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-brand-navy">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold leading-5 text-brand-navy">{title}</span>
                  <span className="mt-1 block text-sm leading-5 text-muted-foreground">{description}</span>
                </span>
              </div>
            ))}
          </div>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
          >
            Read Trust Story &amp; Meet Trustees <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
