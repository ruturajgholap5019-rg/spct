export type GalleryCategory = "all" | "education" | "skills" | "health";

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
  eventDate: string;
  publicationDate: string;
  sourceTitle: string;
  sourceUrl: string;
  contextNote: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "student-learning-collage",
    title: "Student Learning Activities",
    category: "education",
    caption:
      "A collage in the SPCT media folder shows students learning outdoors and at a programme gathering. The specific activity and date require confirmation.",
    image: "/spct-media/csr/shikshan/pic3.webp",
  },
  {
    id: "computer-learning-room",
    title: "Computer Learning and Student Gathering",
    category: "skills",
    caption:
      "A repository collage showing a computer-learning room and a gathering. The course, event date and current status have not been confirmed.",
    image: "/spct-media/csr/shikshan/pic2.webp",
  },
  {
    id: "health-outreach-collage",
    title: "Healthcare Outreach",
    category: "health",
    caption:
      "A two-image collage showing a field health check and a medical outreach setting. The original event date and service details require confirmation.",
    image: "/spct-media/csr/arogya/pic3.webp",
  },
  {
    id: "skills-recognition-collage",
    title: "Skills Programme and Recognition Event",
    category: "skills",
    caption:
      "An SPCT-branded collage containing training and certificate-event imagery. The specific course, participants and date require confirmation.",
    image: "/spct-media/csr/women/pic2.webp",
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
    id: "parenting-technology-workshop-2026",
    title: "Successful Parenting and Tomorrow’s Technology Workshop",
    outlet: "Sakal",
    summary:
      "A guidance workshop for parents, jointly organised by Shankarrao Patil Charitable Trust, Indapur, and Vidyarthi Sahayyak Samiti, Pune. Psychologists Dr. Snehal Maheshkar and Dr. Smita Joshi spoke about adolescent psychology, exam stress, mobile and gadget overuse, and building better communication between parents and children.",
    eventDate: "15 February 2026 · Mahashivratri",
    publicationDate: "16 February 2026",
    sourceTitle: "इंदापुरात ‘यशस्वी पालकत्व’ कार्यशाळा",
    sourceUrl:
      "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
    contextNote:
      "A one-time joint programme for this event; it does not indicate an ongoing organisational affiliation.",
  },
];
