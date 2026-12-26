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

export type ProgrammeDetail = {
  slug: string;
  title: string;
  group: ProgrammeGroupId;
  introduction: string;
  sections: { heading: string; body: string }[];
  audience: string;
  verificationNote: string;
};

export const programmeGroups: ProgrammeGroup[] = [
  {
    id: "education",
    title: "Education & Child Development",
    summary:
      "Learning support for children from migrant sugarcane-worker families and educational assistance for students facing financial hardship.",
    focus: [
      "Kopivarchi Shala and learning support near seasonal worker settlements",
      "Akshay Shikshan Yojana and student assistance",
      "Earn-and-Learn residential support, where available",
    ],
    links: [
      { label: "Kopivarchi Shala", slug: "kopivarchi-shala" },
      { label: "Student Support", slug: "student-support" },
    ],
  },
  {
    id: "skills",
    title: "Skills & Livelihood Development",
    summary:
      "Vocational and practical learning recorded in SPCT's programme portfolio, including digital, accounting, fashion, garment and personal-care skills.",
    focus: [
      "Computer literacy, accounting and hardware",
      "Fashion, tailoring and garment-related skills",
      "Beauty, hair and workplace-readiness learning",
    ],
    links: [{ label: "Women & Skill Development", slug: "women-skills" }],
  },
  {
    id: "healthcare",
    title: "Healthcare & Medical Support",
    summary:
      "Primary healthcare and rural outreach described in SPCT's programme records, including health support for sugarcane workers and rural families.",
    focus: [
      "Shankarrao Patil Prathamik Arogya Kendra",
      "Rural and sugarcane-worker health outreach",
      "Patient assistance and treatment guidance, subject to current criteria",
    ],
    links: [{ label: "Healthcare Initiatives", slug: "healthcare" }],
  },
  {
    id: "community",
    title: "Rural & Community Development",
    summary:
      "Community awareness, farmer outreach and special initiatives recorded in the Trust's programme materials and activity archive.",
    focus: [
      "Farmer and agricultural awareness",
      "Environmental and community activities",
      "Dated workshops, blood-donation and special initiatives",
    ],
    links: [{ label: "Community Initiatives", slug: "community" }],
  },
];

