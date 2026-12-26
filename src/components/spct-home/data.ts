export type CourseFilter = "all" | "school" | "higher";

export type Course = {
  title: string;
  duration: string;
  qualification: string;
  eligibilityGroup: Exclude<CourseFilter, "all">;
  note: string;
};

export const courseList: Course[] = [
  {
    title: "Tally Prime & Accounting",
    duration: "Batch-wise",
    qualification: "12th Pass & Above",
    eligibilityGroup: "higher",
    note: "Practical accounting skills for study and work.",
  },
  {
    title: "Computer Hardware & Networking",
    duration: "Batch-wise",
    qualification: "10th Pass",
    eligibilityGroup: "school",
    note: "Build confidence with computer systems and networks.",
  },
  {
    title: "1-Year Diploma in Fashion Design",
    duration: "1 year",
    qualification: "10th Pass",
    eligibilityGroup: "school",
    note: "A year of guided design and garment-making practice.",
  },
  {
    title: "Robotics & AI Coding",
    duration: "Batch-wise",
    qualification: "5th–10th Pass",
    eligibilityGroup: "school",
    note: "An engaging introduction to coding and creative technology.",
  },
  {
    title: "Govt.-Certified Skill Batches",
    duration: "As per scheme",
    qualification: "5th–10th Pass · varies by batch",
    eligibilityGroup: "school",
    note: "Government-certified learning opportunities when available.",
  },
];

export function filterCourses(filter: CourseFilter): Course[] {
  if (filter === "all") return courseList;
  return courseList.filter((course) => course.eligibilityGroup === filter);
}

export function getContributionMessage(amount: number): string {
  if (amount >= 5000) {
    return "A larger gift can strengthen access to student skilling, hostel essentials and medical aid.";
  }
  if (amount >= 2500) {
    return "Your contribution can help a learner move closer to practical training and everyday study needs.";
  }
  if (amount >= 1000) {
    return "Your support can add to learning materials, meals or essential care for a local family.";
  }
  if (amount >= 500) {
    return "A thoughtful contribution can help keep learning and community care within reach.";
  }
  return "Every contribution can help widen access to skilling and essential community care.";
}