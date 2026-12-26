import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [{ title: "Contact Us | Shankarrao Patil Charitable Trust" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <PageLayout>
      <PageHero
        eyebrow="Contact Us"
        title="Connect with SPCT in Indapur or Pune"
        description="Reach out for course admissions, student hostel support, Kopivarchi Shala volunteering, CSR partnerships, or 80G donation receipts."
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm sm:p-8"
          >
            <h2 className="font-serif text-2xl font-semibold text-brand-navy">Send an Enquiry</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-brand-navy">
                Your Name
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Phone or Email
                <input
                  type="text"
                  required
                  placeholder="Phone number or email"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold text-brand-navy">
              Subject
              <input
                type="text"
                placeholder="Course enquiry / CSR / Donation / General"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
              />
            </label>
            <label className="block text-sm font-semibold text-brand-navy">
              Message
              <textarea
                rows={4}
                required
                placeholder="How can we help you?"
                className="mt-1.5 w-full rounded-xl border border-input bg-background p-3.5 text-sm"
              />
            </label>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Send Enquiry
            </button>
            {submitted && (
              <p role="status" className="text-sm font-semibold text-brand-navy">
                Thank you. For immediate assistance, please message us on WhatsApp or call {trustInfo.phone}.
              </p>
            )}
          </form>

          <div className="space-y-5">
            <div className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-brand-navy">Direct Contact</h2>
              <p className="mt-2 text-sm text-muted-foreground">{trustInfo.contactPerson}</p>
              <div className="mt-4 space-y-2.5 text-sm">
                <a href={`tel:${trustInfo.phone}`} className="flex items-center gap-2 font-semibold text-brand-navy">
                  <Phone aria-hidden="true" className="h-4 w-4 text-brand-crimson" /> {trustInfo.phoneDisplay}
                </a>
                <a href={`mailto:${trustInfo.email}`} className="flex items-center gap-2 font-semibold text-brand-navy">
                  <Mail aria-hidden="true" className="h-4 w-4 text-brand-crimson" /> {trustInfo.email}
                </a>
              </div>
              <a
                href={trustInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-primary-foreground"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-brand-navy">
                <MapPin aria-hidden="true" className="h-4 w-4 text-brand-crimson" /> {trustInfo.offices.indapur.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{trustInfo.offices.indapur.address}</p>
              <a
                href={trustInfo.offices.indapur.mapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Open in Google Maps
              </a>
            </div>

            <div className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-brand-navy">
                <MapPin aria-hidden="true" className="h-4 w-4 text-brand-crimson" /> {trustInfo.offices.pune.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{trustInfo.offices.pune.address}</p>
              <a
                href={trustInfo.offices.pune.mapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
