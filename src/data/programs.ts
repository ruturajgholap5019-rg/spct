export type ProgramId =
  | "skills"
  | "women"
  | "kopivarchi"
  | "education"
  | "health"
  | "community";

export type ProgramItem = {
  id: ProgramId;
  navLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  audience: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  primaryAction: {
    label: string;
    to: "/programs" | "/csr" | "/contact" | "/donate" | "/media";
  };
};

export const programsList: ProgramItem[] = [
  {
    id: "skills",
    navLabel: "Skills & Placement",
    eyebrow: "Program 01 · Vocational & Govt. Training",
    title: "Skill Development & Placement (DDU-GKY & SPCT GAJAB)",
    summary:
      "Practical, job-oriented training in computers, accounting, hardware, and spoken English—paired with government-aligned batches (DDU-GKY) and placement support through SPCT GAJAB.",
    audience: "Rural youth, school/college students, and job seekers in Indapur block.",
    highlights: [
      "MS-CIT, Tally Prime & BFSI",
      "Computer Hardware & Networking",
      "DDU-GKY placement-linked batches",
      "SPCT GAJAB placement support",
    ],
    image: "/spct-media/csr/shikshan/pic1.webp",
    imageAlt: "Students in an SPCT skill training classroom in Indapur",
    primaryAction: { label: "Enquire for batches", to: "/contact" },
  },
  {
    id: "women",
    navLabel: "Women & Fashion",
    eyebrow: "Program 02 · Self-Reliance & Livelihoods",
    title: "Women Empowerment & Fashion Courses",
    summary:
      "Empowering women and young girls with free or subsidized courses in fashion design, tailoring, garment making, fabric printing, and beauty culture—alongside micro-enterprise guidance and awareness of government schemes and women’s rights.",
    audience: "Women, homemakers, and young girls building independent livelihoods.",
    highlights: [
      "Fashion Design, Tailoring & Fabric Printing",
      "Beauty Culture, Makeup & Hair Styling",
      "Micro-enterprise & self-employment guidance",
      "Govt. schemes & women’s legal awareness",
    ],
    image: "/spct-media/csr/women/pic1.webp",
    imageAlt: "Women learners participating in an SPCT empowerment and skill program",
    primaryAction: { label: "Partner via CSR", to: "/csr" },
  },
  {
    id: "kopivarchi",
    navLabel: "Kopivarchi Shala",
    eyebrow: "Program 03 · Rural & Migrant Outreach",
    title: "Kopivarchi Shala & Rural Village Projects",
    summary:
      "Taking study centers directly to the temporary hut settlements (kopis) of seasonal sugarcane harvesting families—so migrant children do not lose schooling—alongside rural village development and farmer outreach.",
    audience: "Children of migrant sugarcane workers and rural farming families.",
    highlights: [
      "Kopivarchi Shala study centers at settlements",
      "Continuity of schooling for migrant children",
      "Rural village outreach drives",
      "Agricultural technology & zero-chemical awareness",
    ],
    image: "/spct-media/csr/women/pic4-rural.webp",
    imageAlt: "SPCT rural village and Kopivarchi Shala outreach",
    primaryAction: { label: "Support this project", to: "/csr" },
  },
  {
    id: "education",
    navLabel: "Education & Hostel",
    eyebrow: "Program 04 · Akshay Shikshan Yojana",
    title: "Akshay Shikshan Yojana & Earn-and-Learn Hostel",
    summary:
      "Supporting students facing financial crisis—such as loss of a parent or family hardship—with subsidized course fees, plus Earn-and-Learn hostel lodging, meals, purified drinking water, and sports.",
    audience: "Financially needy students from Indapur and neighbouring talukas.",
    highlights: [
      "Akshay Shikshan fee scholarships",
      "Earn & Learn hostel stay and meals",
      "Purified drinking water facility",
      "Cricket, badminton, carrom & chess",
    ],
    image: "/spct-media/csr/shikshan/pic2.webp",
    imageAlt: "Students supported under SPCT Akshay Shikshan Yojana",
    primaryAction: { label: "Sponsor a student", to: "/donate" },
  },
  {
    id: "health",
    navLabel: "Health (Arogya Kendra)",
    eyebrow: "Program 05 · Community Medical Aid",
    title: "SPCT Arogya Kendra & Mobile Health Camps",
    summary:
      "Running Shankarrao Patil Prathamik Arogya Kendra and mobile clinics reaching directly to farm bunds (शेताच्या बांधावर) to provide free check-ups and medicines to sugarcane laborers and needy patients.",
    audience: "Sugarcane workers, rural families, and poor patients needing medical aid.",
    highlights: [
      "SPCT Prathamik Arogya Kendra",
      "Mobile clinics at farm bunds for sugarcane workers",
      "Free health check-ups & medicines",
      "Financial aid & treatment guidance for patients",
    ],
    image: "/spct-media/csr/arogya/pic3.webp",
    imageAlt: "SPCT Arogya Kendra medical camp serving local families and workers",
    primaryAction: { label: "Support health aid", to: "/donate" },
  },
  {
    id: "community",
    navLabel: "Robotics, STEM & Future",
    eyebrow: "Program 06 · Innovation & Roadmap",
    title: "Robotics, AI & Future Community Initiatives",
    summary:
      "Introducing school children and rural youth to Robotics, AI, and Coding alongside SPCT’s roadmap for student counseling centers, Agriculture R&D, and short-stay patient assistance centers.",
    audience: "School students, rural youth, farmers, and patient families.",
    highlights: [
      "Robotics, AI & Coding STEM classes",
      "Dedicated student career counseling",
      "Zero-chemical farming & farmer literacy",
      "Patient relatives short-stay center plan",
    ],
    image: "/spct-media/home/stem-robotics.webp",
    imageAlt: "Students learning Robotics and STEM skills at SPCT",
    primaryAction: { label: "Partner via CSR", to: "/csr" },
  },
];

export const flagshipCsrProjects = [
  {
    title: "Kopivarchi Shala & Rural Village Projects",
    summary:
      "Grassroots study centers at migrant sugarcane workers' settlements, paired with women empowerment and rural village outreach.",
    focus: "Education & Rural Development",
  },
  {
    title: "SPCT Akshay Shikshan Yojana",
    summary:
      "Fee sponsorships and subsidized vocational/computer training for students facing severe financial hardship or loss of a parent.",
    focus: "Scholarships & Skilling",
  },
  {
    title: "SPCT Arogya Kendra",
    summary:
      "Primary healthcare camps, mobile clinics at farm bunds for sugarcane laborers, and direct medical treatment assistance.",
    focus: "Healthcare & Medical Aid",
  },
];
