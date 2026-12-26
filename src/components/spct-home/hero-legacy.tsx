import { ArrowRight, BookOpenCheck, Building2, GraduationCap, UsersRound } from "lucide-react";

const credentials = [
  {
    icon: Building2,
    title: "Indapur & Pune Offices",
    description: "Rooted in Indapur, connected to Pune.",
  },
  {
    icon: BookOpenCheck,
    title: "Free & Subsidized Skilling",
    description: "Access shaped around local learners.",
  },
  {
    icon: UsersRound,
    title: "4-Trustee Governance",
    description: "A clear, community-minded trust structure.",
  },
];

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-background" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-7xl items-center gap-11 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="relative z-10 max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-surface px-4 py-2 text-sm font-semibold text-brand-navy shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand-crimson" />
            Indapur, Maharashtra <span className="text-brand-crimson">•</span> Est. 2015
          </p>
          <h1 id="hero-title" className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-[3.55rem]">
            Education, skills and care for every family in Indapur
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-foreground/80">
            Carrying forward Late Shri Shankarrao Patil’s cooperative legacy, SPCT helps local families find practical paths to learning, livelihoods and care.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#courses"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              Explore Skill Courses <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href="#giving"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
            >
              Partner / Donate <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-2"><GraduationCap aria-hidden="true" className="h-4 w-4 text-brand-navy" /> Learning with purpose</span>
            <span className="inline-flex items-center gap-2"><BookOpenCheck aria-hidden="true" className="h-4 w-4 text-brand-navy" /> Support for every stage</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[610px] lg:ml-auto">
          <div className="absolute -right-4 -top-5 h-28 w-28 rounded-full border border-brand-navy/10 sm:-right-7 sm:-top-7 sm:h-40 sm:w-40" />
          <figure className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-2.5 shadow-[0_24px_70px_-35px_rgba(15,61,104,0.42)] sm:rounded-[2.4rem] sm:p-3">
            <img
              src="/spct-learning-illustration.jpg"
              alt="Illustrative community learning scene with students at computers and a sewing machine"
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover sm:rounded-[1.9rem]"
              fetchPriority="high"
            />
            <figcaption className="absolute bottom-5 left-5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-semibold text-brand-navy backdrop-blur-sm sm:bottom-6 sm:left-6">
              Representative program imagery
            </figcaption>
          </figure>
          <div className="absolute -bottom-7 left-4 right-4 flex items-center gap-4 rounded-2xl border border-border bg-surface/95 p-4 shadow-lg backdrop-blur-md sm:-bottom-8 sm:left-9 sm:right-auto sm:min-w-[340px] sm:p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-secondary text-brand-navy">
              <BookOpenCheck aria-hidden="true" className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-serif text-lg font-semibold text-brand-navy">80G Tax-Exempt Public Trust</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">Four pillars. One stronger community.</span>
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
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14 lg:px-8 lg:py-20">
        <div className="relative overflow-hidden rounded-[1.8rem] border border-brand-navy/15 bg-mist p-6 sm:p-8">
          <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-brand-navy/10" />
          <div className="relative flex items-center gap-5 sm:gap-7">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full border border-brand-navy/20 bg-surface font-serif text-3xl font-semibold text-brand-navy shadow-sm sm:h-28 sm:w-28">
              SP
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">A legacy of public service</p>
              <h2 id="legacy-title" className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
                Late Shri Shankarrao Patil
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Former Maharashtra Cabinet Minister · Two-time Member of Parliament
              </p>
            </div>
          </div>
          <p className="relative mt-6 border-t border-brand-navy/10 pt-5 text-sm leading-7 text-foreground/80">
            His Indapur residence bungalow was donated to begin the Trust — a lasting foundation for education, dignity and opportunity.
          </p>
          <p className="mt-3 text-xs font-semibold text-muted-foreground">Portrait not supplied; shown as an archival tribute, not a likeness.</p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">A trusted local foundation</p>
          <h3 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
            Local roots. Practical support. A legacy that lives on.
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Since 2015, SPCT has brought learning, care and community support together for families across Indapur.
          </p>
          <div className="mt-8 grid gap-6 border-t border-border pt-7 sm:grid-cols-3 sm:gap-5">
            {credentials.map(({ icon: Icon, title, description }) => (
              <div key={title} className="group flex gap-3 transition-transform duration-200 hover:-translate-y-1">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-brand-navy transition-colors group-hover:bg-brand-navy group-hover:text-primary-foreground">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold leading-5 text-brand-navy">{title}</span>
                  <span className="mt-1 block text-sm leading-5 text-muted-foreground">{description}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}