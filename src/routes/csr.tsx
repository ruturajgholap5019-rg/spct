import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";
import { type FormEvent } from "react";

import { PageLayout } from "@/components/spct/PageLayout";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/csr")({
  head: () => ({
    meta: [
      { title: "CSR & Partnerships | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Explore CSR collaboration opportunities with Shankarrao Patil Charitable Trust across education, skills, healthcare and rural community development.",
      },
    ],
  }),
  component: CsrPage,
});

const collaborationAreas = [
  {
    number: "01",
    title: "Education & Child Development",
    description:
      "SPCT's programme records describe learning support for children from seasonal sugarcane-worker families and educational assistance for students facing financial hardship. They also refer to the Shankarrao Patil Akshay Shikshan Yojana, described on the Trust's older website as financial assistance to help students continue their education.",
    opportunities:
      "Learning resources, student assistance, educational continuity and child-focused learning support.",
    slug: "student-support",
  },
  {
    number: "02",
    title: "Skills & Livelihood Development",
    description:
      "The Trust's course records include vocational, digital and workplace learning, including tailoring, garment-related skills, computer literacy and accounting. Current batches and delivery capacity should be confirmed before a project is scoped.",
    opportunities:
      "Training equipment, learning materials, digital skills, vocational learning and trainer support.",
    slug: "women-skills",
  },
  {
    number: "03",
    title: "Healthcare & Medical Support",
    description:
      "SPCT's public records describe the Shankarrao Patil Prathamik Arogya Kendra and healthcare outreach for sugarcane workers and rural families. The current operating status and clinical capacity need confirmation.",
    opportunities:
      "Health awareness, outreach resources and screening support, subject to confirmed services and appropriate clinical oversight.",
    slug: "healthcare",
  },
  {
    number: "04",
    title: "Rural & Community Development",
    description:
      "The Trust's documented activities include volunteer engagement, parenting and student guidance workshops, and references to farmer and agricultural awareness.",
    opportunities:
      "Community education, farmer awareness, local workshops and structured community initiatives.",
    slug: "community",
  },
];

const documentedWork = [
  {
    date: "JANUARY 2025",
    title: "Kopivarchi Shala",
    context:
      "A local report published on 29 January 2025 identifies Kopivarchi Shala among SPCT's initiatives for children of seasonal sugarcane-harvesting workers. The initiative is also named in Sakal's February 2026 report.",
    sources: [
      {
        label: "Shivsrushti News · 29 Jan 2025",
        url: "https://shivsrusthi.blogspot.com/2025/01/blog-post_47.html",
      },
      {
        label: "Sakal · 16 Feb 2026",
        url: "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
      },
    ],
  },
  {
    date: "8 JANUARY 2024",
    title: "Healthcare outreach in Bawada",
    context:
      "iMirror reported that 101 sugarcane workers in Bawada village received health examinations through the Shankarrao Patil Primary Health Centre.",
    sources: [
      {
        label: "iMirror · 8 Jan 2024",
        url: "https://imirror.digital/Shankarao-Patil-Primary-Health-Centre",
      },
    ],
  },
  {
    date: "15 FEBRUARY 2026",
    title: "Parenting & Tomorrow's Technology",
    context:
      "SPCT and Vidyarthi Sahayyak Samiti, Pune, jointly held a one-time workshop on parenting, adolescent wellbeing and technology. This records a specific event, not an ongoing institutional partnership.",
    sources: [
      {
        label: "Sakal · 16 Feb 2026",
        url: "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
      },
    ],
  },
];

function handleCsrSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject =
    "CSR partnership enquiry - " + String(form.get("organisation") ?? "");
  const body = [
    "Organisation: " + String(form.get("organisation") ?? ""),
    "Contact person: " + String(form.get("contactPerson") ?? ""),
    "Work email: " + String(form.get("workEmail") ?? ""),
    "Phone: " + String(form.get("phone") ?? ""),
    "Area of interest: " + String(form.get("focusArea") ?? ""),
    "Type of collaboration: " + String(form.get("collaborationType") ?? ""),
    "Indicative budget: " + String(form.get("budget") ?? ""),
    "Expected timeline: " + String(form.get("timeline") ?? ""),
    "",
    "Message:",
    String(form.get("message") ?? ""),
  ].join("\n");

  window.location.href =
    "mailto:" +
    trustInfo.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
}

