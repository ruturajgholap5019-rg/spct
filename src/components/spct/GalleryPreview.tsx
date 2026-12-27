import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { galleryItems } from "@/data/media";

export function GalleryPreview() {
  const featuredItems = galleryItems.slice(0, 3);

  return (
    <section
      className="border-y border-border bg-surface"
      aria-labelledby="gallery-preview-title"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              From the media archive
            </p>
            <h2
              id="gallery-preview-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl"
            >
              Moments from SPCT activities
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Photographs, videos and news from the Trust’s work in and around Indapur.
            </p>
          </div>
          <Link
            to="/media"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-crimson"
          >
            Explore all media <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {featuredItems.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-2xl border border-border bg-background"
            >
              <img
                src={item.image}
                alt={item.title}
                className="block h-auto w-full"
                loading="lazy"
              />
              <figcaption className="px-4 py-4 sm:px-5">
                <p className="font-serif text-lg font-semibold text-brand-navy">
                  {item.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
