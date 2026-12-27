export type ProgrammeGroupId = "education" | "skills" | "healthcare" | "community";

export type ProgrammeDetailLink = {
  label: string;
  slug: string;
};

export type ProgrammeGroup = {
  id: ProgrammeGroupId;
  title: string;
  summary: string;
  focus: string[];
  links: ProgrammeDetailLink[];
};

export type ProgrammeSource = {
  title: string;
  publisher: string;
  eventDate?: string;
  publishedDate: string;
  summary: string;
  url: string;
};

export type ProgrammeDetail = {
  slug: string;
  title: string;
  group: ProgrammeGroupId;
  introduction: string;
  sections: { heading: string; body: string }[];
  audience: string;
  verificationNote: string;
  sources?: ProgrammeSource[];
};

export const programmeGroups: ProgrammeGroup[] = [
  {
    id: "education",
    title: "Education & Child Development",
    summary:
      "SPCT's education records focus on learning continuity for children from seasonal sugarcane-worker families, and educational support for students facing financial hardship.",
    focus: [
      "Learning support for children in seasonal-worker settlements",
      "Kopivarchi Shala and Ojas Bal Sanskar Kendra",
      "Akshay Shikshan Yojana and student assistance",
      "EXED Junior College of Science & Commerce (historical college records)",
      "Earn-and-Learn residential support, subject to current status",
    ],
    links: [
      { label: "Kopivarchi Shala", slug: "kopivarchi-shala" },
      { label: "Ojas Bal Sanskar Kendra", slug: "ojas-bal-sanskar-kendra" },
      { label: "Akshay Shikshan Yojana", slug: "student-support" },
      { label: "EXED Junior College", slug: "exed-junior-college" },
    ],
  },
  {
    id: "skills",
    title: "Skills & Livelihood Development",
    summary:
      "SPCT's course and training records include vocational, digital and workplace learning intended to strengthen practical skills and livelihood opportunities.",
    focus: [
      "Tailoring, sewing and garment-related training",
      "Computer literacy, accounting and hardware",
      "Jawed Habib hair and mehendi course records",
      "Unmesh Skill Festival 2024 and robotics / STEM education",
      "Government-linked skill batches documented in public records",
    ],
    links: [
      { label: "Women & Skill Development", slug: "women-skills" },
      { label: "Jawed Habib Academy Training", slug: "jawed-habib-training" },
      { label: "Unmesh Skill Festival 2024", slug: "unmesh-skill-festival" },
      { label: "Robotics & STEM Education", slug: "robotics-stem" },
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare & Medical Support",
    summary:
      "SPCT's healthcare records describe a primary health centre and outreach activities for sugarcane workers and rural families.",
    focus: [
      "Shankarrao Patil Prathamik Arogya Kendra",
      "Mobile health outreach in sugarcane fields",
      "Health examinations across 51 villages (2024–25)",
      "Rural and community health outreach",
      "Patient assistance and treatment guidance, subject to current criteria",
    ],
    links: [{ label: "Healthcare Initiatives", slug: "healthcare" }],
  },
  {
    id: "community",
    title: "Rural & Community Development",
    summary:
      "SPCT's public activity record includes volunteer engagement, educational and parenting workshops, and community-focused initiatives.",
    focus: [
      "Volunteer participation and community engagement",
      "Health-awareness workshops and volunteer training",
      "Parent and student guidance workshops",
      "Eco-conscious cultural and educational activities",
      "Farmer and agricultural awareness described in programme records",
    ],
    links: [
      { label: "Community Initiatives", slug: "community" },
      { label: "Rural Village Projects", slug: "rural-village-projects" },
    ],
  },
];
