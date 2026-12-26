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

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-background" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="relative z-10 max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-surface px-4 py-1.5 text-sm font-semibold text-brand-navy shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand-crimson" />
            Indapur, Maharashtra
          </p>
          <h1
            id="hero-title"
            className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-[3.4rem]"
          >
            Education, skills and care for every family in Indapur
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
            SPCT’s programme records describe initiatives in vocational skills, education support, rural outreach and community healthcare.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/programs"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              Explore Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to="/csr"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
            >
              Partner via CSR <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <GraduationCap aria-hidden="true" className="h-4 w-4 text-brand-navy" /> Fashion, Tailoring &amp; Skill Courses
            </span>
            <span className="inline-flex items-center gap-2">
              <BookOpenCheck aria-hidden="true" className="h-4 w-4 text-brand-navy" /> Kopivarchi Shala &amp; Arogya Kendra
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
          <div className="absolute -right-4 -top-5 h-28 w-28 rounded-full border border-brand-navy/10 sm:-right-7 sm:-top-7 sm:h-40 sm:w-40" />
          <figure className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-2.5 shadow-[0_24px_70px_-35px_rgba(15,61,104,0.42)] sm:rounded-[2.4rem] sm:p-3">
            <img
              src="/spct-media/home/pic1.webp"
              alt="Group photograph at an SPCT gathering in Indapur"
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover sm:rounded-[1.9rem]"
              fetchPriority="high"
            />
          </figure>
          <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl border border-border bg-surface/95 p-4 shadow-lg backdrop-blur-md sm:-bottom-7 sm:left-8 sm:right-auto sm:min-w-[330px]">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-secondary text-brand-navy">
              <BookOpenCheck aria-hidden="true" className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-serif text-base font-semibold text-brand-navy sm:text-lg">
                Skill Training &amp; Rural Care
              </span>
              <span className="mt-0.5 block text-xs text-muted-foreground sm:text-sm">
                Empowering youth, women &amp; families in Indapur
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LegacyStrip() {
  return (
    <section id="about" className="border-y border-border bg-surface" aria-labelledby="legacy-title">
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
