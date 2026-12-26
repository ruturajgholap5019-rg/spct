import { createFileRoute } from "@tanstack/react-router";

import { CommunityStories, GivingSupport } from "@/components/spct-home/community-and-giving";
import { SiteFooter, SiteHeader } from "@/components/spct-home/site-chrome";
import { HeroSection, LegacyStrip } from "@/components/spct-home/hero-legacy";
import { CourseFinder, ProgramExplorer } from "@/components/spct-home/programs-and-courses";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shankarrao Patil Charitable Trust | Indapur" },
      {
        name: "description",
        content:
          "Education, vocational training, student support and community health for families in Indapur, Maharashtra.",
      },
      { property: "og:title", content: "Shankarrao Patil Charitable Trust | Indapur" },
      {
        property: "og:description",
        content: "Education, skills and care for every family in Indapur, Maharashtra.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <LegacyStrip />
        <ProgramExplorer />
        <CourseFinder />
        <CommunityStories />
        <GivingSupport />
      </main>
      <SiteFooter />
    </>
  );
}
