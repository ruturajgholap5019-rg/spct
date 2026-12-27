import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { type FormEvent } from "react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { trustInfo } from "@/data/trust";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Contact Shankarrao Patil Charitable Trust in Indapur for programme information, course enquiries and partnership discussions.",
      },
    ],
  }),
  component: ContactPage,
});

function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = `SPCT website enquiry — ${String(form.get("subject") ?? "General enquiry")}`;
  const body = [
    `Name: ${String(form.get("name") ?? "")}`,
    `Phone or email: ${String(form.get("contact") ?? "")}`,
    `Subject: ${String(form.get("subject") ?? "")}`,
    "",
    "Message:",
    String(form.get("message") ?? ""),
  ].join("\n");

  window.location.href = `mailto:${trustInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function ContactPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Contact"
        title="Connect with SPCT"
        description="Contact the Trust for information about its programmes, course areas, community activities or a possible partnership."
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <form
            onSubmit={handleContactSubmit}
            className="space-y-4 rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm sm:p-8"
          >
            <h2 className="font-serif text-2xl font-semibold text-brand-navy">Prepare an Enquiry</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-brand-navy">
                Your Name
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Full name"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
                />
              </label>
              <label className="text-sm font-semibold text-brand-navy">
                Phone or Email
                <input
                  name="contact"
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
                name="subject"
                type="text"
                placeholder="Programme / Course / Partnership / General"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm"
              />
            </label>
            <label className="block text-sm font-semibold text-brand-navy">
              Message
              <textarea
                name="message"
                rows={4}
                required
                placeholder="How can we help you?"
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

          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">Find SPCT</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-brand-navy">Visit our offices.</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                The Indapur address is the Trust's working office. The Pune address is the registered office.
                Open either map for directions before visiting.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-brand-navy">Direct Contact</h2>
              <p className="mt-2 text-sm text-muted-foreground">{trustInfo.contactPerson}</p>
              <div className="mt-4 space-y-2.5 text-sm">
                <a
                  href={`tel:${trustInfo.phone}`}
                  className="flex items-center gap-2 font-semibold text-brand-navy"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
                  {trustInfo.phoneDisplay}
                </a>
                <a
                  href={`mailto:${trustInfo.email}`}
                  className="flex items-center gap-2 font-semibold text-brand-navy"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
                  {trustInfo.email}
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
                <MapPin aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
                {trustInfo.offices.indapur.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {trustInfo.offices.indapur.address}
              </p>
              <a
                href={trustInfo.offices.indapur.mapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Open in Google Maps
              </a>
              <iframe
                title="Map to SPCT's Indapur working office"
                src={`${trustInfo.offices.indapur.mapsQuery.replace("https://maps.google.com/?q=", "https://maps.google.com/maps?q=")}&z=14&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="mt-5 h-56 w-full rounded-xl border border-border bg-mist"
              />
            </div>

            <div className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-brand-navy">
                <MapPin aria-hidden="true" className="h-4 w-4 text-brand-crimson" />
                {trustInfo.offices.pune.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {trustInfo.offices.pune.address}
              </p>
              <a
                href={trustInfo.offices.pune.mapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4"
              >
                Open in Google Maps
              </a>
              <iframe
                title="Map to SPCT's Pune registered office"
                src={`${trustInfo.offices.pune.mapsQuery.replace("https://maps.google.com/?q=", "https://maps.google.com/maps?q=")}&z=13&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="mt-5 h-56 w-full rounded-xl border border-border bg-mist"
              />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
