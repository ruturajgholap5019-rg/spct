import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Sprout,
} from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import {
  getProgrammeDetail,
  programmeGroups,
} from "@/data/programme-content";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Our Work | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Explore Shankarrao Patil Charitable Trust's documented work in education, skills, healthcare and rural community development in and around Indapur.",
      },
    ],
  }),
  component: ProgramsPage,
});

const educationGroup = programmeGroups.find((group) => group.id === "education");
const skillsGroup = programmeGroups.find((group) => group.id === "skills");
const healthcareGroup = programmeGroups.find((group) => group.id === "healthcare");
const communityGroup = programmeGroups.find((group) => group.id === "community");

const kopivarchi = getProgrammeDetail("kopivarchi-shala");
const ojas = getProgrammeDetail("ojas-bal-sanskar-kendra");
const studentSupport = getProgrammeDetail("student-support");
const skills = getProgrammeDetail("women-skills");
const healthcare = getProgrammeDetail("healthcare");
const community = getProgrammeDetail("community");

const skillRecord = skills?.sources?.find((source) => source.publisher.includes("Kaushal Bharat"));
const sewingRecord = skills?.sources?.find((source) => source.publisher.includes("National Skill"));
const healthRecord = healthcare?.sources?.[0];
const volunteerRecord = community?.sources?.find((source) => source.publisher.includes("LinkedIn"));
const parentingRecord = community?.sources?.find((source) => source.publisher === "Sakal");

