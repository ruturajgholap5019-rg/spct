import { describe, expect, it } from "vitest";

import { filterCourses, getContributionMessage } from "@/components/spct-home/data";

describe("SPCT homepage helpers", () => {
  it("shows all five courses when the all-courses filter is selected", () => {
    expect(filterCourses("all")).toHaveLength(5);
  });

  it("keeps school-level and higher-qualification courses in their chosen filters", () => {
    expect(filterCourses("school").every((course) => course.eligibilityGroup === "school")).toBe(true);
    expect(filterCourses("higher").every((course) => course.eligibilityGroup === "higher")).toBe(true);
  });

  it("updates the support explanation for the selected contribution range", () => {
    expect(getContributionMessage(500)).toContain("thoughtful contribution");
    expect(getContributionMessage(1000)).toContain("learning materials");
    expect(getContributionMessage(2500)).toContain("practical training");
    expect(getContributionMessage(5000)).toContain("larger gift");
  });
});