import { Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake } from "lucide-react";

import { getPublishedTestimonials, testimonials } from "@/data/trust";

export function TestimonialsSection() {
  const publishedTestimonials = getPublishedTestimonials(testimonials);

  return (
    <section className="border-t border-border bg-background" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-11 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">Testimonials</p>
            <h2 id="testimonials-title" className="mt-2 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
              Community voices, shared with permission
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Participant experiences are published only after the story, attribution and any photographs have been reviewed and approved.
            </p>
          </div>
          <Link to="/media" className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 hover:text-brand-crimson">
            Explore SPCT activities <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {publishedTestimonials.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {publishedTestimonials.map((item) => (
              <article key={item.name} className="rounded-2xl border border-border bg-surface p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">Participant experience</p>
                <p className="mt-3 text-sm leading-6 text-foreground/85">{item.story}</p>
                <div className="mt-4 border-t border-border pt-3">
                  <p className="text-sm font-semibold text-brand-navy">{item.name}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-dashed border-brand-navy/20 bg-surface px-5 py-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-brand-navy">
              <HeartHandshake aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold text-brand-navy">Stories shared respectfully</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Approved participant stories will appear here. Names, photographs and personal details are not published without permission.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
