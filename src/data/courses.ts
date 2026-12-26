export type CourseCategory = "all" | "fashion" | "it" | "govt";
export type CourseEligibility = "all" | "school" | "higher";

export type Course = {
  id: string;
  title: string;
  category: Exclude<CourseCategory, "all">;
  eligibilityGroup: Exclude<CourseEligibility, "all">;
  duration: string;
  qualification: string;
  note: string;
};

export const courseList: Course[] = [
  {
    id: "tailor-sewing-operator",
    title: "Tailor (Basic Sewing Operator)",
    category: "fashion",
    eligibilityGroup: "school",
    duration: "270 hrs (Garment) / 1,040 hrs (Fashion)",
    qualification: "5th Pass (Garment) / 12th Pass (Fashion)",
    note: "Hands-on stitching, garment construction, and self-employment readiness for women and youth.",
  },
  {
    id: "fashion-sales-rep",
    title: "Assistant Fashion Sales & Showroom Representative",
    category: "fashion",
    eligibilityGroup: "school",
    duration: "680 hours",
    qualification: "7th Pass",
    note: "Retail fashion presentation, customer handling, and apparel merchandising skills.",
  },
  {
    id: "fashion-design-garment",
    title: "Fashion Design, Garment Making & Fabric Printing",
    category: "fashion",
    eligibilityGroup: "school",
    duration: "Batch-wise / B.Voc",
    qualification: "10th Pass (varies by batch)",
    note: "Guided pattern drafting, tailoring, fabric printing, and micro-enterprise preparation.",
  },
  {
    id: "beauty-culture",
    title: "Beauty Culture, Makeup & Hair Dressing",
    category: "fashion",
    eligibilityGroup: "school",
    duration: "Batch-wise",
    qualification: "8th–10th Pass",
    note: "Practical salon and personal care training designed for women’s self-reliance.",
  },
  {
    id: "tally-bfsi",
    title: "Accounting, Tally Prime & BFSI",
    category: "it",
    eligibilityGroup: "higher",
    duration: "Batch-wise",
    qualification: "12th Pass & Above",
    note: "Practical accounting, GST, and banking/financial services training for office careers.",
  },
  {
    id: "mscit-computers",
    title: "MS-CIT & Computer Literacy",
    category: "it",
    eligibilityGroup: "school",
    duration: "Batch-wise",
    qualification: "5th–10th Pass & Above",
    note: "Essential digital literacy and office productivity skills for students and homemakers.",
  },
  {
    id: "hardware-networking",
    title: "Computer Hardware & Networking",
    category: "it",
    eligibilityGroup: "school",
    duration: "Batch-wise",
    qualification: "10th Pass",
    note: "Practical PC assembly, troubleshooting, and local network setup.",
  },
  {
    id: "robotics-stem",
    title: "Robotics, AI & Coding (STEM)",
    category: "it",
    eligibilityGroup: "school",
    duration: "Batch-wise",
    qualification: "School Students",
    note: "Hands-on STEM, coding, and robotics workshops encouraging rural innovation.",
  },
  {
    id: "soft-skills-english",
    title: "Spoken English & Soft Skills",
    category: "it",
    eligibilityGroup: "school",
    duration: "Batch-wise",
    qualification: "8th–10th Pass & Above",
    note: "Communication confidence, interview preparation, and workplace readiness.",
  },
  {
    id: "ddu-gky-batches",
    title: "DDU-GKY & Govt.-Aligned Placement Batches",
    category: "govt",
    eligibilityGroup: "school",
    duration: "As per scheme",
    qualification: "Rural youth (varies by scheme)",
    note: "Government-supported, placement-linked skill batches with SPCT GAJAB career support.",
  },
];

export function filterCourses(
  category: CourseCategory,
  eligibility: CourseEligibility = "all",
): Course[] {
  return courseList.filter((course) => {
    const matchesCategory = category === "all" || course.category === category;
    const matchesEligibility =
      eligibility === "all" || course.eligibilityGroup === eligibility;
    return matchesCategory && matchesEligibility;
  });
}

export function getContributionMessage(amount: number): string {
  if (amount >= 5000) {
    return "A larger gift can strengthen access to student skilling, hostel essentials, Kopivarchi Shala, and medical aid.";
  }
  if (amount >= 2500) {
    return "Your contribution can help a learner move closer to practical fashion or computer training and everyday study needs.";
  }
  if (amount >= 1000) {
    return "Your support can add to learning materials, meals, or essential care for a local family.";
  }
  if (amount >= 500) {
    return "A thoughtful contribution can help keep learning and community care within reach.";
  }
  return "Every contribution can help widen access to skilling and essential community care.";
}
