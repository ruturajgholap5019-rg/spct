import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
} from "lucide-react";

import { courseList } from "@/data/courses";
import { featuredPhotos, galleryItems } from "@/data/media";
import { programmeGroups, type ProgrammeGroupId } from "@/data/programme-content";

const groupVisuals: Record<
  ProgrammeGroupId,
  {
    image?: string;
    alt?: string;
    shortTitle: string;
    description: string;
    layout: string;
  }
> = {
  education: {
    image: galleryItems[2].image,
    alt: galleryItems[2].title,
    shortTitle: "Education & child development",
    description: "Learning support for children and students.",
    layout: "lg:col-span-7",
  },
  skills: {
    image: featuredPhotos[2].image,
    alt: featuredPhotos[2].alt,
    shortTitle: "Skills & livelihoods",
    description: "Vocational, digital and practical learning.",
    layout: "lg:col-span-5",
  },
  healthcare: {
    image: featuredPhotos[1].image,
    alt: featuredPhotos[1].alt,
    shortTitle: "Healthcare & medical support",
    description: "Primary-care and rural outreach records.",
    layout: "lg:col-span-5",
  },
  community: {
    shortTitle: "Rural & community development",
    description: "Community participation and village initiatives.",
    layout: "lg:col-span-7",
  },
};

const courseCategories = [
  {
    id: "fashion",
    title: "Fashion & personal care",
    description: "Tailoring, garment making and personal care.",
    icon: BriefcaseBusiness,
  },
  {
    id: "it",
    title: "Digital & workplace skills",
    description: "Computer literacy, accounting and STEM.",
    icon: BookOpen,
  },
  {
    id: "govt",
    title: "Government-linked training",
    description: "Scheme-linked learning recorded in the catalogue.",
    icon: Sprout,
  },
] as const;

