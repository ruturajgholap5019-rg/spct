export type GalleryCategory = "all" | "education" | "skills" | "health" | "community";

export type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  caption: string;
  image: string;
};

export type NewsItem = {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  sourceUrl: string;
};

export const featuredPhotos = [
  {
    image: "/spct-media/csr/shikshan/pic1.webp",
    alt: "Classroom teaching and a student receiving a certificate",
  },
  {
    image: "/spct-media/csr/arogya/pic3.webp",
    alt: "Healthcare outreach in a rural settlement",
  },
  {
    image: "/spct-media/csr/women/pic1.webp",
    alt: "Display of student-created work at an exhibition",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "computer-learning-and-gathering",
    title: "Computer learning and student gathering",
    category: "skills",
    caption: "A computer-learning room alongside a large student and community gathering.",
    image: "/spct-media/csr/shikshan/pic2.webp",
  },
  {
    id: "outdoor-learning",
    title: "Learning activities outdoors",
    category: "education",
    caption: "Students gathered around a teaching board during an outdoor learning activity.",
    image: "/spct-media/csr/shikshan/pic3.webp",
  },
  {
    id: "student-workshop",
    title: "Student workshop and press coverage",
    category: "education",
    caption: "A student workshop photographed alongside a Marathi newspaper report.",
    image: "/spct-media/csr/shikshan/pic4.webp",
  },
  {
    id: "health-community-coverage",
    title: "Health and community support in the press",
    category: "health",
    caption: "Archived newspaper coverage of support for sugarcane-worker families and women.",
    image: "/spct-media/csr/arogya/pic4.webp",
  },
  {
    id: "health-centre-consultations",
    title: "Primary healthcare consultations",
    category: "health",
    caption: "Consultations taking place at a health setting displaying the SPCT banner.",
    image: "/spct-media/csr/arogya/pic5.webp",
  },
  {
    id: "student-recognition",
    title: "Student recognition and learning support",
    category: "skills",
    caption: "Archived photographs of a student receiving learning material and a course certificate.",
    image: "/spct-media/csr/women/pic2.webp",
  },
  {
    id: "programme-and-press-collage",
    title: "Programme moments and press archive",
    category: "community",
    caption: "A multi-image archive collage bringing together health outreach, newspaper coverage and student-related moments.",
    image: "/spct-media/csr/women/pic3.webp",
  },
  {
    id: "community-support-children",
    title: "Community support for children",
    category: "community",
    caption: "A newspaper clipping dated August 2020 reporting mask and haircut support for children.",
    image: "/spct-media/csr/women/pic4-rural.webp",
  },
  {
    id: "spct-group-photograph",
    title: "A group from the SPCT archive",
    category: "community",
    caption: "A group photograph preserved in the Trust's website media archive.",
    image: "/spct-media/home/pic1.webp",
  },
  {
    id: "academy-group",
    title: "Group at the Jawed Habib Academy",
    category: "skills",
    caption: "A group photographed outside the Jawed Habib Academy premises.",
    image: "/spct-media/home/img2.webp",
  },
];

export const videoItems = [
  {
    id: "spct-video-archive",
    title: "SPCT video",
    embedUrl: "https://www.youtube-nocookie.com/embed/2qTGvaalesY",
  },
];

export const newsItems: NewsItem[] = [
  {
    id: "parenting-technology-workshop-2026",
    title: "Parenting, adolescence and technology workshop held in Indapur",
    source: "Sakal",
    date: "16 February 2026",
    summary:
      "A workshop organised jointly by SPCT and Vidyarthi Sahayyak Samiti, Pune, explored adolescent psychology, examination stress, mobile and gadget use, and communication between parents and children.",
    sourceUrl:
      "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
  },
  {
    id: "blood-donation-camp-2025",
    title: "Blood donation camp held in memory of Karmayogi Shankarrao Patil",
    source: "Shivsrushti News",
    date: "14 September 2025",
    summary:
      "The report covers a blood donation camp organised by SPCT in memory of Karmayogi Shankarrao Patil, with students and community members taking part.",
    sourceUrl: "https://shivsrusthi.blogspot.com/2025/09/",
  },
  {
    id: "eco-ganeshotsav-2025",
    title: "An eco-conscious Ganesh festival with a social message",
    source: "Shivsrushti News",
    date: "28 August 2025",
    summary:
      "SPCT students created a Ganesh idol and decorations using reused paper materials. The festival carried a message about environmental awareness and excessive mobile-phone use.",
    sourceUrl: "https://shivsrusthi.blogspot.com/2025/08/blog-post_28.html",
  },
  {
    id: "children-literature-gathering-announcement-2025",
    title: "Announcement of a Marathi children's literature gathering",
    source: "Shivsrushti News",
    date: "29 January 2025",
    summary:
      "SPCT announced a rural Marathi children's literature gathering planned for 1–2 February 2025, with literary guests and activities for students.",
    sourceUrl: "https://shivsrusthi.blogspot.com/2025/01/blog-post_47.html",
  },
  {
    id: "volunteer-meet-2024",
    title: "SPCT hosts a volunteer meet in Indapur",
    source: "LinkedIn · Tushar Ranjankar",
    date: "9 December 2024",
    summary:
      "A post by SPCT treasurer Tushar Ranjankar describes a volunteer meet focused on opportunities to contribute to education, healthcare and skill development initiatives.",
    sourceUrl:
      "https://www.linkedin.com/posts/tushar-ranjankar-9582872a8_communityservice-volunteermeet-socialimpact-activity-7275946567071653888-gJrG",
  },
  {
    id: "bawada-health-checks-2024",
    title: "Health examinations for sugarcane workers in Bawada",
    source: "iMirror",
    date: "8 January 2024",
    summary:
      "iMirror reported that SPCT's primary health centre conducted health examinations for 101 sugarcane workers in Bawada.",
    sourceUrl: "https://imirror.digital/Shankarao-Patil-Primary-Health-Centre",
  },
  {
    id: "wari-health-support-2022",
    title: "Medical support for Warkaris during the Ashadhi Wari",
    source: "Navarashtra",
    date: "3 July 2022",
    summary:
      "A report from Indapur describes a free medical check-up camp for Warkaris organised through the SPCT-operated primary health centre during the 2022 Ashadhi Wari.",
    sourceUrl:
      "https://www.navarashtra.com/maharashtra/sant-tukaram-maharaj-palkhi-ceremony-reached-in-indapur-nrka-300192.html",
  },
  {
    id: "sugarcane-worker-health-outreach-2022",
    title: "A series of health outreach reports from March 2022",
    source: "Shivsrushti News",
    date: "4–17 March 2022",
    summary:
      "Local reports from several dates in March document free health examinations for sugarcane workers in settlements served by the SPCT-operated primary health centre.",
    sourceUrl: "https://shivsrusthi.blogspot.com/2022/03/",
  },
  {
    id: "women-skills-profile-2021",
    title: "A profile of SPCT's women’s skills and community programmes",
    source: "Sakal",
    date: "13 September 2021",
    summary:
      "Sakal published a profile featuring the Trust chairperson's account of SPCT's work in women's vocational training, healthcare and student skill development.",
    sourceUrl:
      "https://www.esakal.com/pune/former-mp-inspired-shankrrao-patil-5000-women-became-selt-reliant-ass97",
  },
];