function ProgramsPage() {
  return (
    <PageLayout>
      <section className="border-b border-border bg-surface" aria-labelledby="work-title">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Our Work <span aria-hidden="true">·</span> Indapur, Maharashtra
            </p>
            <h1
              id="work-title"
              className="mt-4 font-serif text-4xl font-semibold leading-[1.08] text-brand-navy sm:text-5xl lg:text-[3.65rem]"
            >
              A place to learn. Skills to move forward. Care closer to home.
            </h1>
            <p className="mt-5 text-base leading-8 text-foreground sm:text-lg">
              Shankarrao Patil Charitable Trust works across different parts of community life.
              Its programme history includes learning support for children, vocational and digital
              training, healthcare outreach and activities that bring people together in Indapur
              and nearby rural communities.
            </p>
            <p className="mt-3 text-sm leading-7 text-foreground">
              Explore the work through the initiatives themselves and the dated records that help
              explain what SPCT has done.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#education-work"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                Explore the work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-navy/20 bg-background px-5 py-2.5 text-sm font-bold text-brand-navy"
              >
                Talk to SPCT
              </Link>
            </div>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-border bg-mist p-2">
            <img
              src="/spct-media/home/pic1.webp"
              alt="Group photograph from the SPCT activity archive"
              className="max-h-[330px] w-full rounded-xl object-contain"
              fetchPriority="high"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs">
              <span className="font-semibold text-brand-navy">From SPCT's activity archive</span>
              <span className="text-foreground">Indapur, Maharashtra</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="education-work" className="scroll-mt-20 border-b border-border bg-background" aria-labelledby="education-title">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-8 lg:py-16">
          <figure className="overflow-hidden rounded-2xl border border-border bg-mist p-2">
            <img
              src="/spct-media/csr/shikshan/pic3.webp"
              alt="SPCT education archive showing a learning activity outdoors and a student recognition moment"
              className="max-h-[340px] w-full rounded-xl object-contain"
              loading="lazy"
            />
            <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-foreground">
              Learning and student-support images from SPCT's archive. Specific activity dates are
              not identified in this collage.
            </figcaption>
          </figure>

          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-brand-navy">
                <BookOpen aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-crimson">
                {educationGroup?.title}
              </p>
            </div>
            <h2 id="education-title" className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              When families move for work, learning should not have to stop.
            </h2>
            <p className="mt-5 text-base leading-8 text-foreground">
              Seasonal sugarcane work can take families away from their usual villages for months.
              SPCT's education records describe learning support intended to help children remain
              connected to study during this period, alongside assistance for students facing
              financial hardship.
            </p>
            <p className="mt-3 text-base leading-8 text-foreground">
              Local reporting in January 2025 named Kopivarchi Shala and Ojas Bal Sanskar Kendra
              among the Trust's child-focused initiatives. The report described this work as part
              of SPCT's activity for children of sugarcane workers.
            </p>

            <div className="mt-7 border-t border-border pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                Initiatives recorded
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Kopivarchi Shala", slug: "kopivarchi-shala", text: "Learning support near seasonal worker settlements." },
                  { label: "Ojas Bal Sanskar Kendra", slug: "ojas-bal-sanskar-kendra", text: "A child-focused initiative named in local reporting." },
                  { label: "Student Support", slug: "student-support", text: "Akshay Shikshan and Earn-and-Learn records." },
                ].map((item) => (
                  <Link
                    key={item.slug}
                    to="/programs/$slug"
                    params={{ slug: item.slug }}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-surface p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>
                      <span className="block text-sm font-bold text-brand-navy">{item.label}</span>
                      <span className="mt-1 block text-xs leading-5 text-foreground">{item.text}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                  </Link>
                ))}
              </div>
            </div>

            {kopivarchi?.sources?.[0] ? (
              <a
                href={kopivarchi.sources[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Read the January 2025 local report <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <section id="skills-work" className="scroll-mt-20 border-b border-border bg-mist" aria-labelledby="skills-title">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-12">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface text-brand-navy">
                  <BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-crimson">
                  {skillsGroup?.title}
                </p>
              </div>
              <h2 id="skills-title" className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                Skills grow when practical learning meets opportunity.
              </h2>
              <p className="mt-5 text-base leading-8 text-foreground">
                SPCT's records cover both vocational learning and job-related skills. The course
                portfolio includes sewing and garment operations, fashion, personal care, computer
                literacy, accounting, hardware and workplace communication.
              </p>
              <p className="mt-3 text-base leading-8 text-foreground">
                A National Skill Development Corporation batch record from October 2019 lists
                Sewing Machine Operator training at the Trust's Indapur location. Government
                training records also provide a dated account of DDU-GKY batches associated with SPCT.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { value: "3", label: "DDU-GKY batches" },
                  { value: "105", label: "Enrolled" },
                  { value: "103", label: "Trained" },
                  { value: "51", label: "Certified" },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-xl border border-border bg-surface p-3">
                    <p className="font-serif text-2xl font-semibold tabular-nums text-brand-navy">{metric.value}</p>
                    <p className="mt-1 text-xs leading-5 text-foreground">{metric.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-6 text-foreground">
                Kaushal Bharat portal snapshot, 27 December 2026. The same record currently shows
                zero appointments/placements and warns that legacy-data migration may cause
                discrepancies; data ownership rests with the respective State SRLM.
              </p>

              <div className="mt-5 flex flex-wrap gap-4">
                {skillRecord ? (
                  <a
                    href={skillRecord.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                  >
                    View government training-centre record <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                ) : null}
                {sewingRecord ? (
                  <a
                    href={sewingRecord.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                  >
                    View 2019 NSDC batch record <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
              <Link
                to="/courses/"
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                Explore course directory <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <figure className="order-1 overflow-hidden rounded-2xl border border-border bg-surface p-2 lg:order-2">
              <img
                src="/spct-media/csr/shikshan/pic2.webp"
                alt="SPCT archive collage showing a computer-learning room and a learner gathering"
                className="max-h-[340px] w-full rounded-xl object-contain"
                loading="lazy"
              />
              <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-foreground">
                Computer-learning and learner-gathering images from the SPCT archive. The image
                record does not identify a specific course batch or date.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="healthcare-work" className="scroll-mt-20 border-b border-border bg-background" aria-labelledby="healthcare-title">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-8 lg:py-16">
          <figure className="overflow-hidden rounded-2xl border border-border bg-mist p-2">
            <img
              src="/spct-media/csr/arogya/pic3.webp"
              alt="SPCT healthcare archive collage showing a field health check and an outreach setting"
              className="max-h-[340px] w-full rounded-xl object-contain"
              loading="lazy"
            />
            <figcaption className="px-2 pb-1 pt-3 text-xs leading-5 text-foreground">
              Healthcare outreach images from the SPCT archive. The original dates of these
              photographs have not been confirmed.
            </figcaption>
          </figure>

          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-brand-navy">
                <HeartPulse aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-crimson">
                {healthcareGroup?.title}
              </p>
            </div>
            <h2 id="healthcare-title" className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Reaching people where access to care can be difficult.
            </h2>
            <p className="mt-5 text-base leading-8 text-foreground">
              SPCT's healthcare record includes the Shankarrao Patil Prathamik Arogya Kendra and
              outreach to sugarcane workers and rural families. A local report documents one
              specific example of this outreach in Bawada village.
            </p>

            <div className="mt-7 flex items-end gap-5 border-y border-border py-5">
              <p className="font-serif text-5xl font-semibold leading-none tabular-nums text-brand-navy sm:text-6xl">
                101
              </p>
              <div className="pb-1">
                <p className="text-sm font-bold text-brand-navy">Sugarcane workers examined</p>
                <p className="mt-1 text-xs leading-5 text-foreground">Bawada village · 8 January 2024</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-foreground">
              The iMirror report states that the examinations were carried out through the Trust's
              primary health centre. This is a dated activity record, not a confirmation of current
              clinic hours or available services.
            </p>

            {healthRecord ? (
              <a
                href={healthRecord.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Read the 8 January 2024 report <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            ) : null}

            <div className="mt-6">
              <Link
                to="/programs/$slug"
                params={{ slug: "healthcare" }}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-4 py-2 text-sm font-bold text-brand-navy"
              >
                Healthcare programme information <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="community-work" className="scroll-mt-20 border-b border-border bg-mist" aria-labelledby="community-title">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface text-brand-navy">
                  <Sprout aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-crimson">
                  {communityGroup?.title}
                </p>
              </div>
              <h2 id="community-title" className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                Community work is built through participation.
              </h2>
              <p className="mt-5 text-base leading-8 text-foreground">
                Alongside programme delivery, SPCT's public record includes volunteer engagement,
                guidance workshops and activities that bring families, students and local groups
                together around shared concerns.
              </p>
              <p className="mt-3 text-sm leading-7 text-foreground">
                These are dated examples of community activity—not a claim that the same events
                are recurring or that every discussion represents an ongoing partnership.
              </p>
              <Link
                to="/programs/$slug"
                params={{ slug: "community" }}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Explore community initiatives <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="border-y border-border">
              <article className="grid gap-3 py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
                <div>
                  <p className="font-serif text-2xl font-semibold text-brand-navy">09 Dec 2024</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">
                    Volunteer gathering
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-navy">
                    Volunteers came together in Indapur.
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-foreground">
                    A public post by SPCT Treasurer Tushar Ranjankar describes a volunteer meet
                    hosted by the Trust, with discussion around education, healthcare, skills and
                    initiatives including Kopivarchi Shala and primary health centres.
                  </p>
                  {volunteerRecord ? (
                    <a
                      href={volunteerRecord.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                    >
                      View the volunteer-meet post <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </article>

              <article className="grid gap-3 border-t border-border py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
                <div>
                  <p className="font-serif text-2xl font-semibold text-brand-navy">15 Feb 2026</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">
                    Parent guidance workshop
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-navy">
                    Helping parents navigate a changing world.
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-foreground">
                    SPCT and Vidyarthi Sahayyak Samiti, Pune, jointly organised a one-time workshop
                    on parenting and tomorrow's technology. The reported discussion covered
                    adolescent psychology, exam stress, mobile and gadget overuse, and parent-child
                    communication.
                  </p>
                  <p className="mt-2 text-xs leading-5 text-foreground">
                    This was a specific joint event and does not indicate an ongoing organisational partnership.
                  </p>
                  {parentingRecord ? (
                    <a
                      href={parentingRecord.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                    >
                      Read the Sakal report <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background" aria-labelledby="next-step-title">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 lg:py-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Connect with SPCT
            </p>
            <h2 id="next-step-title" className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
              Interested in learning more or supporting the work?
            </h2>
            <p className="mt-2 text-sm leading-7 text-foreground">
              Contact the Trust for current programme information, course enquiries, partnership
              discussions or ways to contribute.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/csr"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-navy/20 bg-surface px-5 py-2.5 text-sm font-bold text-brand-navy"
            >
              CSR &amp; Partnerships
            </Link>
            <Link
              to="/donate"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Support SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-6 text-xs leading-5 text-foreground sm:px-6 lg:px-8">
          Programme and activity descriptions are based on the records and sources linked above.
          Current availability should always be confirmed with SPCT: {trustInfo.phoneDisplay} · {trustInfo.email}
        </div>
      </section>
    </PageLayout>
  );
}
