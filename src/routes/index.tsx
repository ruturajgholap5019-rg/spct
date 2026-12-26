import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "@/components/spct/PageLayout";
import { GalleryPreview } from "@/components/spct/GalleryPreview";
import { CommunityStories, GivingSupport } from "@/components/spct-home/community-and-giving";
import { HeroSection, LegacyStrip } from "@/components/spct-home/hero-legacy";
import { CourseFinder, ProgramExplorer } from "@/components/spct-home/programs-and-courses";
import { TestimonialsSection } from "@/components/spct-home/testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shankarrao Patil Charitable Trust | Indapur" },
      {
        name: "description",
        content:
          "Explore SPCT's work across education, skill development, healthcare and rural community initiatives in Indapur, Maharashtra.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageLayout>
      <HeroSection />
      <LegacyStrip />
      <ProgramExplorer />
      <CourseFinder />
      <GalleryPreview />
      <CommunityStories />
      <GivingSupport />
      <TestimonialsSection />
    </PageLayout>
  );
}
