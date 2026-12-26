import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { galleryItems, type GalleryCategory } from "@/data/media";

const galleryFilters: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "skills", label: "Education & Skills" },
  { id: "kopivarchi", label: "Kopivarchi Shala" },
  { id: "women", label: "Women Empowerment" },
  { id: "health", label: "Health" },
];

export function GalleryPreview() {
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const visibleItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <section className="border-b border-border bg-surface" aria-labelledby="gallery-preview-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Gallery &amp; field work</p>
            <h2 id="gallery-preview-title" className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Moments that matter
            </h2>
          </div>
          <div role="group" aria-label="Filter gallery photos" className="flex flex-wrap gap-2">
            {galleryFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition duration-200 ${
                  filter === item.id
                    ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-sm"
                    : "border-brand-navy/15 bg-background text-brand-navy hover:border-brand-navy/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="w-[270px] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:w-[300px]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="p-4">
                <p className="font-serif text-base font-semibold text-brand-navy">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            to="/media"
            className="inline-flex items-center gap-2 rounded-full border border-brand-navy/20 bg-surface px-6 py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-secondary"
          >
            View Videos, Photos &amp; News <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
