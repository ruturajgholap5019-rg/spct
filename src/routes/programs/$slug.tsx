import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
  Mail,
  Phone,
} from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import {
  getProgrammeDetail,
  programmeGroups,
} from "@/data/programme-content";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/programs/$slug")({
  head: () => ({
    meta: [{ title: "Programme Details | Shankarrao Patil Charitable Trust" }],
  }),
  component: ProgrammeDetailPage,
});

const groupIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

type ProgrammeMedia = {
  photo?: {
    image: string;
    alt: string;
    caption: string;
  };
  videos?: {
    title: string;
    description: string;
    embedUrl: string;
  }[];
};

const programmeMedia: Partial<Record<string, ProgrammeMedia>> = {
  "kopivarchi-shala": {
    photo: {
      image: "/spct-media/csr/shikshan/pic3.webp",
      alt: "Children gathered around a teaching board during an outdoor learning activity.",
      caption: "Learning activity from SPCT's education archive.",
    },
    videos: [
      {
        title: "Kopivarchi Shala study class · 2024",
        description:
          "A recording of a Kopivarchi Shala study class published on 22 November 2024.",
        embedUrl: "https://www.youtube-nocookie.com/embed/_1JeYLjE4Pw",
      },
    ],
  },
  "ojas-bal-sanskar-kendra": {
    photo: {
      image: "/spct-media/csr/shikshan/pic1.webp",
      alt: "SPCT education archive showing classroom teaching and a student receiving recognition.",
      caption:
        "An education-archive photograph. The available public report names Ojas Bal Sanskar Kendra but does not identify this as a dated centre visit.",
    },
  },
  "student-support": {
    photo: {
      image: "/spct-media/csr/women/pic2.webp",
      alt: "Archived photographs of a student receiving learning material and a course certificate.",
      caption: "Student-support and learner-recognition images from SPCT's archive.",
    },
  },
  "exed-junior-college": {
    photo: {
      image: "/spct-media/csr/shikshan/pic4.webp",
      alt: "Student workshop and Marathi press coverage in SPCT's education archive.",
      caption:
        "Education and student activity archive. Historical EXED announcements and recognition records are listed below.",
    },
  },
  "women-skills": {
    photo: {
      image: "/spct-media/csr/women/pic1.webp",
      alt: "Display of student-created work at an SPCT archive exhibition.",
      caption: "Learner work preserved in SPCT's skills and training archive.",
    },
  },
  "jawed-habib-training": {
    photo: {
      image: "/spct-media/home/img2.webp",
      alt: "A group photographed outside the Jawed Habib Academy premises.",
      caption: "Group photograph outside the academy, preserved in SPCT's archive.",
    },
  },
  "robotics-stem": {
    photo: {
      image: "/spct-media/home/stem-robotics.webp",
      alt: "Robotics and STEM education material from SPCT's archive.",
      caption: "Robotics and STEM material preserved in SPCT's archive.",
    },
  },
  healthcare: {
    photo: {
      image: "/spct-media/csr/arogya/pic5.webp",
      alt: "Healthcare consultations at a setting displaying the SPCT banner.",
      caption: "Healthcare consultation images from SPCT's archive.",
    },
  },
  community: {
    photo: {
      image: "/spct-media/home/pic1.webp",
      alt: "A group photograph preserved in SPCT's media archive.",
      caption: "A community gathering photograph from the Trust's archive.",
    },
    videos: [
      {
        title: "Mobile-phone awareness street play",
        description:
          "A street play about mobile-phone addiction presented at Indapur Municipal Council for Maharashtra Day. The available video metadata does not confirm the event year.",
        embedUrl: "https://www.youtube-nocookie.com/embed/Fa8Awokjq58",
      },
    ],
  },
};

