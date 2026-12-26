import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "@/components/spct/PageLayout";
import { GalleryPreview } from "@/components/spct/GalleryPreview";
import { CommunityStories, GivingSupport } from "@/components/spct-home/community-and-giving";
import { HeroSection, LegacyStrip } from "@/components/spct-home/hero-legacy";
import { CourseFinder, ProgramExplorer } from "@/components/spct-home/programs-and-courses";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shankarrao Patil Charitable Trust | Indapur" },
      {
        name: "description",
        content:
          "Education, fashion & skill training, Kopivarchi Shala, women empowerment, and community health in Indapur, Maharashtra.",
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
    </PageLayout>
  );
}
