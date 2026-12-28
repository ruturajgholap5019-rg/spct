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
          "Education, skills, healthcare and community initiatives rooted in Indapur, Maharashtra.",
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