function HomeHero() {
  const mainPhoto = featuredPhotos[0];
  const sidePhotoOne = galleryItems[8];
  const sidePhotoTwo = galleryItems[1];

  return (
    <section className="spct-home-hero relative overflow-hidden bg-background">
      <div aria-hidden="true" className="spct-hero-mark pointer-events-none absolute -right-24 -top-28 hidden h-[34rem] w-[34rem] rounded-full border border-brand-navy/10 lg:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[620px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-8 lg:py-16">
        <div className="relative z-10 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.19em] text-brand-crimson sm:text-sm">
            <span className="h-px w-8 bg-brand-crimson" />
            Shankarrao Patil Charitable Trust
          </p>
          <p className="mt-3 text-sm font-medium text-muted-foreground">
            Indapur, Maharashtra
          </p>
          <h1 className="mt-7 max-w-[13ch] font-serif text-[clamp(2.8rem,5.5vw,5.3rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-brand-navy">
            A stronger community starts with opportunity.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Education, practical skills and care — rooted in Indapur.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/programs"
              className="spct-home-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm"
            >
              Explore our work
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="spct-home-text-link inline-flex min-h-12 items-center gap-2 px-3 py-3 text-sm font-bold text-brand-navy"
            >
              Meet the Trust
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-brand-navy/10 pt-5 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            <span>Education</span>
            <span aria-hidden="true" className="text-brand-crimson">/</span>
            <span>Skills</span>
            <span aria-hidden="true" className="text-brand-crimson">/</span>
            <span>Healthcare</span>
            <span aria-hidden="true" className="text-brand-crimson">/</span>
            <span>Community</span>
          </div>
        </div>

        <div className="spct-hero-photos relative mx-auto grid w-full max-w-[680px] grid-cols-[1.2fr_0.8fr] gap-3 sm:gap-4 lg:min-h-[500px]">
          <figure className="spct-photo-frame relative min-h-[340px] overflow-hidden rounded-[1.35rem] sm:min-h-[470px] lg:min-h-[500px]">
            <img
              src={mainPhoto.image}
              alt={mainPhoto.alt}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/20 to-transparent px-5 pb-5 pt-16 text-sm font-semibold text-white sm:px-6 sm:pb-6">
              Learning and student support
            </figcaption>
          </figure>
          <div className="grid min-h-[340px] grid-rows-2 gap-3 sm:min-h-[470px] sm:gap-4 lg:min-h-[500px]">
            <figure className="spct-photo-frame relative min-h-0 overflow-hidden rounded-[1.2rem]">
              <img
                src={sidePhotoOne.image}
                alt={sidePhotoOne.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/80 to-transparent px-3 pb-3 pt-10 text-xs font-semibold text-white sm:px-4 sm:pb-4">
                People of Indapur
              </figcaption>
            </figure>
            <figure className="spct-photo-frame relative min-h-0 overflow-hidden rounded-[1.2rem]">
              <img
                src={sidePhotoTwo.image}
                alt={sidePhotoTwo.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/80 to-transparent px-3 pb-3 pt-10 text-xs font-semibold text-white sm:px-4 sm:pb-4">
                Learning in the community
              </figcaption>
            </figure>
          </div>
          <div className="absolute -bottom-5 left-4 hidden items-center gap-3 border border-border bg-surface px-4 py-3 shadow-lg sm:flex lg:-left-8">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-mist text-brand-crimson">
              <HeartPulse aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-navy">
              Community-led work
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeWorkAreas() {
  return (
    <section className="bg-surface py-14 sm:py-16 lg:py-20" aria-labelledby="home-work-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
              Where we work
            </p>
            <h2 id="home-work-title" className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-brand-navy sm:text-4xl lg:text-5xl">
              Four pathways. One community.
            </h2>
          </div>
          <Link to="/programs" className="spct-home-text-link inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-brand-navy">
            See all our work <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {programmeGroups.map((group, index) => {
            const visual = groupVisuals[group.id];
            return (
              <Link
                key={group.id}
                to="/programs/area/$area"
                params={{ area: group.id }}
                className={`spct-work-card group relative isolate flex min-h-[270px] overflow-hidden rounded-[1.2rem] ${visual.layout} ${group.id === "education" || group.id === "community" ? "lg:min-h-[330px]" : "lg:min-h-[280px]"}`}
              >
                {visual.image ? (
                  <>
                    <img
                      src={visual.image}
                      alt={visual.alt ?? ""}
                      className="absolute inset-0 -z-20 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy/90 via-brand-navy/25 to-brand-navy/5" />
                  </>
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 -z-20 bg-brand-navy" />
                )}
                <span aria-hidden="true" className="absolute -right-12 -top-16 -z-10 h-56 w-56 rounded-full border border-white/15" />
                <span aria-hidden="true" className="absolute -right-3 -top-7 -z-10 h-36 w-36 rounded-full border border-white/15" />
                <div className="mt-auto flex w-full items-end justify-between gap-5 p-5 text-white sm:p-7">
                  <div className="max-w-[32rem]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
                      Area 0{index + 1}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
                      {visual.shortTitle}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-white/80">
                      {visual.description}
                    </p>
                  </div>
                  <span className="spct-work-arrow mb-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/45 bg-white/10">
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HomeLearning() {
  const categories = courseCategories.map((category) => ({
    ...category,
    count: courseList.filter((course) => course.category === category.id).length,
  }));

  return (
    <section className="border-y border-border bg-mist py-14 sm:py-16 lg:py-20" aria-labelledby="home-learning-title">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
            Learning pathways
          </p>
          <h2 id="home-learning-title" className="mt-3 max-w-md font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-brand-navy sm:text-4xl">
            Skills for everyday opportunity.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
            Explore the course catalogue and confirm current batches with SPCT.
          </p>
          <Link to="/courses" className="spct-home-button mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground">
            Explore course areas <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="border-y border-brand-navy/15">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                to="/courses"
                className="spct-course-row group grid min-h-[88px] grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-brand-navy/15 px-2 py-4 last:border-b-0 sm:px-4"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-surface text-brand-navy">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold text-brand-navy">{category.title}</span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">{category.description}</span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="hidden text-xs font-semibold tabular-nums text-muted-foreground sm:inline">
                    {String(category.count).padStart(2, "0")} listings
                  </span>
                  <ArrowRight aria-hidden="true" className="spct-course-arrow h-4 w-4 text-brand-crimson" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HomeArchive() {
  const archivePhotos = [galleryItems[0], galleryItems[4], galleryItems[5]];

  return (
    <section className="bg-background py-14 sm:py-16 lg:py-20" aria-labelledby="home-archive-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
              From the archive
            </p>
            <h2 id="home-archive-title" className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-brand-navy sm:text-4xl lg:text-5xl">
              A closer look at SPCT.
            </h2>
          </div>
          <Link to="/media" className="spct-home-text-link inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-brand-navy">
            View photos, videos &amp; news <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-[1.25fr_0.75fr] md:gap-4">
          {archivePhotos[0] ? (
            <figure className="spct-archive-photo relative min-h-[300px] overflow-hidden rounded-[1.2rem] bg-mist md:min-h-[465px]">
              <img src={archivePhotos[0].image} alt={archivePhotos[0].title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/85 to-transparent px-5 pb-5 pt-20 text-lg font-semibold text-white sm:px-7 sm:pb-7">
                {archivePhotos[0].title}
              </figcaption>
            </figure>
          ) : null}
          <div className="grid gap-3 md:grid-rows-2 md:gap-4">
            {archivePhotos.slice(1).map((photo) => (
              <figure key={photo.id} className="spct-archive-photo relative min-h-[210px] overflow-hidden rounded-[1.2rem] bg-mist md:min-h-0">
                <img src={photo.image} alt={photo.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/85 to-transparent px-4 pb-4 pt-14 text-sm font-semibold text-white sm:px-5 sm:pb-5">
                  {photo.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeInvitation() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-14 text-primary-foreground sm:py-16 lg:py-20" aria-labelledby="home-invitation-title">
      <span aria-hidden="true" className="absolute -right-24 -top-32 h-[30rem] w-[30rem] rounded-full border border-white/10" />
      <span aria-hidden="true" className="absolute -right-10 -top-16 h-[22rem] w-[22rem] rounded-full border border-white/10" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">
            Be part of the work
          </p>
          <h2 id="home-invitation-title" className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Help make room for more opportunity.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
            Connect with SPCT to learn about its work or discuss ways to contribute.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/donate" className="spct-home-button inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-crimson px-6 py-3 text-sm font-bold text-primary-foreground">
            Get involved <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link to="/contact" className="spct-home-outline-button inline-flex min-h-12 items-center gap-2 rounded-full border border-white/35 px-6 py-3 text-sm font-bold text-primary-foreground">
            Talk with us <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomepageExperience() {
  return (
    <>
      <HomeHero />
      <HomeWorkAreas />
      <HomeLearning />
      <HomeArchive />
      <HomeInvitation />
    </>
  );
}
