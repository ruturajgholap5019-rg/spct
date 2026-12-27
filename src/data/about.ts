import {
  BookOpen,
  GraduationCap,
  Sprout,
  Users,
} from "lucide-react";

export const sakalLegacyUrl =
  "https://www.esakal.com/pune/former-mp-inspired-shankrrao-patil-5000-women-became-selt-reliant-ass97";
const registrationUrl =
  "https://www.indiangoslist.com/ngo-address/shankarrao-patil-charitable-trust-in-maharashtra-indapur_MH-2017-0118495";
const volunteerMeetUrl =
  "https://www.linkedin.com/posts/tushar-ranjankar-9582872a8_communityservice-volunteermeet-socialimpact-activity-7275946567071653888-gJrG";
const workshopUrl =
  "https://www.esakal.com/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218";
export const arvindCoverageUrl = "https://hindhviswarajay.blogspot.com/2024/12/blog-post.html";

export const historyItems = [
  {
    year: "2015",
    date: "26 October",
    title: "Public trust registration",
    description:
      "A public NGO listing records SPCT's registration with the Charity Commissioner under number E-7301/PUNE.",
    source: "Registration listing",
    href: registrationUrl,
  },
  {
    year: "2016",
    date: "The beginning",
    title: "SPCT established in Indapur",
    description:
      "A September 2021 Sakal report describes the Trust as established in 2016, inspired by the legacy of Late Shri Shankarrao Patil.",
    source: "Sakal report",
    href: sakalLegacyUrl,
  },
  {
    year: "2021",
    date: "13 September",
    title: "Community work documented in the press",
    description:
      "Local reporting covered the Trust's vocational learning, livelihood initiatives and healthcare support. The figures in that report are historical, not current totals.",
    source: "Sakal report",
    href: sakalLegacyUrl,
  },
  {
    year: "2024",
    date: "9 December",
    title: "Volunteer meet in Indapur",
    description:
      "SPCT's Treasurer shared a record of a volunteer gathering organised to encourage people to take part in community initiatives.",
    source: "Trust Treasurer's post",
    href: volunteerMeetUrl,
  },
  {
    year: "2026",
    date: "15 February",
    title: "A special learning workshop",
    description:
      "SPCT and Vidyarthi Sahayak Samiti, Pune held a one-time workshop on successful parenting and tomorrow's technology.",
    source: "Sakal event report",
    href: workshopUrl,
  },
];

export const missionGroups = [
  { label: "Students", detail: "Education and learning", Icon: BookOpen },
  { label: "Young people", detail: "Skills and development", Icon: GraduationCap },
  { label: "Women", detail: "Capability and livelihoods", Icon: Users },
  { label: "Farmers", detail: "Rural development", Icon: Sprout },
];

export const programmeAreas = [
  {
    id: "education",
    title: "Education & Child Development",
    description:
      "Learning support and educational assistance described in SPCT's programme portfolio.",
    image: "/spct-media/csr/shikshan/pic2.webp",
    imageAlt: "Learners taking part in an SPCT education and training activity.",
    imagePosition: "38% center",
  },
  {
    id: "skills",
    title: "Skills & Livelihood Development",
    description:
      "Vocational and practical learning recorded across digital, accounting, fashion and personal-care areas.",
    image: "/spct-media/csr/women/pic2.webp",
    imageAlt: "Learner receiving recognition at an SPCT programme activity.",
    imagePosition: "50% center",
  },
  {
    id: "healthcare",
    title: "Healthcare & Medical Support",
    description:
      "Primary healthcare and rural outreach activities described in the Trust's records.",
    image: "/spct-media/csr/arogya/pic3.webp",
    imageAlt: "Healthcare outreach activity in a rural settlement.",
    imagePosition: "right center",
  },
  {
    id: "community",
    title: "Rural & Community Development",
    description:
      "Community learning, farmer awareness and local initiatives in the recorded programme portfolio.",
    image: "/spct-media/csr/women/pic1.webp",
    imageAlt: "Community exhibition with student work and learning displays.",
    imagePosition: "center center",
  },
];

export const trusteePublicLinks: Record<string, { href: string; label: string }> = {
  "Smt. Padmatai Maloji Bhonsle": {
    href: sakalLegacyUrl,
    label: "Read her published account",
  },
  "Shri Arvind Garatkar": {
    href: arvindCoverageUrl,
    label: "Read event coverage",
  },
};

export const trusteeSummaries: Record<string, string> = {
  "Dr. Girish Mohan Desai":
    "Engineering academic and higher-education leader, as described in SPCT's profile records.",
  "Shree Tushar Govind Ranjankar":
    "Computer education entrepreneur and YCMOU coordinator, as described in SPCT's profile records.",
  "Shri Arvind Garatkar":
    "Retired educator and former school principal in Indapur, as described in SPCT's profile records.",
};

export const shankarraoPatilDates = "1924 — 2006";
