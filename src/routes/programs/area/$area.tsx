import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
} from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import {
  programmeDetails,
  programmeGroups,
  type ProgrammeGroupId,
} from "@/data/programme-content";

export const Route = createFileRoute("/programs/area/$area")({
  head: () => ({
    meta: [{ title: "Programme Area | Shankarrao Patil Charitable Trust" }],
  }),
  component: ProgrammeAreaPage,
});

const areaIcons = {
  education: BookOpen,
  skills: BriefcaseBusiness,
  healthcare: HeartPulse,
  community: Sprout,
};

const areaNarratives: Record<ProgrammeGroupId, { headline: string; story: string; context: string }> = {
  education: {
    headline: "Learning should continue, even when families have to move.",
    story:
      "Seasonal sugarcane work can take families away from their usual villages for months. SPCT's education records describe learning support for children in temporary worker settlements, alongside assistance for students facing financial hardship.",
    context:
      "The available public record names Kopivarchi Shala and Ojas Bal Sanskar Kendra among SPCT's child-focused initiatives. Student Support records also refer to Akshay Shikshan Yojana and an Earn-and-Learn residential initiative. Their current locations, schedules and eligibility should be confirmed directly with the Trust.",
  },
  skills: {
    headline: "Practical learning for work and livelihood opportunities.",
    story:
      "SPCT's recorded skills activity is broader than a single course catalogue. Public records and the Trust's media archive refer to sewing and garment trades, fashion and beauty learning, Jawed Habib hair and mehendi guidance, the Unmesh Skill Festival 2024, digital skills and robotics / STEM education.",
    context:
      "Public records provide historical evidence of training activity, including an NSDC Sewing Machine Operator batch in 2019, Maharashtra vocational-provider listings and DDU-GKY batch data. The Trust's channel screenshot also shows robotics / AI / coding and Unmesh Skill Festival videos. These are historical references, not confirmation of current admissions or placement services.",
  },
  healthcare: {
    headline: "Taking healthcare outreach closer to rural workers and families.",
    story:
      "SPCT's public record describes the Shankarrao Patil Prathamik Arogya Kendra and mobile health outreach to sugarcane-worker communities. Reports document 5,100 workers examined in the 2021–22 season, 101 workers in Bawada in January 2024 and 3,545 workers across 51 villages during a 32-day outreach period in 2024–25.",
    context:
      "These are dated, source-attributed historical reports from different periods and should not be combined into a current annual total. They do not establish the centre's present operating hours, medical team or available services. Visitors should confirm current details before travelling.",
  },
  community: {
    headline: "Community development grows through participation.",
    story:
      "SPCT's community record includes volunteer engagement, a health-awareness workshop with more than 150 volunteers, a student-led eco-conscious Ganeshotsav, a children's literature gathering announcement and a one-time parenting and technology workshop.",
    context:
      "The public sources describe specific dated events. The children's literature gathering source is an announcement, and the parenting workshop was a one-time joint event with Vidyarthi Sahayyak Samiti. Neither should be presented as evidence of a recurring programme or ongoing partnership.",
  },
};

const areaMedia: Partial<Record<ProgrammeGroupId, { image: string; alt: string; caption: string }>> = {
  education: {
    image: "/spct-media/csr/shikshan/pic3.webp",
    alt: "SPCT education archive collage showing a learning activity outdoors and a student recognition moment",
    caption: "Education and student-support images from SPCT's archive.",
  },
  skills: {
    image: "/spct-media/csr/shikshan/pic2.webp",
    alt: "SPCT archive collage showing a computer-learning room and learner gathering",
    caption: "Computer-learning and learner-gathering images from SPCT's archive.",
  },
  healthcare: {
    image: "/spct-media/csr/arogya/pic3.webp",
    alt: "SPCT healthcare outreach archive collage showing a field health check",
    caption: "Healthcare outreach images from SPCT's archive.",
  },
};

function ProgrammeAreaPage() {
  const { area } = Route.useParams();
  const group = programmeGroups.find((item) => item.id === area);
  const details = programmeDetails.filter((item) => item.group === group?.id);

  if (!group) {
    return (
      <PageLayout>
        <section className="bg-mist">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl font-semibold text-brand-navy">
              Programme area not found
            </h1>
            <Link to="/programs" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Our Work
            </Link>
          </div>
        </section>
      </PageLayout>
    );
  }

  const Icon = areaIcons[group.id];
  const narrative = areaNarratives[group.id];
  const media = areaMedia[group.id];

  return (
    <PageLayout>
      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Our Work
          </Link>

          <div className="mt-6 grid items-center gap-7 lg:grid-cols-[1fr_0.78fr] lg:gap-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-bold text-brand-navy">
                <Icon aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
                SPCT programme area
              </div>
              <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                {group.title}
              </h1>
              <h2 className="mt-4 font-serif text-xl font-semibold leading-snug text-brand-navy sm:text-2xl">
                {narrative.headline}
              </h2>
              <p className="mt-4 text-sm leading-7 text-foreground sm:text-base sm:leading-8">
                {narrative.story}
              </p>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-border bg-surface p-2">
              {media ? (
                <img
                  src={media.image}
                  alt={media.alt}
                  className="max-h-[290px] w-full rounded-xl bg-mist object-contain"
                  fetchPriority="high"
                />
              ) : (
                <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl bg-background px-7 py-8 text-center">
                  <Icon aria-hidden="true" className="h-10 w-10 text-brand-crimson" />
                  <p className="mt-4 max-w-xs font-serif text-xl font-semibold text-brand-navy">
                    {group.title}
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-foreground">
                    {narrative.context}
                  </p>
                </div>
              )}
              {media ? (
                <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-foreground">
                  {media.caption}
                </figcaption>
              ) : null}
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-11">
          <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-crimson">
                Within this area
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
                Initiatives and programme information
              </h2>
              <p className="mt-3 text-sm leading-7 text-foreground">
                Open an initiative for its background, documented activities, references and the
                details that should be confirmed with SPCT.
              </p>
              <div className="mt-6 rounded-xl border border-border bg-mist p-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">
                  Areas of focus
                </p>
                <ul className="mt-3 space-y-2">
                  {group.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-brand-navy">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-crimson" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {details.map((detail) => (
                <Link
                  key={detail.slug}
                  to="/programs/$slug"
                  params={{ slug: detail.slug }}
                  className="group flex items-start justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-navy"
                >
                  <span className="min-w-0">
                    <span className="block font-serif text-xl font-semibold text-brand-navy">
                      {detail.title}
                    </span>
                    <span className="mt-2 block text-sm leading-7 text-foreground">
                      {detail.introduction}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4">
                      Read initiative details <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </span>
                  <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-brand-crimson" />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-7 rounded-xl border border-border bg-mist p-5 sm:flex sm:items-center sm:justify-between sm:gap-5">
            <div>
              <p className="text-sm font-bold text-brand-navy">Information about current availability</p>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-foreground">
                {narrative.context}
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-4 inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-2 text-sm font-bold text-primary-foreground sm:mt-0"
            >
              Ask SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-navy">Explore other areas of SPCT's work.</h2>
            <p className="mt-1 text-sm text-foreground">Return to the programme overview to choose another area.</p>
          </div>
          <Link
            to="/programs"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-brand-navy/20 bg-background px-5 py-2 text-sm font-bold text-brand-navy"
          >
            All programme areas <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
