export type Trustee = {
  name: string;
  role: string;
  bio: string;
  image?: string;
  profileUrl?: string;
};

export type Testimonial = {
  name: string;
  detail: string;
  story: string;
  initials: string;
  image: string;
  approvedForPublication: boolean;
};

export function getPublishedTestimonials(items: Testimonial[]): Testimonial[] {
  return items.filter((item) => item.approvedForPublication);
}

export const trustInfo = {
  name: "Shankarrao Patil Charitable Trust",
  shortName: "SPCT",
  sanskritMotto: "कर्मास्माभिस्थिनोति",
  tagline: "Education, skills and care for every family in Indapur",
  vision: "Upscaling the Rural Community",
  mission:
    "Strengthening, Encouraging and Development of Students, Youth, Women, Farmers for enhancement of quality life in rural population.",
  legacySummary:
    "Established to carry forward the legacy of Late Shri Shankarrao Patil — whose daughter donated his Indapur residence bungalow to run Trust activities across education, skill training, medical aid, agriculture technologies, sports, and culture.",
  contactPerson: "Mr. Tushar Govind Ranjankar",
  phone: "7057633555",
  phoneDisplay: "+91-7057633555",
  whatsappUrl: "https://wa.me/917057633555",
  email: "secretaryspct@gmail.com",
  onlinePayUrl: "https://pceterp.com/oraerp/pcet/req/spctpay.php",
  offices: {
    indapur: {
      title: "Indapur Working Office",
      address:
        "207/1, Pune–Solapur Old Highway, Near SBI Bank / Padma Oil Agency, Opposite Radhika Petroleum, Indapur, Maharashtra – 413106",
      mapsQuery: "https://maps.google.com/?q=Shankarrao+Patil+Charitable+Trust+Indapur+413106",
    },
    pune: {
      title: "Pune Registered Office",
      address:
        "Plot No. 1, Shivkrupa Bungalow, Sahajivannagar, Bhosalenagar, Pune, Maharashtra – 411007",
      mapsQuery: "https://maps.google.com/?q=Bhosalenagar+Pune+411007",
    },
  },
  bankDetails: {
    accountName: "Shankarrao Patil Charitable Trust",
    bankName: "Indian Overseas Bank",
    branch: "Indapur – SACB",
    accountNumber: "169401000009894",
    accountType: "Saving",
    ifsc: "IOBA0003059",
    verificationNote: "Listed on spctngo.org; confirm with the Trust before transferring.",
  },
};

export const trustees: Trustee[] = [
  {
    name: "Smt. Padmatai Maloji Bhonsle",
    role: "Chairperson",
    image: "/spct-media/trustees/padma-bhonsle.webp",
    bio: "Daughter of Late Shri Shankarrao Patil and a commerce graduate active in social life. Vice-Chairperson of Karmayogi Shankarraoji Patil Sahakari Sakhar Karkhana (Indapur) and PCCoE / PCET (Pune).",
  },
  {
    name: "Dr. Girish Mohan Desai",
    role: "Secretary",
    image: "/spct-media/trustees/girish-desai.webp",
    profileUrl: "https://girishdesai.in",
    bio: "Executive Director of Pimpri Chinchwad Education Trust (PCET) & PCU, Pune. PhD in Mechanical Engineering and Chair of the Higher Education & Skill Development Committee at MCCIA.",
  },
  {
    name: "Shree Tushar Govind Ranjankar",
    role: "Treasurer",
    image: "/spct-media/trustees/tushar-ranjankar.webp",
    profileUrl: "https://tusharranjankar.com",
    bio: "Founder of Alfa Byte Computers (est. 1993, Indapur’s first computer institute — 30,000+ students trained). YCMOU coordinator.",
  },
  {
    name: "Shri Arvind Garatkar",
    role: "Trustee",
    bio: "Retired educator and former principal (SNR High School, Indapur), actively guiding SPCT’s educational, cultural, and primary health outreach programs in Indapur.",
  },
];

export const credibilityBadges = [
  {
    code: "80G",
    title: "80G Tax Exemption",
    detail: "Donations to SPCT are eligible for tax exemption under Section 80G of the Income Tax Act, 1961.",
  },
  {
    code: "DDU-GKY",
    title: "Govt. Skill Partner",
    detail: "Project Implementing Agency delivering placement-linked rural youth training.",
  },
  {
    code: "Schedule VII",
    title: "CSR Alignment",
    detail: "Aligned with Schedule VII of the Companies Act, 2013 across education, health, and rural upliftment.",
  },
  {
    code: "Public Trust",
    title: "Maharashtra Public Trust",
    detail: "Working center in Indapur and registered office in Bhosalenagar, Pune.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Pratibha Sandeep Jain",
    detail: "28 · Widow supporting her daughter",
    story: "Tally course fees sponsored by SPCT, helping her build independent accounting skills.",
    initials: "PJ",
    image: "/spct-media/testimonials/pratibha-jain.webp",
    approvedForPublication: false,
  },
  {
    name: "Priyanka Rajkumar Bansode",
    detail: "22 · Supporting family while father is unwell",
    story: "Studying Computer Hardware & Networking with SPCT Trust support.",
    initials: "PB",
    image: "/spct-media/testimonials/priyanka-bansode.webp",
    approvedForPublication: false,
  },
  {
    name: "Pruthviraj Navanath Waghmode",
    detail: "Hostel student from Karmala, Solapur",
    story: "Supported with hostel stay, cricket, badminton, carrom & chess facilities.",
    initials: "PW",
    image: "/spct-media/testimonials/pruthviraj-waghmode.webp",
    approvedForPublication: false,
  },
  {
    name: "Atul Maruti Aadlinge",
    detail: "Hostel student",
    story: "Benefited from safe, purified drinking water and residential study support.",
    initials: "AA",
    image: "/spct-media/testimonials/atul-aadlinge.webp",
    approvedForPublication: false,
  },
];
