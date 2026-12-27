import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram, PlayCircle, Youtube } from "lucide-react";
import { useState } from "react";

import { PageLayout } from "@/components/spct/PageLayout";
import {
  featuredPhotos,
  galleryItems,
  newsItems,
  videoItems,
  type GalleryCategory,
} from "@/data/media";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media | Shankarrao Patil Charitable Trust" },
      {
        name: "description",
        content:
          "Photographs, videos and media coverage from Shankarrao Patil Charitable Trust activities in Indapur.",
      },
    ],
  }),
  component: MediaPage,
});

const mediaFilters: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All photographs" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "health", label: "Healthcare" },
  { id: "community", label: "Community" },
];

function MediaPage() {
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const visiblePhotos =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);
  const shownPhotos = visiblePhotos.slice(0, visibleCount);
  const illustratedNews = newsItems.filter((item) => item.image);
  const otherCoverage = newsItems.filter((item) => !item.image);

  return (
    <PageLayout>
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10 lg:px-8">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[2fr_1fr]">
            <figure className="group relative overflow-hidden rounded-[1.5rem] bg-brand-navy">
              <a
                href={featuredPhotos[0].image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open featured SPCT archive photograph"
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                <img
                  src={featuredPhotos[0].image}
                  alt={featuredPhotos[0].alt}
                  className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </a>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/10 to-transparent" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white sm:p-7 lg:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/80">
                  Shankarrao Patil Charitable Trust
                </p>
                <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">Media</h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
                  Photographs, videos and news from SPCT’s work in and around Indapur.
                </p>
              </figcaption>
            </figure>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:grid-rows-2">
              {featuredPhotos.slice(1).map((photo) => (
                <figure
                  key={photo.image}
                  className="overflow-hidden rounded-[1.25rem] bg-mist"
                >
                  <a
                    href={photo.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open featured archive photograph: ${photo.alt}`}
                    className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                  >
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      className="block h-auto w-full"
                    />
                  </a>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-mist" aria-labelledby="photo-archive-title">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                From the archive
              </p>
              <h2
                id="photo-archive-title"
                className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl"
              >
                Photographs
              </h2>
            </div>
            <div
              role="group"
              aria-label="Filter photographs"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"
            >
              {mediaFilters.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={filter === tab.id}
                  onClick={() => {
                    setFilter(tab.id);
                    setVisibleCount(6);
                  }}
                  className={`border-b-2 pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    filter === tab.id
                      ? "border-brand-crimson text-brand-navy"
                      : "border-transparent text-muted-foreground hover:text-brand-navy"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a
              href="https://www.instagram.com/shankarraopatilcharitabletrust/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-navy transition-colors hover:text-brand-crimson"
            >
              <Instagram aria-hidden="true" className="h-4 w-4" />
              More photographs on Instagram <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.facebook.com/spctorg/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-navy transition-colors hover:text-brand-crimson"
            >
              <Facebook aria-hidden="true" className="h-4 w-4" />
              SPCT on Facebook <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-7 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shownPhotos.map((item) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-[1.25rem] border border-border bg-surface"
              >
                <a
                  href={item.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open photograph: ${item.title}`}
                  className="block bg-[#eeeae3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="block h-auto w-full"
                    loading="lazy"
                  />
                </a>
                <figcaption className="px-4 py-4 sm:px-5">
                  <h3 className="font-serif text-lg font-semibold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
          {visiblePhotos.length === 0 && (
            <p className="mt-8 text-sm text-muted-foreground">
              No photographs are listed in this category yet.
            </p>
          )}
          {visiblePhotos.length > 6 && (
            <div className="mt-8 flex justify-center">
              {visibleCount < visiblePhotos.length ? (
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => Math.min(count + 6, visiblePhotos.length))}
                  className="inline-flex items-center gap-2 border-b border-brand-navy/30 pb-1 text-sm font-bold text-brand-navy transition-colors hover:border-brand-crimson hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View more photographs
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setVisibleCount(6);
                    document.getElementById("photo-archive-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="inline-flex items-center gap-2 border-b border-brand-navy/30 pb-1 text-sm font-bold text-brand-navy transition-colors hover:border-brand-crimson hover:text-brand-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Show fewer photographs
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="bg-background" aria-labelledby="video-archive-title">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-brand-crimson">
                <PlayCircle aria-hidden="true" className="h-5 w-5" />
                <p className="text-xs font-bold uppercase tracking-[0.16em]">Watch</p>
              </div>
              <h2
                id="video-archive-title"
                className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl"
              >
                Videos
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                The channel records student learning and scholarship support, Ojas Bal Sanskar Kendra, vocational courses, the Unmesh Skill Festival, healthcare activities, robotics education and community events. Swipe across to watch the videos.
              </p>
            </div>
            <a
              href="https://www.youtube.com/@spctngo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-crimson"
            >
              YouTube channel <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-7 -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
            {videoItems.map((video) => (
              <article
                key={video.id}
                className="w-[min(86vw,560px)] shrink-0 snap-start overflow-hidden rounded-[1.25rem] border border-border bg-surface"
              >
                <div className="overflow-hidden bg-black">
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    className="aspect-video w-full"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="px-4 py-4 sm:px-5">
                  <h3 className="font-serif text-lg font-semibold text-brand-navy">
                    {video.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {video.description}
                  </p>
                </div>
              </article>
            ))}
            <a
              href="https://www.youtube.com/@spctngo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-[min(72vw,300px)] shrink-0 snap-start flex-col justify-between rounded-[1.25rem] border border-brand-navy/15 bg-mist p-5 transition-colors hover:border-brand-crimson/40 sm:p-6"
            >
              <div>
                <Youtube aria-hidden="true" className="h-7 w-7 text-brand-crimson" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-brand-navy">
                  More from SPCT
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Visit the official channel for additional videos and uploads.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-navy">
                Explore YouTube <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-mist" aria-labelledby="news-archive-title">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson">
                Press &amp; updates
              </p>
              <h2
                id="news-archive-title"
                className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl"
              >
                News about SPCT
              </h2>
            </div>
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {illustratedNews.length} illustrated reports
            </span>
          </div>

          <div className="mt-7 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {illustratedNews.map((news) => (
              <article
                key={news.id}
                className="overflow-hidden rounded-[1.25rem] border border-border bg-surface"
              >
                <a
                  href={news.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open report: ${news.title}`}
                  className="group block overflow-hidden bg-[#eeeae3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                >
                  <img
                    src={news.image}
                    alt={news.imageAlt || news.title}
                    className="block aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </a>
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-crimson">
                      {news.source}
                    </p>
                    <time className="text-xs font-semibold text-muted-foreground">
                      {news.date}
                    </time>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-brand-navy">
                    {news.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {news.summary}
                  </p>
                  <p className="mt-3 text-[11px] leading-5 text-muted-foreground">
                    {news.imageCredit}
                  </p>
                  <a
                    href={news.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-crimson"
                  >
                    Read report <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {otherCoverage.length > 0 && (
            <div className="mt-10 border-t border-brand-navy/10 pt-6">
              <h3 className="font-serif text-xl font-semibold text-brand-navy">
                More published coverage
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                Additional reports are linked here where a matching publisher photograph was not available to include in the image archive.
              </p>
              <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {otherCoverage.map((news) => (
                  <a
                    key={news.id}
                    href={news.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 border-b border-brand-navy/10 pb-3 text-sm transition-colors hover:text-brand-crimson"
                  >
                    <span>
                      <span className="block text-xs font-semibold text-muted-foreground">
                        {news.source} · {news.date}
                      </span>
                      <span className="mt-1 block font-semibold text-brand-navy group-hover:text-brand-crimson">
                        {news.title}
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
