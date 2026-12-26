import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

const expectedRoutes = [
  "/",
  "/about",
  "/programs",
  "/programs/kopivarchi-shala",
  "/programs/student-support",
  "/programs/women-skills",
  "/programs/healthcare",
  "/programs/community",
  "/courses/tailor-sewing-operator",
  "/csr",
  "/media",
  "/contact",
  "/donate",
  "/privacy-policy",
  "/terms",
];

describe("App routing", () => {
  it.each(expectedRoutes)("matches a page for %s instead of falling back to not found", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
