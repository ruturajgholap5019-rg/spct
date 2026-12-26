import { createFileRoute } from "@tanstack/react-router";
import { Newspaper, PlayCircle } from "lucide-react";
import { useState } from "react";

import { PageHero, PageLayout } from "@/components/spct/PageLayout";
import { galleryItems, newsItems, videoItems, type GalleryCategory } from "@/data/media";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [{ title: "Video & Media Gallery | Shankarrao Patil Charitable Trust" }],
  }),
  component: MediaPage,
});

const mediaFilters: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "skills", label: "Education & Skills" },
  { id: "kopivarchi", label: "Kopivarchi Shala" },
  { id: "women", label: "Women Empowerment" },
  { id: "health", label: "Health" },
];

function MediaPage() {
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const visiblePhotos =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <PageLayout>
      <PageHero
        eyebrow="Video & Media Gallery"
        title="Field stories, photos, and news coverage"
        description="Explore highlights from SPCT’s skill classrooms, Kopivarchi Shala study centers, women empowerment batches, and Arogya Kendra camps."
      />

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-brand-crimson">
            <PlayCircle aria-hidden="true" className="h-5 w-5" />
            <p className="text-sm font-bold uppercase tracking-[0.16em]">Videos</p>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">Featured Videos</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {videoItems.map((video) => (
              <div key={video.id} className="overflow-hidden rounded-[1.5rem] border border-border bg-surface p-5 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-crimson">{video.category}</span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-brand-navy">{video.title}</h3>
                {video.embedUrl ? (
                  <div className="mt-4 overflow-hidden rounded-xl border border-border">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      className="aspect-video w-full"
                      sandbox="allow-scripts allow-presentation allow-popups"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground">{video.status}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-crimson">Photo Gallery</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">Across Indapur &amp; Villages</h2>
            </div>
            <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
              {mediaFilters.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                    filter === tab.id
                      ? "border-brand-navy bg-brand-navy text-primary-foreground"
                      : "border-brand-navy/15 bg-surface text-brand-navy"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((item) => (
              <figure key={item.id} className="overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-sm">
                <img
                  src={item.image}
                  alt={item.title}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="p-5">
                  <p className="font-serif text-lg font-semibold text-brand-navy">{item.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-brand-crimson">
            <Newspaper aria-hidden="true" className="h-5 w-5" />
            <p className="text-sm font-bold uppercase tracking-[0.16em]">Media Coverage</p>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">In the News</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {newsItems.map((news) => (
              <article key={news.id} className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-crimson">{news.outlet}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-brand-navy">{news.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{news.summary}</p>
                <p className="mt-3 text-xs font-semibold text-brand-navy">{news.status}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
