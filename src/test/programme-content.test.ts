import { describe, expect, it } from "vitest";

import {
  getProgrammeDetail,
  programmeDetails,
  programmeGroups,
} from "@/data/programme-content";

describe("SPCT programme content", () => {
  it("organises the recorded work into four programme groups", () => {
    expect(programmeGroups.map((group) => group.id)).toEqual([
      "education",
      "skills",
      "healthcare",
      "community",
    ]);
  });

  it("provides a detail page for every named initiative link", () => {
    const linkedSlugs = programmeGroups.flatMap((group) =>
      group.links.map((link) => link.slug),
    );

    expect(linkedSlugs).toHaveLength(6);
    for (const slug of linkedSlugs) {
      expect(getProgrammeDetail(slug)).toBeDefined();
    }
  });

  it("keeps named programme details available by slug", () => {
    expect(programmeDetails).toHaveLength(6);
    expect(getProgrammeDetail("kopivarchi-shala")?.title).toBe("Kopivarchi Shala");
    expect(getProgrammeDetail("ojas-bal-sanskar-kendra")?.group).toBe("education");
    expect(getProgrammeDetail("healthcare")?.group).toBe("healthcare");
    expect(getProgrammeDetail("missing-programme")).toBeUndefined();
  });

  it("attaches dated public records to programme pages where evidence is available", () => {
    expect(getProgrammeDetail("healthcare")?.sources?.[0]?.eventDate).toBe("8 January 2024");
    expect(getProgrammeDetail("women-skills")?.sources?.length).toBeGreaterThan(0);
    expect(getProgrammeDetail("community")?.sources?.length).toBe(2);
  });
});
