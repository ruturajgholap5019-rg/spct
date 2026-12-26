import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { flagshipCsrProjects } from "@/data/programs";
import { credibilityBadges } from "@/data/trust";

export const Route = createFileRoute("/csr")({
  head: () => ({
    meta: [{ title: "CSR Partnerships | Shankarrao Patil Charitable Trust" }],
  }),
  component: CsrPage,
});

function CsrPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <PageLayout>
      <PageHero
        eyebrow="CSR Partnerships"
        title="Partner with SPCT for grassroots impact in Indapur"
        description="Collaborate on Kopivarchi Shala, Akshay Shikshan Yojana scholarships, women’s skill labs, and SPCT Arogya Kendra healthcare."
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-brand-navy">Credibility &amp; Registration</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {credibilityBadges.map((badge) => (
              <div key={badge.code} className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-center gap-2 text-brand-crimson">
                  <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                  <span className="text-sm font-bold uppercase tracking-wider">{badge.code}</span>
                </div>
                <h3 className="mt-3 font-serif text-lg font-semibold text-brand-navy">{badge.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{badge.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Flagship CSR Initiatives</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">Where CSR funding creates direct change</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {flagshipCsrProjects.map((project) => (
              <article key={project.title} className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-crimson">{project.focus}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-brand-navy">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.summary}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/about" className="text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4">
              Read About SPCT &amp; Board of Trustees
            </Link>
            <Link to="/media" className="text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4">
              See Field Photos &amp; Media Coverage
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-brand-navy">CSR Partner Enquiry</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Share your organization’s focus area and our team will follow up with project proposals and compliance documents.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-brand-navy">
                Company / Organization
                <input
                  type="text"
                  required
                  placeholder="Company name"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Contact Person
                <input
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
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Focus Area
                <input
                  type="text"
                  placeholder="Kopivarchi Shala / Skills / Health / Women"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold text-brand-navy">
              Message
              <textarea
                rows={4}
                placeholder="Tell us about your CSR goals or timeline"
                className="mt-1.5 w-full rounded-xl border border-input bg-background p-3.5 text-sm"
              />
            </label>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Submit CSR Enquiry
            </button>
            {submitted && (
              <p role="status" className="text-sm font-semibold text-brand-navy">
                Thank you. Your CSR enquiry details are ready—please also reach Mr. Tushar Ranjankar at 7057633555 or secretaryspct@gmail.com for immediate coordination.
              </p>
            )}
          </form>
        </div>
      </section>
    </PageLayout>
  );
}
