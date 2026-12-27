export type GalleryCategory = "all" | "education" | "skills" | "health" | "community";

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
  description: string;
  embedUrl: string;
};

export type NewsItem = {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  sourceUrl: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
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
    id: "community-support-children",
    title: "Community support for children",
    category: "community",
    caption: "A newspaper clipping dated August 2020 reporting mask and haircut support for children.",
    image: "/spct-media/csr/women/pic4-rural.webp",
  },
  {
    id: "programme-and-press-collage",
    title: "Programme moments and press archive",
    category: "community",
    caption: "A multi-image archive collage bringing together health outreach, newspaper coverage and student-related moments.",
    image: "/spct-media/csr/women/pic3.webp",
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

export const videoItems: VideoItem[] = [
  {
    id: "spct-video-01",
    title: "SPCT video · 01",
    description: "A recording from the Trust’s official YouTube archive.",
    embedUrl: "https://www.youtube-nocookie.com/embed/Fa8Awokjq58",
  },
  {
    id: "spct-video-02",
    title: "SPCT video · 02",
    description: "A recording from the Trust’s official YouTube archive.",
    embedUrl: "https://www.youtube-nocookie.com/embed/s2nTQpUH8p0",
  },
  {
    id: "spct-video-03",
    title: "SPCT video · 03",
    description: "A recording from the Trust’s official YouTube archive.",
    embedUrl: "https://www.youtube-nocookie.com/embed/_1JeYLjE4Pw",
  },
  {
    id: "spct-video-04",
    title: "SPCT video · 04",
    description: "A recording from the Trust’s official YouTube archive.",
    embedUrl: "https://www.youtube-nocookie.com/embed/j8CoycjP4Tg",
  },
  {
    id: "spct-video-archive",
    title: "SPCT video archive",
    description: "A video from the Trust’s existing website media archive.",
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
    id: "health-awareness-workshop-2025",
    title: "Health-awareness workshop with Arogya Sandesh Pratishthan",
    source: "Times45 News",
    date: "June 2025",
    summary:
      "A joint health-awareness workshop held at the SPCT hall with Arogya Sandesh Pratishthan. The report says more than 150 volunteers took part in the health-awareness initiative.",
    sourceUrl: "https://www.times45news.in/2025/06/blog-post_42.html",
  },
  {
    id: "teacher-recognition-sjs-college-2025",
    title: "State-level teacher honour at SPCT-operated SJS Science and Commerce College",
    source: "Dainik Maharashtra Jeet",
    date: "9 February 2025",
    summary:
      "A newspaper report records a state-level meritorious teacher award presented through SJS Science and Commerce College, Baramati, operated by SPCT, in association with Latur Science Academy.",
    sourceUrl: "https://www.dainikmaharastrajeet.in/media/2025-02/9-feb_maharashtra-jit_.pdf#page=2",
  },
  {
    id: "blood-donation-camp-2025",
    title: "Blood donation camp held in memory of Karmayogi Shankarrao Patil",
    source: "Shivsrushti News",
    date: "14 September 2025",
    summary:
      "The report covers a blood donation camp organised by SPCT in memory of Karmayogi Shankarrao Patil.",
    sourceUrl: "https://shivsrusthi.blogspot.com/2025/09/",
  },
  {
    id: "eco-ganeshotsav-2025",
    title: "An eco-conscious Ganesh festival with a social message",
    source: "Shivsrushti News",
    date: "28 August 2025",
    summary:
      "SPCT's 2025 Ganesh festival carried messages about environmental awareness and excessive mobile-phone use.",
    sourceUrl: "https://shivsrusthi.blogspot.com/2025/08/blog-post_28.html",
  },
  {
    id: "children-literature-gathering-announcement-2025",
    title: "Announcement of a Marathi children's literature gathering",
    source: "Shivsrushti News",
    date: "29 January 2025",
    summary:
      "SPCT announced a rural Marathi children's literature gathering planned for 1–2 February 2025.",
    sourceUrl: "https://shivsrusthi.blogspot.com/2025/01/blog-post_47.html",
  },
  {
    id: "volunteer-meet-2024",
    title: "SPCT hosts a volunteer meet in Indapur",
    source: "LinkedIn · Tushar Ranjankar",
    date: "9 December 2024",
    summary:
      "A post by SPCT treasurer Tushar Ranjankar describes a volunteer meet focused on education, healthcare and skill development initiatives.",
    sourceUrl:
      "https://www.linkedin.com/posts/tushar-ranjankar-9582872a8_communityservice-volunteermeet-socialimpact-activity-7275946567071653888-gJrG",
  },
  {
    id: "mobile-health-outreach-5100-2022",
    title: "Mobile health checks for sugarcane workers in the fields",
    source: "TV9 Marathi",
    date: "14 February 2022",
    summary:
      "TV9 reported that approximately 5,100 sugarcane workers received health examinations and free medicines through SPCT's mobile health initiative during the 2021–22 season, across the Karmayogi and Nira-Bhima factory areas.",
    sourceUrl:
      "https://www.tv9marathi.com/agriculture/health-check-up-of-sugarcane-labourers-5000-labourers-benefited-638090.html/amp",
    image: "https://images.tv9marathi.com/wp-content/uploads/2022/02/14174959/Sugarcane-Labour-01-compressed.jpg?q=75&w=600",
    imageAlt: "Sugarcane workers and medical staff gathered at a field-based mobile health camp.",
    imageCredit: "Photo published by TV9 Marathi",
  },
  {
    id: "mobile-health-outreach-3545-2025",
    title: "Mobile health examinations across 51 villages",
    source: "Dainik Prabhat",
    date: "23 December 2024 – 23 January 2025",
    summary:
      "Dainik Prabhat reported that 3,545 sugarcane workers received free health examinations and treatment during a 32-day mobile-clinic initiative in the Karmayogi factory area.",
    sourceUrl:
      "https://archive.dainikprabhat.com/pune-district-free-health-checkup-of-3545-sugarcane-labourers/",
  },
  {
    id: "health-awareness-volunteers-2025",
    title: "Health-awareness workshop involves more than 150 volunteers",
    source: "Times45 News",
    date: "13 June 2025",
    summary:
      "A workshop organised by SPCT and Arogya Sandesh Pratishthan at the Trust hall brought more than 150 volunteers into the Aarogyadoot / Aarogyatai health-awareness initiative.",
    sourceUrl: "https://www.times45news.in/2025/06/blog-post_42.html",
  },
  {
    id: "volunteer-meet-local-press-2024",
    title: "Local volunteers express interest in SPCT's community work",
    source: "Hindhvi Swarajya News",
    date: "11 December 2024",
    summary:
      "A local report describes the 9 December 2024 volunteer meet, including discussion of Kopivarchi Shala, the Primary Health Centre and the Trust's education, health, women’s empowerment and skills work.",
    sourceUrl: "https://hindhviswarajay.blogspot.com/2024/12/blog-post.html",
  },
  {
    id: "bawada-health-checks-2024",
    title: "Health examinations for sugarcane workers in Bawada",
    source: "iMirror",
    date: "8 January 2024",
    summary:
      "iMirror reported that the SPCT-operated primary health centre examined 101 sugarcane workers in Bawada.",
    sourceUrl: "https://imirror.digital/Shankarao-Patil-Primary-Health-Centre",
    image: "https://imirror.digital/uploads/images/202401/image_870x_659bcd2bf3bea.jpg",
    imageAlt: "A group of healthcare workers and community members gathered beside a mobile health vehicle in a field.",
    imageCredit: "Photo published by iMirror",
  },
  {
    id: "ashadhi-wari-health-camp-2022",
    title: "Medical support for Warkaris during the Ashadhi Wari",
    source: "Navarashtra",
    date: "3 July 2022",
    summary:
      "A report describes free health examinations for Warkaris through the SPCT-operated primary health centre during the 2022 Ashadhi Wari.",
    sourceUrl:
      "https://www.navarashtra.com/maharashtra/sant-tukaram-maharaj-palkhi-ceremony-reached-in-indapur-nrka-300192.html",
    image: "https://media.assettype.com/navarashtra/import/media.navarashtra.com/wp-content/uploads/2022/07/VARKARI.jpg?auto=format%2Ccompress&fit=max&w=900",
    imageAlt: "Photograph accompanying Navarashtra's report on the Ashadhi Wari in Indapur.",
    imageCredit: "Photo published by Navarashtra",
  },
  {
    id: "health-outreach-press-2022",
    title: "Health outreach and support for sugarcane-worker families",
    source: "Pudhari · archived press clipping",
    date: "26 February 2022",
    summary:
      "A newspaper clipping in SPCT’s archived media shows reporting on health examinations and clothing support for sugarcane-worker families.",
    sourceUrl: "/spct-media/csr/arogya/pic4.webp",
    image: "/spct-media/csr/arogya/pic4.webp",
    imageAlt: "Archived Pudhari newspaper coverage of SPCT health and community activities.",
    imageCredit: "SPCT archived press clipping",
  },
  {
    id: "sugarcane-worker-health-checks-2022",
    title: "Health examinations for sugarcane workers near Shahajinagar",
    source: "Shivsrushti News",
    date: "March 2022",
    summary:
      "A series of local reports describes free health examinations for sugarcane workers in settlements served by the SPCT-operated primary health centre.",
    sourceUrl: "https://shivsrusthi.blogspot.com/2022/03/",
  },
  {
    id: "women-skills-profile-2021",
    title: "A Sakal profile of SPCT’s women’s skills and community programmes",
    source: "Sakal",
    date: "13 September 2021",
    summary:
      "Sakal published a profile featuring the Trust chairperson's account of SPCT's work in women's vocational training, healthcare and student skill development.",
    sourceUrl:
      "https://www.esakal.com/pune/former-mp-inspired-shankrrao-patil-5000-women-became-selt-reliant-ass97",
    image: "https://cf-images.assettype.com/esakal/2021-09/73e0c482-6ad2-43ac-b743-2adecc254e12/209b8b8b_84f3_4b92_9dcc_19e4954b5d49.jpg?auto=format%2Ccompress&fit=max&w=900",
    imageAlt: "Photograph published with Sakal's profile of Shankarrao Patil Charitable Trust.",
    imageCredit: "Photo published by Sakal",
  },
  {
    id: "lockdown-support-children-2020",
    title: "Support for children at Maduli Balak Ashram during lockdown",
    source: "Lokmat · archived press clipping",
    date: "3 August 2020",
    summary:
      "An archived Lokmat clipping reports that children at Maduli Balak Ashram received free haircuts and masks during the lockdown period.",
    sourceUrl: "/spct-media/csr/women/pic4-rural.webp",
    image: "/spct-media/csr/women/pic4-rural.webp",
    imageAlt: "Archived Lokmat newspaper clipping about haircut and mask support for children.",
    imageCredit: "SPCT archived press clipping",
  },
];