function CsrPage() {
  return (
    <PageLayout>
      <section className="border-b border-border bg-surface" aria-labelledby="csr-title">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.19em] text-brand-crimson">
              <span className="h-px w-9 bg-brand-crimson" />
              CSR &amp; Partnerships
              <span className="text-foreground/40">/</span>
              <span className="tracking-[0.12em] text-foreground/60">Indapur, Maharashtra</span>
            </p>
            <h1
              id="csr-title"
              className="mt-6 max-w-2xl font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-brand-navy sm:text-4xl lg:text-[3.35rem]"
            >
              Building partnerships for stronger rural communities.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-foreground sm:text-lg sm:leading-8">
              Shankarrao Patil Charitable Trust works across education, vocational skills,
              healthcare and rural community initiatives. We invite organisations to explore
              collaborations shaped around local needs, clearly defined projects and shared
              accountability.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#csr-enquiry"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90"
              >
                Start a CSR conversation <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                to="/programs"
                className="text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
              >
                Explore SPCT's work
              </Link>
            </div>
          </div>

          <aside className="border-t border-brand-navy/20 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-1">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              A considered approach
            </p>
            <h2 className="mt-3 max-w-md font-serif text-2xl font-semibold leading-snug text-brand-navy sm:text-3xl">
              Start with a community need. Build a clear project around it.
            </h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              <div className="grid grid-cols-[36px_1fr] gap-3 py-4">
                <span className="font-serif text-lg text-brand-crimson">01</span>
                <div>
                  <p className="font-semibold text-brand-navy">Understand the need</p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    Identify the community, location and issue a project is intended to address.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-[36px_1fr] gap-3 py-4">
                <span className="font-serif text-lg text-brand-crimson">02</span>
                <div>
                  <p className="font-semibold text-brand-navy">Define the project</p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    Agree on activities, responsibilities, timeframes and an appropriate budget.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-[36px_1fr] gap-3 py-4">
                <span className="font-serif text-lg text-brand-crimson">03</span>
                <div>
                  <p className="font-semibold text-brand-navy">Document the work</p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    Establish how progress, expenditure and project outcomes will be recorded.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-border bg-background" aria-labelledby="collaboration-title">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Areas for collaboration
            </p>
            <h2
              id="collaboration-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Where corporate support could connect with local needs.
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground sm:text-base">
              SPCT's recorded programme areas provide a starting point for discussion. The
              examples below are possible themes to explore, not a list of approved projects or
              confirmation that funding is currently being accepted for each activity.
            </p>
          </div>

          <div className="mt-8 border-t border-brand-navy/20">
            {collaborationAreas.map((area) => (
              <article
                key={area.number}
                className="grid gap-4 border-b border-border py-6 sm:gap-8 md:grid-cols-[0.9fr_1.1fr] md:py-7"
              >
                <div>
                  <p className="font-serif text-sm tabular-nums text-brand-crimson">{area.number}</p>
                  <h3 className="mt-2 max-w-md font-serif text-xl font-semibold leading-snug text-brand-navy sm:text-2xl">
                    {area.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-foreground">
                    {area.description}
                  </p>
                  <Link
                    to="/programs/$slug"
                    params={{ slug: area.slug }}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
                  >
                    Read about this area <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
                <div className="md:border-l md:border-border md:pl-8">
                  <p className="text-xs font-bold uppercase tracking-[0.13em] text-foreground/60">
                    Possible themes to explore
                  </p>
                  <p className="mt-3 max-w-2xl text-base leading-7 text-brand-navy">
                    {area.opportunities}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-mist" aria-labelledby="project-concepts-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Project opportunities
            </p>
            <h2
              id="project-concepts-title"
              className="mt-3 max-w-xl font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Turn a community need into a defined project.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-foreground sm:text-base">
              A meaningful CSR engagement needs more than a broad theme. SPCT can begin a
              discussion around a recorded area of work and explore whether a suitable project
              can be shaped with a corporate partner, based on current needs and delivery
              capacity.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-foreground">
              Project scope, feasibility, resources and responsibilities should be reviewed
              before a proposal is presented as ready for funding.
            </p>
            <a
              href="#csr-enquiry"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
            >
              Discuss a project concept <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <div className="border-y border-brand-navy/20 bg-background/70 px-5 py-6 sm:px-7 sm:py-7">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-crimson">
              What a project brief should define
            </p>
            <div className="mt-5 grid gap-x-8 sm:grid-cols-2">
              <div className="border-t border-border py-4">
                <p className="font-serif text-2xl text-brand-crimson">01</p>
                <h3 className="mt-2 font-semibold text-brand-navy">Community need &amp; location</h3>
                <p className="mt-1 text-sm leading-6 text-foreground">
                  The issue being addressed and the specific community or area involved.
                </p>
              </div>
              <div className="border-t border-border py-4">
                <p className="font-serif text-2xl text-brand-crimson">02</p>
                <h3 className="mt-2 font-semibold text-brand-navy">Beneficiaries &amp; activities</h3>
                <p className="mt-1 text-sm leading-6 text-foreground">
                  Who the project is intended to reach and what will be delivered.
                </p>
              </div>
              <div className="border-t border-border py-4">
                <p className="font-serif text-2xl text-brand-crimson">03</p>
                <h3 className="mt-2 font-semibold text-brand-navy">Timeline &amp; budget</h3>
                <p className="mt-1 text-sm leading-6 text-foreground">
                  A realistic implementation period, cost breakdown and agreed responsibilities.
                </p>
              </div>
              <div className="border-t border-border py-4">
                <p className="font-serif text-2xl text-brand-crimson">04</p>
                <h3 className="mt-2 font-semibold text-brand-navy">Outcomes &amp; reporting</h3>
                <p className="mt-1 text-sm leading-6 text-foreground">
                  The intended results and how activities, progress and expenditure will be evidenced.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background" aria-labelledby="documented-work-title">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Experience &amp; evidence
              </p>
              <h2
                id="documented-work-title"
                className="mt-3 max-w-md font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
              >
                Work that can be traced to real activities.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-foreground">
                A few examples from SPCT's available programme records and public coverage.
                Each reference is dated and linked to its source so that partners can understand
                what the record documents.
              </p>
            </div>

            <div className="border-t border-brand-navy/20">
              {documentedWork.map((item) => (
                <article
                  key={item.title}
                  className="grid gap-3 border-b border-border py-5 sm:grid-cols-[132px_1fr] sm:gap-6 sm:py-6"
                >
                  <p className="pt-1 text-[11px] font-bold leading-5 tracking-[0.1em] text-brand-crimson">
                    {item.date}
                  </p>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-foreground">
                      {item.context}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                      {item.sources.map((source) => (
                        <a
                          key={source.url}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
                        >
                          {source.label}
                          <ExternalLink aria-hidden="true" className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <p className="mt-5 text-xs leading-5 text-foreground/70">
            These references document specific past activities. They do not confirm current
            programme schedules, service availability, an ongoing institutional partnership or
            the present status of every initiative.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-mist" aria-labelledby="accountability-title">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Governance &amp; accountability
            </p>
            <h2
              id="accountability-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Clear documentation, from planning to reporting.
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground sm:text-base">
              Corporate due diligence and project reporting should be based on current records,
              agreed responsibilities and supporting evidence. Relevant documents can be reviewed
              with SPCT during an initial partnership discussion.
            </p>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <h3 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                Organisational documents to review
              </h3>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {[
                  "Trust registration certificate and governing documents",
                  "PAN and applicable tax registrations or exemption approvals",
                  "CSR registration information and number, where applicable",
                  "Current governing-body and authorised-signatory details",
                  "Audited financial statements and annual reports",
                ].map((item) => (
                  <li key={item} className="py-3 text-sm leading-6 text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                Project-level accountability
              </h3>
              <div className="mt-4 divide-y divide-border border-y border-border">
                <div className="py-3">
                  <p className="font-semibold text-brand-navy">Planning &amp; approval</p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    An agreed project scope, objectives, budget, timeline and roles.
                  </p>
                </div>
                <div className="py-3">
                  <p className="font-semibold text-brand-navy">Implementation records</p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    Dated activity updates, milestones and supporting records.
                  </p>
                </div>
                <div className="py-3">
                  <p className="font-semibold text-brand-navy">Financial reporting</p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    Expenditure records against the approved project budget.
                  </p>
                </div>
                <div className="py-3">
                  <p className="font-semibold text-brand-navy">Monitoring &amp; closure</p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    Agreed indicators, outcome evidence and a project completion report.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-5 text-xs leading-5 text-foreground/70">
            This page does not certify CSR eligibility or tax-exemption status. Any such claim
            should be supported by current documents and reviewed against the applicable
            requirements before an engagement is agreed.
          </p>
        </div>
      </section>

      <section id="csr-enquiry" className="bg-background" aria-labelledby="csr-enquiry-title">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:px-8 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Start a conversation
            </p>
            <h2
              id="csr-enquiry-title"
              className="mt-3 max-w-md font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Let's explore how we could work together.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-foreground sm:text-base">
              Tell us about your organisation, CSR priorities and the kind of collaboration you
              would like to discuss. The SPCT team can then follow up on the next steps.
            </p>
            <div className="mt-7 border-t border-border pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-foreground/60">
                Contact SPCT
              </p>
              <a
                href={"mailto:" + trustInfo.email}
                className="mt-2 block text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson"
              >
                {trustInfo.email}
              </a>
              <a
                href={"tel:" + trustInfo.phone}
                className="mt-2 block text-sm font-semibold text-brand-navy hover:text-brand-crimson"
              >
                {trustInfo.phoneDisplay}
              </a>
            </div>
          </div>

          <form
            onSubmit={handleCsrSubmit}
            className="border-y border-border py-6 sm:py-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-brand-navy">
                Company / Organisation *
                <input
                  name="organisation"
                  type="text"
                  required
                  placeholder="Organisation name"
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-surface px-3.5 text-sm font-normal"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Contact person *
                <input
                  name="contactPerson"
                  type="text"
                  required
                  placeholder="Full name"
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-surface px-3.5 text-sm font-normal"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Work email *
                <input
                  name="workEmail"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-surface px-3.5 text-sm font-normal"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Phone number
                <input
                  name="phone"
                  type="tel"
                  placeholder="Contact number"
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-surface px-3.5 text-sm font-normal"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Area of interest
                <select
                  name="focusArea"
                  defaultValue=""
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-surface px-3.5 text-sm font-normal"
                >
                  <option value="">Select an area</option>
                  <option>Education &amp; Child Development</option>
                  <option>Skills &amp; Livelihood Development</option>
                  <option>Healthcare &amp; Medical Support</option>
                  <option>Rural &amp; Community Development</option>
                  <option>More than one area / Not sure yet</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Type of collaboration
                <select
                  name="collaborationType"
                  defaultValue=""
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-surface px-3.5 text-sm font-normal"
                >
                  <option value="">Select a preference</option>
                  <option>Discuss an existing programme area</option>
                  <option>Develop a project together</option>
                  <option>Explore a wider partnership</option>
                  <option>Other / Not sure yet</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Indicative budget (optional)
                <input
                  name="budget"
                  type="text"
                  placeholder="Approximate range, if known"
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-surface px-3.5 text-sm font-normal"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Expected timeline (optional)
                <input
                  name="timeline"
                  type="text"
                  placeholder="e.g. next quarter / FY 2027–28"
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-surface px-3.5 text-sm font-normal"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-semibold text-brand-navy">
              Message *
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell us about your CSR priorities, intended geography or project idea."
                className="mt-1.5 w-full rounded-lg border border-input bg-surface p-3.5 text-sm font-normal"
              />
            </label>
            <button
              type="submit"
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              Prepare Email Enquiry
            </button>
            <p className="mt-3 text-xs leading-5 text-foreground/70">
              This form opens your default email application with the details filled in. The
              website does not send or store your enquiry; review and send the email yourself.
            </p>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}
