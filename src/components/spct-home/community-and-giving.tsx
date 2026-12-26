import { Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake, Quote } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { testimonials, trustInfo } from "@/data/trust";

const presets = [500, 1000, 2500, 5000] as const;
type PresetAmount = (typeof presets)[number];
type CopyField = "bank" | "ifsc";

export function CommunityStories() {
  return (
    <section className="bg-background" aria-labelledby="stories-title">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Testimonials</p>
            <h2 id="stories-title" className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Voices from our community
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            Stories of learners and hostel residents supported by SPCT in Indapur.
          </p>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {testimonials.map((story) => (
            <article
              key={story.name}
              className="flex w-[275px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md lg:w-auto"
            >
              <div className="flex gap-2.5">
                <Quote aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                <p className="text-sm leading-6 text-foreground/85">{story.story}</p>
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <img
                  src={story.image}
                  alt={story.name}
                  className="h-11 w-11 shrink-0 rounded-xl border border-border object-cover object-top"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="truncate font-serif text-sm font-semibold text-brand-navy">{story.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{story.detail}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GivingSupport() {
  return (
    <section id="giving" className="bg-mist" aria-labelledby="giving-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_75px_-45px_rgba(15,61,104,0.45)]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-brand-navy p-6 text-primary-foreground sm:p-9 lg:p-11">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em]">
                <HeartHandshake aria-hidden="true" className="h-4 w-4" /> Support SPCT
              </p>
              <h2 id="giving-title" className="mt-5 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                Support practical community initiatives
              </h2>
              <p className="mt-4 text-base leading-7 text-primary-foreground/80">
                Contact the Trust to discuss support for education, vocational skills, healthcare
                and rural community initiatives in and around Indapur.
              </p>
              <div className="mt-7 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4">
                <p className="text-sm leading-6 text-primary-foreground/85">
                  Before transferring funds, confirm the current payment portal, bank beneficiary
                  details and applicable tax documentation directly with SPCT.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-navy">
                Donation information
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-brand-navy">
                Check the current instructions with the Trust
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Payment methods, bank details and tax-receipt eligibility must be verified before
                publication. We have therefore removed unconfirmed payment instructions and
                amount-to-impact estimates from this page.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`tel:${trustInfo.phone}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-bold text-primary-foreground"
                >
                  Call SPCT
                </a>
                <a
                  href={`mailto:${trustInfo.email}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-navy/20 bg-surface px-6 py-2.5 text-sm font-bold text-brand-navy"
                >
                  Email SPCT
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-6 py-2.5 text-sm font-bold text-brand-navy"
                >
                  Contact page <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
