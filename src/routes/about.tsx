import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Sprout,
  Users,
} from "lucide-react";

import { PageLayout } from "@/components/spct/PageLayout";
import { trustInfo, trustees } from "@/data/trust";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SPCT | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Discover the legacy, vision, mission, programme areas and leadership of Shankarrao Patil Charitable Trust in Indapur, Maharashtra.",
      },
    ],
  }),
  component: AboutPage,
});

const sakalLegacyUrl =
  "https://www.esakal.com/pune/former-mp-inspired-shankrrao-patil-5000-women-became-selt-reliant-ass97";
const registrationUrl =
  "https://www.indiangoslist.com/ngo-address/shankarrao-patil-charitable-trust-in-maharashtra-indapur_MH-2017-0118495";
const volunteerMeetUrl =
  "https://www.linkedin.com/posts/tushar-ranjankar-9582872a8_communityservice-volunteermeet-socialimpact-activity-7275946567071653888-gJrG";
const workshopUrl =
  "https://www.esakal.com/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218";
const arvindCoverageUrl = "https://hindhviswarajay.blogspot.com/2024/12/blog-post.html";

const historyItems = [
  {
    year: "2015",
    date: "26 October",
    title: "Public trust registration",
    description:
      "A public NGO listing records SPCT's registration with the Charity Commissioner under number E-7301/PUNE.",
    source: "Registration listing",
    href: registrationUrl,
  },
  {
    year: "2016",
    date: "The beginning",
    title: "SPCT established in Indapur",
    description:
      "A September 2021 Sakal report describes the Trust as established in 2016, inspired by the legacy of Late Shri Shankarrao Patil.",
    source: "Sakal report",
    href: sakalLegacyUrl,
  },
  {
    year: "2021",
    date: "13 September",
    title: "Community work documented in the press",
    description:
      "Local reporting covered the Trust's vocational learning, livelihood initiatives and healthcare support. The figures in that report are historical, not current totals.",
    source: "Sakal report",
    href: sakalLegacyUrl,
  },
  {
    year: "2024",
    date: "9 December",
    title: "Volunteer meet in Indapur",
    description:
      "SPCT's Treasurer shared a record of a volunteer gathering organised to encourage people to take part in community initiatives.",
    source: "Trust Treasurer's post",
    href: volunteerMeetUrl,
  },
  {
    year: "2026",
    date: "15 February",
    title: "A special learning workshop",
    description:
      "SPCT and Vidyarthi Sahayak Samiti, Pune held a one-time workshop on successful parenting and tomorrow's technology.",
    source: "Sakal event report",
    href: workshopUrl,
  },
];

const missionGroups = [
  { label: "Students", detail: "Education and learning", Icon: BookOpen },
  { label: "Young people", detail: "Skills and development", Icon: GraduationCap },
  { label: "Women", detail: "Capability and livelihoods", Icon: Users },
  { label: "Farmers", detail: "Rural development", Icon: Sprout },
];

const programmeAreas = [
  {
    id: "education",
    title: "Education & Child Development",
    description:
      "Learning support and educational assistance described in SPCT's programme portfolio.",
    image: "/spct-media/csr/shikshan/pic2.webp",
    imageAlt: "Learners taking part in an SPCT education and training activity.",
    imagePosition: "38% center",
  },
  {
    id: "skills",
    title: "Skills & Livelihood Development",
    description:
      "Vocational and practical learning recorded across digital, accounting, fashion and personal-care areas.",
    image: "/spct-media/csr/women/pic2.webp",
    imageAlt: "Learner receiving recognition at an SPCT programme activity.",
    imagePosition: "50% center",
  },
  {
    id: "healthcare",
    title: "Healthcare & Medical Support",
    description:
      "Primary healthcare and rural outreach activities described in the Trust's records.",
    image: "/spct-media/csr/arogya/pic3.webp",
    imageAlt: "Healthcare outreach activity in a rural settlement.",
    imagePosition: "right center",
  },
  {
    id: "community",
    title: "Rural & Community Development",
    description:
      "Community learning, farmer awareness and local initiatives in the recorded programme portfolio.",
    image: "/spct-media/csr/women/pic1.webp",
    imageAlt: "Community exhibition with student work and learning displays.",
    imagePosition: "center center",
  },
];

