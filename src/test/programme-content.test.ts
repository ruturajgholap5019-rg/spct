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

  it("provides detail content for each programme link", () => {
    const linkedSlugs = programmeGroups.flatMap((group) =>
      group.links.map((link) => link.slug),
    );

    expect(linkedSlugs).toHaveLength(5);
    for (const slug of linkedSlugs) {
      expect(getProgrammeDetail(slug)).toBeDefined();
    }
  });

  it("keeps the named programme details available by slug", () => {
    expect(programmeDetails).toHaveLength(5);
    expect(getProgrammeDetail("kopivarchi-shala")?.title).toBe("Kopivarchi Shala");
    expect(getProgrammeDetail("healthcare")?.group).toBe("healthcare");
    expect(getProgrammeDetail("missing-programme")).toBeUndefined();
  });
});
