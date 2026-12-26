import { Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake } from "lucide-react";

import { getPublishedTestimonials, testimonials } from "@/data/trust";

export function TestimonialsSection() {
  const publishedTestimonials = getPublishedTestimonials(testimonials);

  return (
    <section
      className="border-t border-border bg-background"
      aria-labelledby="testimonials-title"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
            Testimonials
          </p>
          <h2
            id="testimonials-title"
            className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
          >
            Experiences that deserve to be shared with care
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            The people and families connected with SPCT are at the heart of its work. Their
            experiences will be shared here only after the story, attribution and any photographs
            have been reviewed and approved by the people involved.
          </p>
        </div>

        {publishedTestimonials.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {publishedTestimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-[1.5rem] border border-border bg-surface p-6 sm:p-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">
                  Participant experience
                </p>
                <p className="mt-4 text-base leading-7 text-foreground/85">{item.story}</p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold text-brand-navy">{item.name}</p>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-4xl rounded-[1.5rem] border border-dashed border-brand-navy/20 bg-surface px-6 py-8 text-center sm:px-10 sm:py-10">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-brand-navy">
              <HeartHandshake aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-serif text-xl font-semibold text-brand-navy">
              Community voices, shared with permission
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              We are preparing this space for participant experiences that have been checked and
              approved for publication. Names, photographs and personal details will appear only
              when the people involved have given their permission.
            </p>
            <Link
              to="/media"
              className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-crimson/60 underline-offset-4 transition-colors hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Explore SPCT activities and media <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
