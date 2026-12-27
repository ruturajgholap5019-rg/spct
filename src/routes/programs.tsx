import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, BriefcaseBusiness, HeartPulse, Sprout } from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import { programmeGroups, type ProgrammeGroupId } from "@/data/programme-content";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Our Work | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Explore Shankarrao Patil Charitable Trust's work in education, skills, healthcare and rural community development in and around Indapur.",
      },
    ],
  }),
  component: ProgramsPage,
});

const areaIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

const areaDescriptions: Record<ProgrammeGroupId, string> = {
  education: "Learning support for children and educational assistance for students.",
  skills: "Vocational, digital and workplace learning recorded in SPCT's programme portfolio.",
  healthcare: "Primary healthcare and rural outreach described in the Trust's records.",
  community: "Volunteer engagement, farmer awareness and community activities.",
};

const areaImages: Partial<Record<ProgrammeGroupId, { src: string; alt: string }>> = {
  education: {
    src: "/spct-media/csr/shikshan/pic3.webp",
    alt: "SPCT education archive collage showing a learning activity and student recognition",
  },
  skills: {
    src: "/spct-media/csr/shikshan/pic2.webp",
    alt: "SPCT archive collage showing a computer-learning room and learner gathering",
  },
  healthcare: {
    src: "/spct-media/csr/arogya/pic3.webp",
    alt: "SPCT healthcare archive collage showing field health checks",
  },
};

function ProgramsPage() {
  return (
    <PageLayout>
      <section className="border-b border-border bg-surface" aria-labelledby="work-title">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 py-9 sm:px-6 lg:grid-cols-[1fr_0.82fr] lg:gap-10 lg:px-8 lg:py-11">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Our Work · Indapur, Maharashtra
            </p>
            <h1
              id="work-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl lg:text-[3.2rem]"
            >
              Practical support for stronger communities.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-foreground sm:text-base">
              SPCT's work brings together learning, skills, healthcare and community initiatives.
              Choose an area to explore the projects, activity records and further information.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#programme-areas"
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-navy px-5 py-2 text-sm font-bold text-primary-foreground"
              >
                Explore programme areas <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                to="/courses/"
                className="inline-flex min-h-10 items-center rounded-full border border-brand-navy/20 bg-background px-5 py-2 text-sm font-bold text-brand-navy"
              >
                Course directory
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-[1.15fr_0.85fr] grid-rows-2 gap-2 overflow-hidden rounded-2xl">
            <img
              src="/spct-media/csr/shikshan/pic3.webp"
              alt="SPCT education activity archive"
              className="row-span-2 h-full min-h-[190px] w-full rounded-xl border border-border bg-mist object-contain"
              fetchPriority="high"
            />
            <img
              src="/spct-media/csr/arogya/pic3.webp"
              alt="SPCT healthcare outreach archive"
              className="h-full min-h-[92px] w-full rounded-xl border border-border bg-mist object-contain"
              loading="eager"
            />
            <img
              src="/spct-media/csr/shikshan/pic2.webp"
              alt="SPCT learning and training archive"
              className="h-full min-h-[92px] w-full rounded-xl border border-border bg-mist object-contain"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section id="programme-areas" className="scroll-mt-20 bg-background" aria-labelledby="programme-areas-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-9 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:px-8 lg:py-12">
          <div className="max-w-sm">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Programme areas
            </p>
            <h2
              id="programme-areas-title"
              className="mt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl"
            >
              Explore the work that matters to you.
            </h2>
            <p className="mt-3 text-sm leading-7 text-foreground">
              Each area has its own page with the initiatives, photographs and records relevant to it.
              The overview here is intentionally brief.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {programmeGroups.map((group) => {
              const Icon = areaIcons[group.id];
              const image = areaImages[group.id];

              return (
                <a
                  key={group.id}
                  href={`/programs/area/${group.id}`}
                  className="group flex min-h-[86px] items-center gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-navy"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-brand-navy">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  {image ? (
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="hidden h-14 w-20 shrink-0 rounded-lg border border-border bg-mist object-contain sm:block"
                      loading="lazy"
                    />
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-lg font-semibold leading-snug text-brand-navy">
                      {group.title}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-foreground">
                      {areaDescriptions[group.id]}
                    </span>
                  </span>
                  <span className="hidden shrink-0 items-center gap-1 text-xs font-bold text-brand-navy sm:inline-flex">
                    Explore <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-crimson sm:hidden" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-mist" aria-labelledby="course-pathway-title">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Courses &amp; skill training
            </p>
            <h2 id="course-pathway-title" className="mt-2 font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
              Looking for a course?
            </h2>
            <p className="mt-1 text-sm leading-6 text-foreground">
              Browse course areas and confirm current batches, eligibility and admission details with SPCT.
            </p>
          </div>
          <Link
            to="/courses/"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-2 text-sm font-bold text-primary-foreground"
          >
            Browse courses <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-background" aria-labelledby="connect-title">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 id="connect-title" className="font-serif text-xl font-semibold text-brand-navy">
              Want to learn more or support the work?
            </h2>
            <p className="mt-1 text-sm leading-6 text-foreground">
              Speak with SPCT about programme information, collaboration or contributions.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-brand-navy/20 px-4 py-2 text-sm font-bold text-brand-navy"
            >
              Contact SPCT
            </Link>
            <Link
              to="/donate"
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-brand-crimson px-5 py-2 text-sm font-bold text-primary-foreground"
            >
              Support SPCT
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