function ProgrammeDetailPage() {
  const { slug } = Route.useParams();
  const programme = getProgrammeDetail(slug);
  const group = programme
    ? programmeGroups.find((item) => item.id === programme.group)
    : undefined;

  if (!programme || !group) {
    return (
      <PageLayout>
        <section className="bg-mist">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Programme information
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              This programme page is not available.
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-foreground">
              The requested initiative could not be found. Return to Our Work to explore the
              programme information currently available.
            </p>
            <Link
              to="/programs"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Our Work
            </Link>
          </div>
        </section>
      </PageLayout>
    );
  }

  const Icon = groupIcons[group.id];
  const media = programmeMedia[programme.slug];
  const photo = media?.photo;
  const relatedProgrammes = group.links.filter((item) => item.slug !== programme.slug);

  return (
    <PageLayout>
      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-11">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Our Work
          </Link>

          <div className="mt-7 grid items-center gap-7 lg:grid-cols-[1fr_0.82fr] lg:gap-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-bold text-brand-navy">
                <Icon aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
                {group.title}
              </div>
              <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                {programme.title}
              </h1>
              <p className="mt-5 text-base leading-8 text-foreground sm:text-lg">
                {programme.introduction}
              </p>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-border bg-surface p-2">
              {photo ? (
                <img
                  src={photo.image}
                  alt={photo.alt}
                  className="max-h-[300px] w-full rounded-xl bg-mist object-contain"
                  fetchPriority="high"
                />
              ) : (
                <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl bg-background px-7 py-8 text-center">
                  <Icon aria-hidden="true" className="h-11 w-11 text-brand-crimson" />
                  <p className="mt-4 max-w-xs font-serif text-xl font-semibold text-brand-navy">
                    {group.title}
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-foreground">
                    Explore the documented activities and programme information in this area.
                  </p>
                </div>
              )}
              {photo ? (
                <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-foreground">
                  {photo.caption}
                </figcaption>
              ) : null}
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12 lg:px-8 lg:py-14">
          <div>
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                About the initiative
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                Understanding the work in more detail
              </h2>
            </div>

            <div className="mt-7">
              {programme.sections.map((section, index) => (
                <article
                  key={section.heading}
                  className={index > 0 ? "border-t border-border py-6" : "py-2 pb-6"}
                >
                  <h3 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                    {section.heading}
                  </h3>
                  <p className="mt-3 max-w-3xl text-base leading-8 text-foreground">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <aside className="space-y-4">
            <section className="rounded-2xl border border-border bg-mist p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                Who this work is intended to support
              </p>
              <p className="mt-3 text-sm leading-7 text-brand-navy">
                {programme.audience}
              </p>
            </section>

            <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                Programme status and details
              </p>
              <p className="mt-3 text-sm leading-7 text-foreground">
                {programme.verificationNote}
              </p>
            </section>

            <section className="rounded-2xl border border-border bg-brand-navy p-5 text-primary-foreground sm:p-6">
              <h2 className="font-serif text-xl font-semibold">Ask SPCT</h2>
              <p className="mt-2 text-sm leading-6 text-primary-foreground/80">
                Contact the Trust to ask about the initiative and confirm current availability,
                schedules and eligibility.
              </p>
              <a
                href={`tel:${trustInfo.phone}`}
                className="mt-4 flex items-center gap-2 text-sm font-bold"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                {trustInfo.phoneDisplay}
              </a>
              <a
                href={`mailto:${trustInfo.email}`}
                className="mt-3 flex items-center gap-2 text-sm font-bold"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                Email SPCT
              </a>
              <Link
                to="/contact"
                className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-primary-foreground px-4 py-2 text-sm font-bold text-brand-navy"
              >
                Contact the Trust <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </section>
          </aside>
        </div>
      </section>

      {media?.videos && media.videos.length > 0 ? (
        <section className="border-t border-border bg-surface" aria-labelledby="programme-video-title">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Video archive
              </p>
              <h2
                id="programme-video-title"
                className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl"
              >
                Watch this activity.
              </h2>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {media.videos.map((video) => (
                <article key={video.embedUrl} className="overflow-hidden rounded-2xl border border-border bg-background">
                  <div className="aspect-video bg-brand-navy">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-semibold text-brand-navy">{video.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-foreground">{video.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {programme.sources && programme.sources.length > 0 ? (
        <section className="border-t border-border bg-mist" aria-labelledby="programme-sources-title">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                References and activity records
              </p>
              <h2 id="programme-sources-title" className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                Read more about this work.
              </h2>
              <p className="mt-2 text-sm leading-7 text-foreground">
                These dated public records provide additional context. Historical reports do not
                confirm current programme availability.
              </p>
            </div>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {programme.sources.map((source) => (
                <article key={source.url} className="grid gap-3 py-5 sm:grid-cols-[190px_1fr] sm:gap-7">
                  <div>
                    <p className="text-sm font-bold text-brand-navy">{source.publisher}</p>
                    <p className="mt-1 text-xs leading-5 text-foreground">
                      {source.eventDate ? `Activity: ${source.eventDate}` : null}
                    </p>
                    <p className="text-xs leading-5 text-foreground">
                      Published: {source.publishedDate}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-brand-navy">
                      {source.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-foreground">{source.summary}</p>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                    >
                      Open original source <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {relatedProgrammes.length > 0 ? (
        <section className="border-t border-border bg-mist">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                  Related information
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy">
                  More from {group.title}
                </h2>
              </div>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                All programme areas <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedProgrammes.map((item) => (
                <Link
                  key={item.slug}
                  to="/programs/$slug"
                  params={{ slug: item.slug }}
                  className="flex min-h-[76px] items-center justify-between gap-3 rounded-xl border border-border bg-surface px-5 py-4"
                >
                  <span className="font-semibold text-brand-navy">{item.label}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-crimson" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-9 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">
              Explore more of SPCT's work.
            </h2>
            <p className="mt-1 text-sm leading-6 text-foreground">
              Browse other programme areas or read documented activities and reports.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/programs"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to="/media"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
            >
              Stories &amp; Media
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
