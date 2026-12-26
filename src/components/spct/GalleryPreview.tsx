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
    <section className="border-y border-border bg-surface" aria-labelledby="gallery-preview-title">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">
              Gallery &amp; field work
            </p>
            <h2 id="gallery-preview-title" className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
              Moments from SPCT activities
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Browse photographs and activity records shared by the Trust.
            </p>
          </div>
          <div role="group" aria-label="Filter gallery photos" className="flex flex-wrap gap-2">
            {galleryFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`min-h-10 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  filter === item.id
                    ? "border-brand-navy bg-brand-navy text-primary-foreground"
                    : "border-brand-navy/15 bg-background text-brand-navy hover:border-brand-navy/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {visibleItems.length > 0 ? (
          <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleItems.map((item) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-border bg-background transition-[border-color,box-shadow] duration-200 hover:border-brand-navy/25 hover:shadow-md"
              >
                <div className="overflow-hidden bg-mist">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-5 sm:p-6">
                  <p className="font-serif text-lg font-semibold text-brand-navy">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="mt-9 rounded-2xl border border-dashed border-brand-navy/20 bg-background px-6 py-8 text-sm leading-6 text-muted-foreground">
            There are no gallery items in this category yet. Choose another category to continue browsing.
          </p>
        )}

        <div className="mt-9 flex justify-center">
          <Link
            to="/media"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-background px-6 py-3 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            View Videos, Photos &amp; News <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
