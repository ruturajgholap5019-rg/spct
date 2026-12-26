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

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { area: "Accounting skills", story: "SPCT course-fee support helped a learner develop practical accounting skills through Tally training." },
            { area: "Computer learning", story: "A learner is pursuing Computer Hardware &amp; Networking with support from the Trust." },
            { area: "Residential student support", story: "Hostel support and access to sports and indoor recreation form part of a student’s experience." },
            { area: "Learning environment", story: "Safe drinking water and residential study support contribute to students’ day-to-day learning environment." },
          ].map((item) => (
            <article key={item.area} className="flex min-h-[250px] flex-col rounded-[1.4rem] border border-border bg-surface p-6 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-crimson">Participant experience</span>
              <span aria-hidden="true" className="mt-5 font-serif text-4xl leading-none text-brand-crimson/50">“</span>
              <p className="mt-2 flex-1 text-sm leading-7 text-foreground/85">{item.story}</p>
              <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-brand-navy">{item.area}</p>
              <p className="mt-1 text-xs text-muted-foreground">Shared anonymously; not a direct quotation.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
