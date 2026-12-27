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
          "Explore SPCT's Akshay Shikshan Yojana, Arogya Kendra and Rural Village Projects, and discuss a CSR partnership in Indapur.",
      },
    ],
  }),
  component: CsrPage,
});

const flagshipProjects = [
  {
    number: "01",
    title: "Akshay Shikshan Yojana",
    image: "/spct-media/csr/shikshan/pic3.webp",
    alt: "Students taking part in an education activity from SPCT's archive",
    description:
      "SPCT's earlier records describe educational assistance for students facing financial hardship, including support connected with course fees. Current criteria and availability need to be confirmed before a new project is proposed.",
    to: "/programs/$slug" as const,
    params: { slug: "student-support" },
    linkLabel: "Explore the education initiative",
  },
  {
    number: "02",
    title: "SPCT Arogya Kendra",
    image: "/spct-media/csr/women/pic3.webp",
    alt: "An SPCT archive collage showing a clinic gathering, a field health check and press coverage",
    description:
      "SPCT's earlier CSR material describes a primary health centre and mobile-clinic outreach intended to bring healthcare closer to sugarcane workers and their families. A dated health activity is documented below.",
    to: "/programs/$slug" as const,
    params: { slug: "healthcare" },
    linkLabel: "Explore the healthcare initiative",
  },
  {
    number: "03",
    title: "Rural Village Projects",
    image: "/spct-media/csr/women/pic4-rural.webp",
    alt: "Rural community activity from SPCT's archive",
    description:
      "SPCT's former website refers to village-level work involving women's skills, environmental awareness and agricultural technologies for farmers. Specific village locations and outcomes still need to be documented.",
    to: "/programs/$slug" as const,
    params: { slug: "rural-village-projects" },
    linkLabel: "Explore rural village projects",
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
    "Project of interest: " + String(form.get("project") ?? ""),
    "Indicative budget: " + String(form.get("budget") ?? ""),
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
        <div className="mx-auto grid w-full max-w-7xl items-center gap-9 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson">
              <span className="h-px w-8 bg-brand-crimson" />
              CSR &amp; Partnerships
              <span className="text-foreground/40">/</span>
              <span className="tracking-[0.1em] text-foreground/60">Indapur</span>
            </p>
            <h1
              id="csr-title"
              className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-brand-navy sm:text-4xl lg:text-[3.25rem]"
            >
              Partnerships that begin with local needs.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-foreground sm:text-lg sm:leading-8">
              SPCT's work has included educational assistance, healthcare for sugarcane-worker
              families and village-level initiatives. We welcome conversations with companies
              interested in shaping practical projects with communities in and around Indapur.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#csr-enquiry"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90"
              >
                Discuss a CSR partnership <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                to="/programs"
                className="text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
              >
                View SPCT's work
              </Link>
            </div>
          </div>

          <figure className="grid grid-cols-[1.15fr_0.85fr] grid-rows-2 gap-2 sm:gap-3" aria-label="Photographs from SPCT's education, healthcare and rural community work">
            <div className="row-span-2 overflow-hidden bg-mist">
              <img src="/spct-media/csr/shikshan/pic4.webp" alt="Education initiative photograph from SPCT's archive" className="h-full min-h-[260px] w-full object-cover sm:min-h-[340px] lg:min-h-[390px]" fetchPriority="high" />
            </div>
            <div className="overflow-hidden bg-mist">
              <img src="/spct-media/csr/arogya/pic3.webp" alt="Healthcare initiative photograph from SPCT's archive" className="h-full min-h-[126px] w-full object-cover sm:min-h-[165px] lg:min-h-[190px]" loading="lazy" />
            </div>
            <div className="overflow-hidden bg-mist">
              <img src="/spct-media/csr/women/pic4-rural.webp" alt="Rural community initiative photograph from SPCT's archive" className="h-full min-h-[126px] w-full object-cover sm:min-h-[165px] lg:min-h-[190px]" loading="lazy" />
            </div>
          </figure>
        </div>
      </section>

      <section className="border-b border-border bg-background" aria-labelledby="projects-title">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                SPCT initiatives
              </p>
              <h2
                id="projects-title"
                className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
              >
                Initiatives from SPCT's work.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground sm:text-base">
                These examples come from SPCT's programme history. A new CSR proposal should be
                developed with a defined community, project scope, budget, timeline and outcomes.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {flagshipProjects.map((project) => (
              <article
                key={project.number}
                className="flex h-full flex-col overflow-hidden border border-border bg-surface"
              >
                <div className="flex h-[150px] items-center justify-center overflow-hidden bg-mist p-2">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-crimson">
                    Programme history · {project.number}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-brand-navy">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-foreground">
                    {project.description}
                  </p>
                  <Link
                    to={project.to}
                    params={project.params}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
                  >
                    {project.linkLabel}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-mist" aria-labelledby="impact-title">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Selected activity records
            </p>
            <h2
              id="impact-title"
              className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Work with a public record.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground sm:text-base">
              Dated public reports offer a view of specific activities in SPCT's history.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="flex flex-col border border-border bg-surface p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                29 January 2025 · Local report
              </p>
              <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-brand-navy">
                Kopivarchi Shala &amp; Ojas Bal Sanskar Kendra
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-foreground">
                A local report names both initiatives in connection with children of sugarcane-worker
                families. It does not provide current centre schedules or verified beneficiary totals.
              </p>
              <a
                href="https://shivsrusthi.blogspot.com/2025/01/blog-post_47.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
              >
                Read the local report <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </article>

            <article className="flex flex-col border border-border bg-surface p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                15 February 2026 · Indapur
              </p>
              <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-brand-navy">
                Parenting &amp; tomorrow's technology workshop
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-foreground">
                SPCT and Vidyarthi Sahayyak Samiti jointly organised this one-time workshop. It is
                an example of a specific collaboration, not an ongoing institutional partnership.
              </p>
              <a
                href="https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson"
              >
                Read the Sakal report <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background" aria-labelledby="partnership-title">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-9 sm:px-6 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:py-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Accountability &amp; partnership approach
            </p>
            <h2
              id="partnership-title"
              className="mt-2 max-w-xl font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              A clear plan, shared from the start.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-foreground sm:text-base">
              Each proposed collaboration can be shaped with the partner around the needs of a
              specific community and the outcomes the project is intended to achieve.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="font-serif text-2xl text-brand-crimson">01</p>
                <h3 className="mt-2 font-semibold text-brand-navy">Scope together</h3>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  Identify the location, community, need and activities.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-brand-crimson">02</p>
                <h3 className="mt-2 font-semibold text-brand-navy">Agree the plan</h3>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  Define the budget, duration, responsibilities and intended outcomes.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-brand-crimson">03</p>
                <h3 className="mt-2 font-semibold text-brand-navy">Record progress</h3>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  Set how activities, beneficiaries, expenditure and results will be documented.
                </p>
              </div>
            </div>
          </div>

          <aside className="border border-border bg-mist p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
              A project plan can include
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy">
              Clarity for every partner.
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-foreground">
              <li className="border-b border-border pb-3">Community, location and intended beneficiaries</li>
              <li className="border-b border-border pb-3">Activities, deliverables and project duration</li>
              <li className="border-b border-border pb-3">Proposed budget and responsibilities</li>
              <li className="border-b border-border pb-3">Progress measures and supporting records</li>
              <li>Completion review and utilisation reporting</li>
            </ul>
            <p className="mt-4 text-xs leading-5 text-foreground">
              Relevant trust, statutory and financial records can be discussed as part of partner
              due diligence.
            </p>
          </aside>
        </div>
      </section>

      <section id="csr-enquiry" className="bg-background" aria-labelledby="csr-enquiry-title">
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:px-8 lg:py-14">
          <div className="flex h-full flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Get in touch
            </p>
            <h2
              id="csr-enquiry-title"
              className="mt-3 max-w-md font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Let's discuss a project together.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-foreground sm:text-base">
              Tell us what your organisation hopes to support. Let's explore what is possible
              together.
            </p>
            <div className="mt-5 border-t border-border pt-4">
              <a
                href={"mailto:" + trustInfo.email}
                className="block text-sm font-semibold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson"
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
            className="rounded-2xl border border-brand-navy/10 bg-mist p-5 sm:p-7"
          >
            <div className="mb-5 border-b border-brand-navy/10 pb-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                Partnership enquiry
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy">
                Share your project idea.
              </h3>
              <p className="mt-2 text-sm leading-6 text-foreground">
                Tell us a little about your organisation and what you are looking to support.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-brand-navy">
                Company / organisation *
                <input
                  name="organisation"
                  type="text"
                  required
                  placeholder="Organisation name"
                  className="mt-2 min-h-12 w-full rounded-lg border border-brand-navy/15 bg-surface px-3.5 text-sm font-normal text-brand-navy placeholder:text-foreground/55 transition focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Contact person *
                <input
                  name="contactPerson"
                  type="text"
                  required
                  placeholder="Full name"
                  className="mt-2 min-h-12 w-full rounded-lg border border-brand-navy/15 bg-surface px-3.5 text-sm font-normal text-brand-navy placeholder:text-foreground/55 transition focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Work email *
                <input
                  name="workEmail"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="mt-2 min-h-12 w-full rounded-lg border border-brand-navy/15 bg-surface px-3.5 text-sm font-normal text-brand-navy placeholder:text-foreground/55 transition focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Phone number
                <input
                  name="phone"
                  type="tel"
                  placeholder="Contact number"
                  className="mt-2 min-h-12 w-full rounded-lg border border-brand-navy/15 bg-surface px-3.5 text-sm font-normal text-brand-navy placeholder:text-foreground/55 transition focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Project of interest
                <select
                  name="project"
                  defaultValue=""
                  className="mt-2 min-h-12 w-full rounded-lg border border-brand-navy/15 bg-surface px-3.5 text-sm font-normal text-brand-navy transition focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                >
                  <option value="">Select a project</option>
                  <option>Akshay Shikshan Yojana</option>
                  <option>SPCT Arogya Kendra</option>
                  <option>Rural Village Projects</option>
                  <option>Discuss a new project</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Indicative budget (optional)
                <input
                  name="budget"
                  type="text"
                  placeholder="Approximate range"
                  className="mt-2 min-h-12 w-full rounded-lg border border-brand-navy/15 bg-surface px-3.5 text-sm font-normal text-brand-navy placeholder:text-foreground/55 transition focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy sm:col-span-2">
                Message *
                <textarea
                  name="message"
                  rows={3}
                  required
                  placeholder="Tell us briefly about your CSR priorities or project idea."
                  className="mt-2 w-full resize-y rounded-lg border border-brand-navy/15 bg-surface p-3.5 text-sm font-normal text-brand-navy placeholder:text-foreground/55 transition focus:border-brand-crimson focus:outline-none focus:ring-2 focus:ring-brand-crimson/15"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              Prepare email enquiry
            </button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}
