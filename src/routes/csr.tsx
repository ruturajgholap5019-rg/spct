import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import { type FormEvent } from "react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/csr")({
  head: () => ({
    meta: [
      { title: "CSR & Partnerships | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Explore potential CSR collaboration areas with Shankarrao Patil Charitable Trust in education, skills, healthcare and rural community development.",
      },
    ],
  }),
  component: CsrPage,
});

const collaborationAreas = [
  {
    title: "Education & Child Development",
    description:
      "Explore potential support for learning continuity, student assistance and educational opportunities for rural and migrant-worker families.",
    to: "/programs/$slug" as const,
    params: { slug: "student-support" },
    label: "View education information",
  },
  {
    title: "Skills & Livelihood Development",
    description:
      "Discuss vocational learning and practical skills in digital literacy, accounting, fashion, garment-related and personal-care areas.",
    to: "/programs/$slug" as const,
    params: { slug: "women-skills" },
    label: "View skills information",
  },
  {
    title: "Healthcare & Medical Support",
    description:
      "Discuss rural health outreach and the healthcare activities described in the Trust's programme records.",
    to: "/programs/$slug" as const,
    params: { slug: "healthcare" },
    label: "View healthcare information",
  },
  {
    title: "Rural & Community Development",
    description:
      "Explore documented community activities, farmer awareness and other initiatives with a clear scope and evidence.",
    to: "/programs/$slug" as const,
    params: { slug: "community" },
    label: "View community information",
  },
];

function handleCsrSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = `CSR partnership enquiry — ${String(form.get("organisation") ?? "")}`;
  const body = [
    `Organisation: ${String(form.get("organisation") ?? "")}`,
    `Contact person: ${String(form.get("contactPerson") ?? "")}`,
    `Work email: ${String(form.get("workEmail") ?? "")}`,
    `Focus area: ${String(form.get("focusArea") ?? "")}`,
    "",
    "Message:",
    String(form.get("message") ?? ""),
  ].join("\n");

  window.location.href = `mailto:${trustInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function CsrPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="CSR & Partnerships"
        title="Explore meaningful collaboration in Indapur"
        description="SPCT's programme records cover education, vocational skills, healthcare and rural community initiatives. Corporate engagement should begin with a clearly defined scope, current evidence and appropriate documentation."
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Areas for Collaboration
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
              Start with a programme area
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              These are areas for discussion, not a list of certified CSR projects or a claim that
              funding is currently being accepted for each activity.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {collaborationAreas.map((area) => (
              <article
                key={area.title}
                className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm"
              >
                <h3 className="font-serif text-xl font-semibold text-brand-navy">{area.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{area.description}</p>
                <Link
                  to={area.to}
                  params={area.params}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
                >
                  {area.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Project Documentation
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy">
                Review documents before entering an engagement
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                CSR eligibility, registrations, tax approvals, government scheme status and project
                outcomes should be assessed against current certificates, agreements and reports.
                Please request the relevant documents from the Trust before relying on any
                compliance or impact statement.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-border bg-surface p-6">
              <h3 className="font-serif text-lg font-semibold text-brand-navy">
                What to request
              </h3>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
                <li>Current trust registration and governing documents</li>
                <li>Applicable tax and CSR registrations/certificates</li>
                <li>Project scope, budget and implementation period</li>
                <li>Activity reports and supporting outcome records</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-brand-navy">
              CSR Partner Enquiry
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Share your organisation's details and the area you would like to discuss.
            </p>
          </div>

          <form
            onSubmit={handleCsrSubmit}
            className="mt-6 space-y-4 rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-brand-navy">
                Company / Organisation
                <input
                  name="organisation"
                  type="text"
                  required
                  placeholder="Organisation name"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Contact Person
                <input
                  name="contactPerson"
                  type="text"
                  required
                  placeholder="Full name"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-brand-navy">
                Work Email
                <input
                  name="workEmail"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Focus Area
                <input
                  name="focusArea"
                  type="text"
                  placeholder="Education / Skills / Healthcare / Community"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold text-brand-navy">
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your CSR goals or timeline"
                className="mt-1.5 w-full rounded-xl border border-input bg-background p-3.5 text-sm"
              />
            </label>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-bold text-primary-foreground"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              Prepare Email Enquiry
            </button>
            <p className="text-xs leading-5 text-muted-foreground">
              This opens your default email application with the details filled in. Your enquiry is
              not sent or stored by this website; you must review and send the email yourself.
            </p>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}