const trusteePublicLinks: Record<string, { href: string; label: string }> = {
  "Smt. Padmatai Maloji Bhonsle": {
    href: sakalLegacyUrl,
    label: "Read her published account",
  },
  "Shri Arvind Garatkar": {
    href: arvindCoverageUrl,
    label: "Read event coverage",
  },
};

const trusteeSummaries: Record<string, string> = {
  "Dr. Girish Mohan Desai":
    "Engineering academic and higher-education leader, as described in SPCT's profile records.",
  "Shree Tushar Govind Ranjankar":
    "Computer education entrepreneur and YCMOU coordinator, as described in SPCT's profile records.",
  "Shri Arvind Garatkar":
    "Retired educator and former school principal in Indapur, as described in SPCT's profile records.",
};

function getInitials(name: string): string {
  return name
    .replaceAll(/^(Smt\.|Dr\.|Shree|Shri)\s+/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

function AboutPage() {
  const chairperson = trustees.find((trustee) => trustee.role === "Chairperson");
  const otherTrustees = trustees.filter((trustee) => trustee.role !== "Chairperson");

  return (
    <PageLayout>
      <section className="relative isolate overflow-hidden border-b border-border bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-40 h-[34rem] w-[34rem] rounded-full border border-brand-crimson/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-[26rem] w-[26rem] rounded-full border border-brand-navy/10"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-8 lg:py-20">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-crimson/20 bg-background px-4 py-1.5 text-xs font-bold uppercase tracking-[0.17em] text-brand-crimson">
              About SPCT <span aria-hidden="true">·</span> Indapur, Maharashtra
            </p>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] tracking-[-0.035em] text-brand-navy sm:text-5xl lg:text-[3.55rem]">
              A legacy of service, carried forward through community work.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-brand-navy/85 sm:text-lg">
              Shankarrao Patil Charitable Trust (SPCT) is a charitable trust based in Indapur,
              Maharashtra. Its recorded initiatives connect education, practical skills,
              healthcare and community development with the needs of rural families.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-brand-navy/80">
              The Trust's stated mission focuses on students, young people, women and farmers —
              supporting learning, capability and a better quality of life across rural
              communities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/programs"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-brand-navy/90 hover:shadow-md"
              >
                Explore Our Work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand-navy/25 bg-background px-6 py-3 text-sm font-bold text-brand-navy transition-colors hover:border-brand-crimson hover:text-brand-crimson"
              >
                Contact SPCT
              </Link>
            </div>
            <p className="mt-7 border-l-2 border-brand-crimson pl-4 font-serif text-lg font-medium leading-7 text-brand-navy">
              {trustInfo.tagline}
            </p>
          </div>

          <aside
            aria-label="The person whose legacy inspired SPCT"
            className="relative mx-auto w-full max-w-[33rem]"
          >
            <div className="absolute -inset-3 rotate-2 rounded-[2.25rem] border border-brand-crimson/25" />
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-navy px-7 pb-7 pt-8 text-primary-foreground shadow-[0_24px_70px_-38px_rgba(17,44,75,0.7)] sm:px-9 sm:pb-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10"
              />
              <div className="relative flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                  The legacy behind the name
                </p>
                <span className="rounded-full border border-white/25 px-3 py-1 text-xs font-semibold tabular-nums text-white/90">
                  1924 — 2006
                </span>
              </div>
              <div className="relative mx-auto mt-8 grid h-48 w-48 place-items-center rounded-full border border-white/20 bg-white/10 p-2 shadow-inner sm:h-56 sm:w-56">
                <img
                  src="/shankarrao-patil.png"
                  alt="Portrait of Late Shri Shankarrao Patil"
                  className="h-full w-full rounded-full object-cover object-center"
                  loading="eager"
                />
              </div>
              <div className="relative mt-6 text-center">
                <p className="font-serif text-2xl font-semibold leading-tight sm:text-3xl">
                  Late Shri Shankarrao Patil
                </p>
                <p className="mt-2 text-sm font-medium text-white/85">
                  Remembered as the inspiration behind SPCT
                </p>
              </div>
              <div className="relative mt-8 grid grid-cols-2 gap-2 border-t border-white/20 pt-5 sm:grid-cols-4">
                {["Education", "Skills", "Healthcare", "Community"].map((item) => (
                  <span
                    key={item}
                    className="rounded-xl bg-white/10 px-2 py-2 text-center text-xs font-semibold text-white/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                01 / Our Story &amp; Legacy
              </p>
              <h2 className="mt-3 max-w-xl font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                A family legacy, carried into community service.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-brand-navy/80">
              SPCT's beginnings are connected to the legacy of Late Shri Shankarrao Patil and a
              contribution by his daughter, Smt. Padmatai Maloji Bhonsle. The Trust's records
              describe how his Indapur residence bungalow was donated for Trust activities.
            </p>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
            <aside className="relative overflow-hidden rounded-[1.8rem] border border-brand-navy/10 bg-surface p-7 shadow-sm sm:p-9">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-brand-crimson/15"
              />
              <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
                The family connection
              </p>
              <div className="relative mt-7 flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-navy text-primary-foreground">
                  <BookOpen aria-hidden="true" className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-serif text-xl font-semibold leading-tight text-brand-navy">
                    A place for purpose
                  </p>
                  <p className="mt-1 text-sm font-semibold text-brand-navy/70">
                    Indapur, Maharashtra
                  </p>
                </div>
              </div>
              <p className="relative mt-7 text-base leading-8 text-brand-navy/85">
                According to SPCT's legacy account, Smt. Padmatai Bhonsle contributed her father's
                residence bungalow in Indapur so it could be used for the Trust's activities.
              </p>
              <div className="relative mt-7 border-t border-brand-navy/10 pt-5">
                <p className="font-serif text-2xl font-semibold leading-snug text-brand-navy">
                  From a family legacy to a wider community purpose.
                </p>
              </div>
            </aside>

            <div>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <h3 className="font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                  A timeline of recorded milestones
                </h3>
                <span className="text-xs font-semibold uppercase tracking-[0.13em] text-brand-navy/65">
                  2015 — 2026
                </span>
              </div>

              <ol className="relative space-y-3 before:absolute before:bottom-8 before:left-[2.1rem] before:top-8 before:w-px before:bg-brand-crimson/30">
                {historyItems.map((item) => (
                  <li key={item.year + item.title} className="relative grid grid-cols-[4.25rem_1fr] gap-4">
                    <div className="relative z-10 flex justify-center pt-5">
                      <span className="grid h-12 w-12 place-items-center rounded-full border-4 border-mist bg-brand-navy font-serif text-sm font-bold tabular-nums text-primary-foreground shadow-sm">
                        {item.year}
                      </span>
                    </div>
                    <article className="rounded-2xl border border-brand-navy/10 bg-surface px-5 py-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:px-6">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                        {item.date}
                      </p>
                      <h4 className="mt-1 font-serif text-lg font-semibold leading-snug text-brand-navy">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-brand-navy/80">
                        {item.description}
                      </p>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
                      >
                        {item.source}
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="mt-7 rounded-xl border border-brand-crimson/15 bg-background px-4 py-3 text-sm leading-6 text-brand-navy/80">
            Historical note: a public registration listing records 26 October 2015, while the
            September 2021 Sakal report describes SPCT as established in 2016. These are shown as
            separate record dates rather than combined into one founding date.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
              02 / Our Direction
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              Vision &amp; Mission
            </h2>
            <p className="mt-3 text-base leading-7 text-brand-navy/80">
              The principles that guide the Trust's focus on people, opportunity and rural
              development.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-[2rem] border border-brand-navy/10 shadow-sm lg:grid-cols-[0.82fr_1.18fr]">
            <div className="relative isolate overflow-hidden bg-brand-navy px-7 py-9 text-primary-foreground sm:px-10 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full border border-white/10"
              />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                  Our Vision
                </p>
                <h3 className="mt-8 font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.025em] sm:text-5xl">
                  Upscaling
                  <br />
                  the Rural
                  <br />
                  Community.
                </h3>
                <div className="mt-8 h-1 w-16 rounded-full bg-brand-crimson" />
                <p className="mt-6 max-w-sm text-base leading-8 text-white/90">
                  A future where rural communities can access the opportunities, support and
                  resources needed to improve everyday life.
                </p>
              </div>
            </div>

            <div className="bg-[#f6f4ef] px-6 py-8 sm:px-9 sm:py-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                Our Mission
              </p>
              <h3 className="mt-4 max-w-xl font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
                Strengthen people. Encourage potential. Support development.
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-8 text-brand-navy/85">
                To strengthen, encourage and support students, young people, women and farmers
                through initiatives that contribute to education, skills, livelihoods and a better
                quality of life in rural communities.
              </p>
              <p className="mt-2 text-xs font-semibold leading-5 text-brand-navy/65">
                Editorial wording adapted from the mission statement recorded on the existing SPCT
                website.
              </p>

              <div className="relative mt-9">
                <div
                  aria-hidden="true"
                  className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t border-brand-crimson/35 md:block"
                />
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {missionGroups.map(({ label, detail, Icon }, index) => (
                    <div
                      key={label}
                      className="relative flex min-h-36 flex-col items-center rounded-2xl border border-brand-navy/10 bg-white px-3 py-4 text-center shadow-sm"
                    >
                      <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border-4 border-[#f6f4ef] bg-brand-navy text-primary-foreground shadow-sm">
                        <Icon aria-hidden="true" className="h-6 w-6" />
                      </span>
                      <span className="mt-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-brand-crimson">
                        0{index + 1}
                      </span>
                      <span className="mt-1 font-serif text-base font-semibold text-brand-navy">
                        {label}
                      </span>
                      <span className="mt-1 text-xs font-medium leading-5 text-brand-navy/75">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mx-auto mt-5 h-7 w-px bg-brand-crimson/50" />
                <div className="mx-auto flex max-w-lg items-center justify-center gap-3 rounded-full bg-brand-navy px-5 py-4 text-center text-primary-foreground shadow-sm">
                  <HeartPulse aria-hidden="true" className="h-5 w-5 shrink-0 text-white" />
                  <span className="text-sm font-bold sm:text-base">
                    Better quality of life in rural communities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-brand-navy/10 bg-brand-navy text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                03 / Our Areas of Commitment
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                Four connected areas. One community purpose.
              </h2>
            </div>
            <Link
              to="/programs"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-white underline decoration-brand-crimson underline-offset-4 transition-colors hover:text-white/80"
            >
              Explore all programme information <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {programmeAreas.map((area, index) => (
              <Link
                key={area.id}
                to="/programs"
                hash={area.id}
                className="group relative isolate min-h-[19rem] overflow-hidden rounded-[1.65rem] border border-white/15 bg-brand-navy shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-brand-navy"
              >
                <img
                  src={area.image}
                  alt={area.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  style={{ objectPosition: area.imagePosition }}
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/65 to-brand-navy/5 transition-opacity duration-300 group-hover:opacity-95"
                />
                <div className="relative flex min-h-[19rem] flex-col justify-end p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                    0{index + 1} <span aria-hidden="true">/</span> Programme area
                  </p>
                  <h3 className="mt-3 max-w-xl font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {area.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/90">
                    {area.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white">
                    View related programmes
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-5 text-xs font-medium leading-6 text-white/80">
            Photographs are selected from SPCT's existing programme archive. They document past
            activities and do not confirm that every service or programme is currently operating.
          </p>
        </div>
      </section>

      <section id="trustees" className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
              04 / Leadership &amp; Governance
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              The people guiding SPCT.
            </h2>
            <p className="mt-3 text-base leading-7 text-brand-navy/80">
              Leadership rooted in the Trust's legacy and guided by experience across education,
              community development and professional learning.
            </p>
          </div>

          {chairperson ? (
            <a
              href={trusteePublicLinks[chairperson.name]?.href ?? sakalLegacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read a published account about Smt. Padmatai Maloji Bhonsle and SPCT"
              className="group relative mx-auto mt-10 block max-w-4xl overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-surface text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-4"
            >
              <div className="h-28 bg-brand-navy sm:h-32" />
              <div className="relative mx-auto -mt-20 grid h-40 w-40 place-items-center rounded-full border-[7px] border-surface bg-mist shadow-lg sm:-mt-24 sm:h-44 sm:w-44">
                {chairperson.image ? (
                  <img
                    src={chairperson.image}
                    alt={chairperson.name}
                    className="h-full w-full rounded-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <span className="font-serif text-3xl font-bold text-brand-navy">
                    {getInitials(chairperson.name)}
                  </span>
                )}
              </div>
              <div className="px-6 pb-8 pt-5 sm:px-12 sm:pb-10">
                <span className="inline-flex rounded-full bg-brand-crimson/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.17em] text-brand-crimson">
                  Chairperson
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
                  {chairperson.name}
                </h3>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-brand-navy/85">
                  Daughter of Late Shri Shankarrao Patil, Smt. Padmatai Bhonsle is closely connected
                  to the Trust's origin story. SPCT's legacy account records her contribution of
                  the family's Indapur residence for Trust activities.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors group-hover:text-brand-crimson">
                  Read her published account
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </span>
              </div>
            </a>
          ) : null}

          <div className="mx-auto mt-7 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherTrustees.map((trustee) => {
              const link = trustee.profileUrl
                ? { href: trustee.profileUrl, label: "View professional profile" }
                : trusteePublicLinks[trustee.name];

              return (
                <a
                  key={trustee.name}
                  href={link?.href ?? "/about#trustees"}
                  target={link ? "_blank" : undefined}
                  rel={link ? "noopener noreferrer" : undefined}
                  aria-label={link ? link.label + ": " + trustee.name : trustee.name}
                  className="group flex h-full flex-col items-center rounded-[1.6rem] border border-brand-navy/10 bg-surface px-6 py-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-crimson/35 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-4"
                >
                  <div className="grid h-32 w-32 place-items-center overflow-hidden rounded-full border-4 border-mist bg-mist shadow-sm transition-transform duration-300 group-hover:scale-[1.03]">
                    {trustee.image ? (
                      <img
                        src={trustee.image}
                        alt={trustee.name}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : (
                      <span className="font-serif text-2xl font-bold text-brand-navy">
                        {getInitials(trustee.name)}
                      </span>
                    )}
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                    {trustee.role}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-brand-navy">
                    {trustee.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-brand-navy/80">
                    {trusteeSummaries[trustee.name] ?? "Member of the SPCT Board of Trustees."}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors group-hover:text-brand-crimson">
                    {link?.label ?? "SPCT leadership"}
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col gap-5 rounded-[1.8rem] bg-brand-navy px-6 py-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">
                Be part of the work
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                Help create more opportunities for the Indapur community.
              </h3>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-surface px-5 py-3 text-sm font-bold text-brand-navy transition duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              Connect with SPCT <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