export const programmeDetails: ProgrammeDetail[] = [
  {
    slug: "kopivarchi-shala",
    title: "Kopivarchi Shala",
    group: "education",
    introduction:
      "Kopivarchi Shala is described in SPCT's programme material as a learning-support initiative for children in the temporary settlements of seasonal sugarcane-harvesting families. The idea is to bring learning support closer to children when their families migrate for work.",
    sections: [
      {
        heading: "Why this work matters",
        body:
          "Seasonal migration can interrupt a child's routine and access to education. Learning support near temporary settlements is intended to help children stay connected with study while their families are away for work.",
      },
      {
        heading: "What SPCT's records describe",
        body:
          "The Trust's programme records refer to study centres at sugarcane-worker settlements and rural outreach. Dates, locations, teaching schedules, age groups and the latest delivery status need to be confirmed before these are presented as current services.",
      },
      {
        heading: "Related education support",
        body:
          "SPCT's education portfolio also records Akshay Shikshan Yojana and Earn-and-Learn student support. These are described separately so that the purpose and eligibility of each initiative can be explained clearly.",
      },
    ],
    audience: "Children of seasonal sugarcane workers and rural families.",
    verificationNote:
      "The current operating status, latest activity date, locations and age groups for Kopivarchi Shala should be confirmed with SPCT before families rely on this page for service availability.",
  },
  {
    slug: "student-support",
    title: "Student Support",
    group: "education",
    introduction:
      "SPCT's programme material describes educational assistance for students facing financial hardship, including fee support and an Earn-and-Learn residential initiative.",
    sections: [
      {
        heading: "Akshay Shikshan Yojana",
        body:
          "The Trust's records describe Akshay Shikshan Yojana as educational assistance for students in difficult financial circumstances. The eligibility criteria, application process, support amounts and current availability must be confirmed before applications are invited.",
      },
      {
        heading: "Earn-and-Learn support",
        body:
          "The existing programme description refers to hostel accommodation, meals, drinking water and sports facilities as part of Earn-and-Learn support. Current operating status, location, capacity, eligibility and facilities require confirmation.",
      },
      {
        heading: "Historical context",
        body:
          "A Sakal report published on 13 September 2021 attributed to SPCT Chairperson Padmatai Bhosale reported that 500+ students received Akshay Shikshan-related training during the pandemic. This is a historical figure reported in 2021, not a current annual or cumulative total.",
      },
    ],
    audience: "Students from Indapur and nearby areas who need educational or residential support.",
    verificationNote:
      "Please confirm the current scheme status, eligibility, application process and hostel availability directly with SPCT. This page does not announce an open application cycle.",
  },
  {
    slug: "women-skills",
    title: "Women & Skill Development",
    group: "skills",
    introduction:
      "SPCT's programme and course records describe vocational learning intended to support women and young people in building practical skills for employment and self-employment.",
    sections: [
      {
        heading: "Vocational learning areas",
        body:
          "The records list tailoring, basic sewing, fashion design, garment making, fabric printing, beauty culture, makeup and hair-related training. Course names and availability may change by batch.",
      },
      {
        heading: "Digital and workplace skills",
        body:
          "The wider course portfolio also lists computer literacy, accounting and Tally Prime, computer hardware and networking, spoken English and soft skills. These entries are part of the records reviewed and should not be read as confirmation that admissions are currently open.",
      },
      {
        heading: "Livelihood pathways",
        body:
          "The programme description connects vocational learning with self-employment and micro-enterprise guidance. Any current enterprise support, placement services or government-scheme assistance should be described only where SPCT can confirm the activity and its scope.",
      },
      {
        heading: "Historical context",
        body:
          "A Sakal report published on 13 September 2021 attributed to SPCT Chairperson Padmatai Bhosale reported 900+ women receiving free vocational training. The same report referred to 5,000 women becoming self-reliant and 1,500 receiving employment opportunities. These are historical, Trust-reported figures from that report, not current totals.",
      },
    ],
    audience: "Women, young people and learners interested in vocational and practical skills.",
    verificationNote:
      "Current course batches, eligibility, duration, fees or subsidy, certification and admission status need confirmation. Contact SPCT for current information before applying.",
  },
  {
    slug: "healthcare",
    title: "Healthcare & Medical Support",
    group: "healthcare",
    introduction:
      "SPCT's programme material describes primary healthcare and outreach intended to reach sugarcane workers and rural families through the Shankarrao Patil Prathamik Arogya Kendra and mobile health activities.",
    sections: [
      {
        heading: "Primary Health Centre",
        body:
          "The existing programme data identifies a primary health centre under the name Shankarrao Patil Prathamik Arogya Kendra. Its current operating status, address, timings, clinical services and staffing should be confirmed before visitors rely on this website for care information.",
      },
      {
        heading: "Rural health outreach",
        body:
          "Historical programme descriptions refer to health check-ups and medicines for sugarcane workers and rural families, including outreach near work locations. Current outreach schedules, locations, clinical partners and service availability need confirmation.",
      },
      {
        heading: "Historical context",
        body:
          "A Sakal report published on 13 September 2021 attributed 7,830 sugarcane-worker health examinations to SPCT. This figure belongs to the 2021 report and is not a current service total.",
      },
    ],
    audience: "Sugarcane workers and rural families, subject to the centre's confirmed service scope.",
    verificationNote:
      "The current operating status, address, hours, clinical team and available services have not been confirmed in this website draft. Please contact SPCT before travelling for care.",
  },
  {
    slug: "community",
    title: "Rural & Community Initiatives",
    group: "community",
    introduction:
      "SPCT's existing programme material includes farmer outreach, agricultural awareness and community activities. The Trust's media records also refer to dated events and special initiatives that can be documented individually.",
    sections: [
      {
        heading: "Farmer and agricultural awareness",
        body:
          "The programme descriptions include agricultural technology and zero-chemical farming awareness. Specific activities, villages, dates, technical partners and outcomes should be confirmed before this is presented as an ongoing service.",
      },
      {
        heading: "Community activities",
        body:
          "Environmental awareness, community workshops and blood-donation activities should be published as individual dated stories when the event date, organiser, location and supporting evidence are available.",
      },
      {
        heading: "Robotics and STEM initiatives",
        body:
          "The repository contains a promotional Robotics/STEM poster naming SPCT and LSCL Robotics. The poster is evidence of a named promotional initiative, but does not by itself confirm current delivery or the precise role and impact of each organisation. Further details should be verified before presenting this as an active programme.",
      },
      {
        heading: "Future proposals",
        body:
          "Student counselling centres, agriculture R&D and a short-stay facility for patient relatives appear in the existing programme data as roadmap ideas. They are not described here as operating services.",
      },
    ],
    audience: "Rural communities, farmers, students and families involved in documented community activities.",
    verificationNote:
      "Individual activities should be dated and supported by an event report or other evidence. Proposed initiatives must remain labelled as planned until their implementation is confirmed.",
  },
];

export function getProgrammeDetail(slug: string): ProgrammeDetail | undefined {
  return programmeDetails.find((item) => item.slug === slug);
}
