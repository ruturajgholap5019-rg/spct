import { Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake } from "lucide-react";

import { trustInfo } from "@/data/trust";
import { newsItems } from "@/data/media";

export function CommunityStories() {
  return (
    <section className="bg-background" aria-labelledby="stories-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Stories &amp; Media
            </p>
            <h2
              id="stories-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Follow the work as it happens
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Explore dated activities, photographs and published media coverage from SPCT.
              Personal stories and photographs are shared only after their details and consent
              have been confirmed.
            </p>
          </div>
          <div className="min-w-0">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">News &amp; updates</p>
              <span className="text-xs text-muted-foreground">Scroll to explore</span>
            </div>
            <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4" aria-label="Scrollable news and updates">
              {newsItems.map((item) => (
                <article key={item.id} className="w-[min(100%,36rem)] shrink-0 snap-start rounded-[1.75rem] border border-brand-navy/10 bg-mist p-6 sm:p-8 lg:p-9">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">
                    <span>{item.outlet}</span><span aria-hidden="true">·</span><span>{item.publicationDate}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">{item.title}</h3>
                  <p className="mt-2 text-xs font-semibold text-muted-foreground">Event: {item.eventDate}</p>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.summary}</p>
                  <p className="mt-4 border-l-2 border-brand-crimson/50 pl-3 text-xs leading-5 text-muted-foreground">{item.contextNote}</p>
                  <div className="mt-6 flex flex-wrap gap-4">
                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson">
                      Read original coverage <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                    <Link to="/media" className="inline-flex min-h-10 items-center text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson">All Stories &amp; Media</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GivingSupport() {
  return (
    <section id="giving" className="border-y border-border bg-mist" aria-labelledby="giving-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-[0_20px_60px_-42px_rgba(15,61,104,0.45)]">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="bg-brand-navy p-7 text-primary-foreground sm:p-9 lg:p-11">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em]">
                <HeartHandshake aria-hidden="true" className="h-4 w-4" /> Support SPCT
              </p>
              <h2 id="giving-title" className="mt-5 max-w-md font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                Be part of practical community support
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-primary-foreground/85">
                Speak with the Trust about supporting education, vocational skills, healthcare
                and rural community initiatives in and around Indapur.
              </p>
              <div className="mt-8 border-t border-primary-foreground/20 pt-5">
                <p className="text-sm leading-6 text-primary-foreground/80">
                  Please confirm current payment instructions, bank beneficiary details and any
                  applicable tax documentation directly with SPCT before transferring funds.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-11">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-crimson">
                Start a conversation
              </p>
              <h3 className="mt-3 max-w-lg font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
                Discuss the right way to contribute
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                Donation channels and tax-receipt eligibility are being confirmed before
                publication. Contact the Trust for current guidance and verified details.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`tel:${trustInfo.phone}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-crimson/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
                >
                  Call SPCT
                </a>
                <a
                  href={`mailto:${trustInfo.email}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-navy/20 bg-surface px-6 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Email SPCT
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-6 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
