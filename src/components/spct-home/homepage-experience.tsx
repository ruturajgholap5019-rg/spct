import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  MapPin,
  Sprout,
} from "lucide-react";

import { featuredPhotos, newsItems } from "@/data/media";
import { programmeGroups } from "@/data/programme-content";
import { trustInfo } from "@/data/trust";

const areaIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

const areaSummaries = {
  education: "Learning support and educational opportunities.",
  skills: "Vocational and practical skills for future opportunities.",
  healthcare: "Medical assistance and rural health outreach.",
  community: "Farmer awareness and community initiatives.",
};

export function HomepageExperience() {
  const featuredNews = newsItems[0];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-surface" aria-labelledby="home-title">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pb-14 sm:pt-16 lg:px-8 lg:pb-[4.5rem] lg:pt-[4.5rem]">
          <div className="max-w-[900px]">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy">
              <MapPin aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
              Shankarrao Patil Charitable Trust <span className="text-muted-foreground">·</span> Indapur, Maharashtra
            </p>
            <h1 id="home-title" className="mt-5 max-w-[820px] font-serif text-[2.55rem] font-semibold leading-[1.08] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-[4.1rem]">
              Education, skills and care for every family in Indapur.
            </h1>
            <p className="mt-5 max-w-[620px] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Explore SPCT’s work across learning, vocational skills, healthcare and rural community initiatives.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/programs" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-brand-navy/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                Explore our work <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link to="/about" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy/20 bg-background px-5 py-2.5 text-sm font-bold text-brand-navy transition-[border-color,color] duration-200 hover:border-brand-crimson/60 hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                About SPCT
              </Link>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border pt-5 text-sm font-medium text-muted-foreground">
            <span>Education & child development</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand-crimson sm:block" />
            <span>Skills & livelihoods</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand-crimson sm:block" />
            <span>Healthcare</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand-crimson sm:block" />
            <span>Rural communities</span>
          </div>
        </div>
      </section>

      <section id="our-work" className="bg-background" aria-labelledby="work-title">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">Our work</p>
              <h2 id="work-title" className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                Four areas. One community focus.
              </h2>
            </div>
            <Link to="/programs" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-crimson">
              All programmes <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {programmeGroups.map((group, index) => {
              const Icon = areaIcons[group.id];
              return (
                <Link key={group.id} to="/programs" hash={group.id} className="group flex min-h-[190px] flex-col rounded-2xl border border-border bg-surface p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-brand-navy/25 hover:shadow-[0_16px_34px_-26px_rgba(16,54,94,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tabular-nums text-muted-foreground">0{index + 1}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-brand-navy transition-colors duration-200 group-hover:bg-brand-navy group-hover:text-primary-foreground">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-brand-navy">{group.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{areaSummaries[group.id]}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-bold text-brand-navy">
                    Explore <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-mist" aria-label="Photographs from SPCT's archive">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">From the SPCT archive</p>
            <Link to="/media" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy transition-colors hover:text-brand-crimson">
              View media <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {featuredPhotos.map((photo, index) => (
              <Link key={photo.image} to="/media" className="group relative block overflow-hidden rounded-xl border border-brand-navy/10 bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <div className="flex aspect-[5/3] items-center justify-center overflow-hidden bg-white">
                  <img src={photo.image} alt={photo.alt} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.025]" />
                </div>
                <span className="absolute bottom-3 left-3 rounded-full bg-surface/95 px-3 py-1 text-[11px] font-semibold text-brand-navy shadow-sm">
                  SPCT archive · 0{index + 1}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background" aria-labelledby="story-title">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_260px] lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">Our roots</p>
            <h2 id="story-title" className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              A legacy of service, carried forward in Indapur.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Shankarrao Patil Charitable Trust was established to carry forward the legacy of Late Shri Shankarrao Patil. Its programme records reflect a continuing focus on education, skills, healthcare and rural community initiatives.
            </p>
            <Link to="/about" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-crimson">
              Discover the Trust’s story <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <figure className="mx-auto w-full max-w-[220px]">
            <img src="/shankarrao-patil.png" alt="Portrait of Late Shri Shankarrao Patil" loading="lazy" className="aspect-[4/5] w-full rounded-xl border border-border bg-surface object-cover object-top" />
            <figcaption className="mt-2 text-center text-sm font-semibold text-brand-navy">Late Shri Shankarrao Patil</figcaption>
          </figure>
        </div>
      </section>

      {featuredNews ? (
        <section className="border-y border-border bg-surface" aria-labelledby="update-title">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 py-9 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">News & coverage</p>
              <h2 id="update-title" className="mt-2 font-serif text-2xl font-semibold text-brand-navy">From the archive</h2>
            </div>
            <article className="flex flex-col gap-3 border-l-2 border-brand-crimson/60 pl-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-muted-foreground">{featuredNews.source} · {featuredNews.date}</p>
                <h3 className="mt-1 font-semibold leading-6 text-brand-navy">{featuredNews.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{featuredNews.summary}</p>
              </div>
              <a href={featuredNews.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-crimson">
                Read report <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </article>
          </div>
        </section>
      ) : null}

      <section className="bg-brand-navy text-primary-foreground" aria-labelledby="support-title">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-6 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/70">Support SPCT</p>
            <h2 id="support-title" className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
              Help strengthen opportunities in Indapur.
            </h2>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/75">
              Contact the Trust to discuss ways to contribute or get involved.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/donate" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-brand-crimson/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy">
              Get involved <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <a href={`tel:${trustInfo.phone}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Call SPCT
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
