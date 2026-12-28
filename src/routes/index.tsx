import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "@/components/spct/PageLayout";
import { HomepageExperience } from "@/components/spct-home/homepage-experience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shankarrao Patil Charitable Trust | Indapur" },
      {
        name: "description",
        content:
          "Discover Shankarrao Patil Charitable Trust's work across education, skills, healthcare and rural community initiatives in Indapur, Maharashtra.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageLayout>
      <HomepageExperience />
    </PageLayout>
  );
}
