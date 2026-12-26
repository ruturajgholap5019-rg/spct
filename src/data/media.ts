export type GalleryCategory = "all" | "skills" | "kopivarchi" | "health" | "women";

export type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  caption: string;
  image: string;
};

export type VideoItem = {
  id: string;
  title: string;
  category: string;
  embedUrl?: string;
  status?: string;
};

export type NewsItem = {
  id: string;
  title: string;
  outlet: string;
  summary: string;
  status: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "shikshan-1",
    title: "Akshay Shikshan Yojana Batch",
    category: "skills",
    caption: "Students receiving subsidized skill training and certification at SPCT Indapur.",
    image: "/spct-media/csr/shikshan/pic1.webp",
  },
  {
    id: "women-1",
    title: "Women Empowerment & Vocational Training",
    category: "women",
    caption: "Women learners participating in self-reliance and livelihood workshops.",
    image: "/spct-media/csr/women/pic1.webp",
  },
  {
    id: "rural-kopivarchi",
    title: "Rural Village & Kopivarchi Shala Outreach",
    category: "kopivarchi",
    caption: "Field outreach bringing study support to rural and migrant worker families.",
    image: "/spct-media/csr/women/pic4-rural.webp",
  },
  {
    id: "arogya-3",
    title: "SPCT Arogya Kendra Health Camp",
    category: "health",
    caption: "Free medical check-ups and medicines for sugarcane workers and rural families.",
    image: "/spct-media/csr/arogya/pic3.webp",
  },
  {
    id: "shikshan-3",
    title: "Classroom & Practical Sessions",
    category: "skills",
    caption: "Hands-on computer, Tally, and career training at SPCT’s Indapur premises.",
    image: "/spct-media/csr/shikshan/pic3.webp",
  },
  {
    id: "arogya-4",
    title: "Community Health Outreach",
    category: "health",
    caption: "Doctors and volunteers extending healthcare directly to rural settlements.",
    image: "/spct-media/csr/arogya/pic4.webp",
  },
  {
    id: "women-2",
    title: "Tailoring & Garment Skills",
    category: "women",
    caption: "Empowering women with fashion design, sewing, and micro-enterprise skills.",
    image: "/spct-media/csr/women/pic2.webp",
  },
  {
    id: "stem-robotics",
    title: "Robotics & STEM Learning",
    category: "skills",
    caption: "Introducing rural youth and school students to Robotics, AI, and Coding.",
    image: "/spct-media/home/stem-robotics.webp",
  },
];

export const videoItems: VideoItem[] = [
  {
    id: "spct-official-video",
    title: "Shankarrao Patil Charitable Trust — Field & Trust Overview",
    category: "Featured Video",
    embedUrl: "https://www.youtube.com/embed/2qTGvaalesY",
  },
  {
    id: "kopivarchi-story",
    title: "Kopivarchi Shala & Rural Outreach",
    category: "Rural Outreach",
    status: "Additional YouTube link can be added here",
  },
  {
    id: "arogya-camp",
    title: "SPCT Arogya Kendra — Sugarcane Worker Health Camps",
    category: "Healthcare",
    status: "Additional YouTube link can be added here",
  },
];

export const newsItems: NewsItem[] = [
  {
    id: "news-sakal",
    title: "Baramati & Indapur Student Workshops",
    outlet: "Sakal",
    summary: "Regional coverage of SPCT’s educational workshops and student guidance programs.",
    status: "Featured on spctngo.org",
  },
  {
    id: "news-pudhari",
    title: "Community & Rural Outreach Recognition",
    outlet: "Pudhari",
    summary: "Coverage of SPCT’s grassroots initiatives and community welfare drives.",
    status: "Featured on spctngo.org",
  },
  {
    id: "news-shabdavedh",
    title: "Kopivarchi Shala & Mobile Health Clinics",
    outlet: "Shabdavedh News",
    summary: "Report on free medical camps at farm bunds and study centers for sugarcane workers’ children.",
    status: "Published in Marathi regional press",
  },
];
