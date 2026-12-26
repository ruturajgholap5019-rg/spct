import { describe, expect, it } from "vitest";

import { courseList, filterCourses, getContributionMessage } from "@/data/courses";
import { getPublishedTestimonials, testimonials } from "@/data/trust";

describe("SPCT course and donation helpers", () => {
  it("shows all courses when the all-categories filter is selected", () => {
    expect(filterCourses("all")).toHaveLength(courseList.length);
  });

  it("filters fashion, it, and govt courses cleanly", () => {
    expect(filterCourses("fashion").every((course) => course.category === "fashion")).toBe(true);
    expect(filterCourses("it").every((course) => course.category === "it")).toBe(true);
    expect(filterCourses("govt").every((course) => course.category === "govt")).toBe(true);
  });

  it("updates the support explanation for the selected contribution range", () => {
    expect(getContributionMessage(500)).toContain("thoughtful contribution");
    expect(getContributionMessage(1000)).toContain("learning materials");
    expect(getContributionMessage(2500)).toContain("practical fashion or computer training");
    expect(getContributionMessage(5000)).toContain("larger gift");
  });
});

describe("SPCT testimonial publication controls", () => {
  it("keeps existing testimonial records private until publication is approved", () => {
    expect(testimonials.every((item) => item.approvedForPublication === false)).toBe(true);
    expect(getPublishedTestimonials(testimonials)).toHaveLength(0);
  });

  it("returns only testimonials explicitly approved for publication", () => {
    const approved = {
      name: "Approved participant",
      detail: "Participant",
      story: "Approved experience summary.",
      initials: "AP",
      image: "/approved-participant.webp",
      approvedForPublication: true,
    };
    const notApproved = {
      ...approved,
      name: "Private participant",
      story: "This experience must remain private.",
      approvedForPublication: false,
    };

    expect(getPublishedTestimonials([notApproved, approved])).toEqual([approved]);
  });
});
