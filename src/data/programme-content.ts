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
    links: [{ label: "Community Initiatives", slug: "community" }],
  },
];

export const programmeDetails: ProgrammeDetail[] = [
  {
    slug: "kopivarchi-shala",
    title: "Kopivarchi Shala",
    group: "education",
    introduction:
      "Kopivarchi Shala is an education initiative described by SPCT for children of seasonal sugarcane-harvesting workers. Its central idea is to bring learning support closer to children when their families move temporarily for work.",
    sections: [
      {
        heading: "Learning around seasonal migration",
        body:
          "When families move with the sugarcane harvest, children can face interruptions to school and everyday learning. Kopivarchi Shala is described as a way of taking study support to the temporary settlements where these families stay, rather than expecting children to travel back to their usual school each day.",
      },
      {
        heading: "A named initiative in SPCT's public record",
        body:
          "A local report published in January 2025 described Kopivarchi Shala as one of the initiatives SPCT had been running for children of sugarcane workers. A February 2026 Sakal report also identified the initiative in its coverage of an SPCT event and named its project lead among those present. These reports provide dated public context; they do not establish the programme's current timetable or locations.",
      },
      {
        heading: "What families should confirm",
        body:
          "Current operating locations, age groups, teaching schedule, enrolment process and the latest activity date should be confirmed directly with SPCT before families rely on this page for service availability.",
      },
    ],
    audience: "Children in seasonal sugarcane-worker families and rural communities.",
    verificationNote:
      "The public sources below establish historical activity, not the current status of every study centre. Please contact SPCT to confirm current locations, age groups and schedules.",
    sources: [
      {
        title: "SPCT's rural initiatives and children's literature gathering",
        publisher: "Shivsrushti News",
        publishedDate: "29 January 2025",
        summary:
          "The report refers to Kopivarchi Shala and Ojas Bal Sanskar Kendra as initiatives being carried out for children of sugarcane workers.",
        url: "https://shivsrusthi.blogspot.com/2025/01/blog-post_47.html",
      },
      {
        title: "Successful Parenting and Tomorrow's Technology Workshop",
        publisher: "Sakal",
        eventDate: "15 February 2026",
        publishedDate: "16 February 2026",
        summary:
          "The event report names Bharat Borate in connection with Kopivarchi Shala and identifies him among the people present.",
        url: "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
      },
    ],
  },
  {
    slug: "ojas-bal-sanskar-kendra",
    title: "Ojas Bal Sanskar Kendra",
    group: "education",
    introduction:
      "Ojas Bal Sanskar Kendra is named in local reporting as part of SPCT's child-focused initiatives in the Indapur area.",
    sections: [
      {
        heading: "A child-focused initiative",
        body:
          "A January 2025 local report describes Ojas Bal Sanskar Kendra alongside Kopivarchi Shala and health-related activities for communities connected with sugarcane work. The published report provides a public reference to the initiative, but does not give a full programme description, age range or current operating details.",
      },
      {
        heading: "Information still to be confirmed",
        body:
          "SPCT should confirm the centre's purpose, age groups, location, activity schedule, latest operating date and whether enrolment is currently available before the website presents it as an active service.",
      },
    ],
    audience: "Children and families, subject to SPCT's confirmed programme scope.",
    verificationNote:
      "The available public report names the initiative but does not establish current availability or detailed services. Contact SPCT for confirmed information.",
    sources: [
      {
        title: "SPCT's rural initiatives and children's literature gathering",
        publisher: "Shivsrushti News",
        publishedDate: "29 January 2025",
        summary:
          "The article names Ojas Bal Sanskar Kendra among SPCT's child-focused initiatives.",
        url: "https://shivsrusthi.blogspot.com/2025/01/blog-post_47.html",
      },
    ],
  },
  {
    slug: "student-support",
    title: "Akshay Shikshan Yojana & Student Support",
    group: "education",
    introduction:
      "SPCT's programme records describe educational assistance for students facing financial hardship, including Akshay Shikshan Yojana and an Earn-and-Learn residential initiative.",
    sections: [
      {
        heading: "Akshay Shikshan Yojana",
        body:
          "The Trust's records describe Akshay Shikshan Yojana as educational assistance for students experiencing financial difficulty. The current eligibility criteria, application process, support amounts and availability need confirmation before the website invites applications.",
      },
      {
        heading: "Earn-and-Learn support",
        body:
          "The existing programme description refers to residential support, meals, drinking water and sports facilities. The current operating status, location, capacity, eligibility and exact facilities should be confirmed before any of these are presented as services available today.",
      },
      {
        heading: "A careful approach to student enquiries",
        body:
          "Families and students should contact SPCT for the current support criteria and application process. The website should not imply that a scholarship, hostel place or financial assistance is guaranteed.",
      },
    ],
    audience: "Students from Indapur and nearby areas who may need educational or residential support.",
    verificationNote:
      "Confirm current scheme status, eligibility, application process and residential support availability directly with SPCT. This page does not announce an open application cycle.",
  },
  {
    slug: "women-skills",
    title: "Women & Skill Development",
    group: "skills",
    introduction:
      "SPCT's programme and course records describe vocational learning for women and young people, alongside digital and workplace training intended to build practical capabilities.",
    sections: [
      {
        heading: "Vocational and livelihood skills",
        body:
          "The course records list tailoring, basic sewing, fashion design, garment making, fabric printing, beauty culture, makeup and hair-related training. These areas reflect the Trust's recorded course portfolio; they do not confirm that every course is currently running or open for admission.",
      },
      {
        heading: "Digital and workplace learning",
        body:
          "The wider course catalogue includes computer literacy, accounting and Tally Prime, computer hardware and networking, spoken English and soft skills. Historical Maharashtra vocational-training listings include SPCT among providers for computer hardware, networking, tailoring, beauty and fashion-related trades. Visitors can explore the separate course directory and contact SPCT to verify current batch information.",
      },
      {
        heading: "Jawed Habib training and Unmesh Skill Festival",
        body:
          "SPCT's YouTube channel archive includes a guidance-session video about Jawed Habib Academy hair and mehendi courses. A 2025 local report also describes students from the Trust's Jawed Habib department contributing to the eco-conscious Ganeshotsav. The channel screenshot supplied by SPCT includes a video titled Unmesh Skill Festival 2024. These are historical programme records; current course and festival schedules are not confirmed.",
      },
      {
        heading: "What historical records show",
        body:
          "An NSDC-published batch record dated October 2019 lists Sewing Machine Operator training at the Shankarrao Patil Charitable Trust location in Indapur. This is evidence of a past training batch, not a current admission notice.",
      },
      {
        heading: "DDU-GKY public record",
        body:
          "The Kaushal Bharat training-centre report dated 27 December 2026 lists three batches under a 2019–20 Maharashtra sanction order: 105 candidates enrolled, 103 trained and 51 certified. The same record shows zero appointments and placements. The portal warns that legacy-data migration may cause discrepancies and states that the data is owned by the respective State SRLM.",
      },
    ],
    audience: "Women, young people and learners interested in vocational, digital and workplace skills.",
    verificationNote:
      "Current batches, eligibility, duration, fees or subsidy, delivery mode, certification and placement support must be confirmed with SPCT. The historical government records linked below are not current admission information.",
    sources: [
      {
        title: "Historical Maharashtra vocational training provider list",
        publisher: "Maharashtra State Skill Development Society",
        publishedDate: "2019",
        summary:
          "The state list includes SPCT's Baramati training provider and trades including ICT, fashion design, garment making, beauty culture and hair dressing.",
        url: "https://s3.ap-south-1.amazonaws.com/kaushalya.mahaswayam.in/mssds/tendersnotices/notices_1573046633_annx4.pdf",
      },
      {
        title: "Sewing Machine Operator batch record",
        publisher: "National Skill Development Corporation",
        publishedDate: "October 2019",
        summary:
          "An NSDC batch detail file lists SPCT's Indapur location for Sewing Machine Operator training.",
        url: "https://www.nsdcindia.org/RP_Batch_Detail/07-10-2019/index.html",
      },
      {
        title: "Training Centre Wise Details — SPCT",
        publisher: "Kaushal Bharat / DDU-GKY",
        publishedDate: "27 December 2026",
        summary:
          "The portal's SPCT row lists three batches, 105 enrolled, 103 trained, 51 certified and zero appointments or placements, with a legacy-data migration disclaimer.",
        url: "https://kaushalbharat.gov.in/public-report/gettrainingcenter?so_id=MTAwMzY2OQ%3D%3D",
      },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare & Medical Support",
    group: "healthcare",
    introduction:
      "SPCT's public record describes the Shankarrao Patil Prathamik Arogya Kendra and health outreach for sugarcane workers and rural families.",
    sections: [
      {
        heading: "Primary healthcare and outreach",
        body:
          "Local reporting documents health examinations carried out by the Trust-operated primary health centre for sugarcane workers. The reports show how the centre's work has included outreach beyond a fixed facility and into workers' settlements and fields.",
      },
      {
        heading: "Field-based healthcare for sugarcane workers",
        body:
          "TV9 Marathi reported in February 2022 that the Trust's mobile health initiative had examined approximately 5,100 sugarcane workers during that season across the Karmayogi Shankarrao Patil and Nira-Bhima sugar factory areas. The report describes primary checks and free medicines being provided directly in the sugarcane fields, with more serious cases referred to nearby hospitals. These are historical figures reported for that season, not a current annual total.",
      },
      {
        heading: "51 villages reached during the 2024–25 season",
        body:
          "Dainik Prabhat reported that 3,545 sugarcane workers in 51 villages received free health examinations and treatment during a 32-day outreach effort from 23 December 2024 to 23 January 2025. The report describes the mobile clinic visiting the fields where harvesting work was taking place.",
      },
      {
        heading: "A documented health examination in Bawada",
        body:
          "On 8 January 2024, iMirror reported that 101 sugarcane workers in Bawada village received health examinations through the Shankarrao Patil Primary Health Centre. This is a separate dated activity report, not a statement of current clinic hours or available services.",
      },
      {
        heading: "Before visiting the centre",
        body:
          "The current operating status, address, hours, clinical team, services and patient eligibility should be confirmed directly with SPCT. The website should not be used as an emergency-care directory or a substitute for confirming availability before travel.",
      },
    ],
    audience: "Sugarcane workers and rural families, subject to the centre's confirmed service scope.",
    verificationNote:
      "The dated public report documents a 2024 outreach activity. Current operating status, hours and available medical services have not been confirmed in this website draft.",
    sources: [
      {
        title: "Mobile health checks for 5,100 sugarcane workers",
        publisher: "TV9 Marathi",
        eventDate: "2021–22 sugarcane season",
        publishedDate: "14 February 2022",
        summary:
          "TV9 reported that around 5,100 workers received field-based health examinations and free medicines through SPCT's mobile health initiative during the season.",
        url: "https://www.tv9marathi.com/agriculture/health-check-up-of-sugarcane-labourers-5000-labourers-benefited-638090.html/amp",
      },
      {
        title: "3,545 sugarcane workers receive free health examinations across 51 villages",
        publisher: "Dainik Prabhat",
        eventDate: "23 December 2024 – 23 January 2025",
        publishedDate: "January 2025",
        summary:
          "The report documents a 32-day mobile health outreach effort across 51 villages in the Karmayogi factory area.",
        url: "https://archive.dainikprabhat.com/pune-district-free-health-checkup-of-3545-sugarcane-labourers/",
      },
      {
        title: "Separate field-health reports from March 2022",
        publisher: "Shivsrushti News",
        publishedDate: "4–17 March 2022",
        summary:
          "The archive contains separate local reports of free health examinations for sugarcane workers in several settlements. Figures in the separate reports are not combined into one total.",
        url: "https://shivsrusthi.blogspot.com/2022/03/",
      },
      {
        title: "Medical support for Warkaris during the 2022 Ashadhi Wari",
        publisher: "Navarashtra",
        eventDate: "July 2022",
        publishedDate: "3 July 2022",
        summary:
          "A report describes free medical check-ups through the SPCT-operated primary health centre during the Ashadhi Wari.",
        url: "https://www.navarashtra.com/maharashtra/sant-tukaram-maharaj-palkhi-ceremony-reached-in-indapur-nrka-300192.html",
      },
      {
        title: "101 sugarcane workers receive health examinations in Bawada",
        publisher: "iMirror",
        eventDate: "8 January 2024",
        publishedDate: "8 January 2024",
        summary:
          "The report states that 101 sugarcane workers in Bawada received examinations through the Trust-operated primary health centre.",
        url: "https://imirror.digital/Shankarao-Patil-Primary-Health-Centre",
      },
    ],
  },
  {
    slug: "community",
    title: "Rural & Community Initiatives",
    group: "community",
    introduction:
      "SPCT's public activity record includes volunteer engagement, educational and parenting workshops, and activities that bring local people together around community needs.",
    sections: [
      {
        heading: "Volunteers and local participation",
        body:
          "A public post by SPCT Treasurer Tushar Ranjankar describes a volunteer meet hosted by the Trust in Indapur on 9 December 2024. It refers to discussion around education, healthcare, skills and initiatives such as Kopivarchi Shala and primary health centres, with local volunteers and community representatives in attendance.",
      },
      {
        heading: "Learning beyond the classroom",
        body:
          "On 15 February 2026, SPCT and Vidyarthi Sahayyak Samiti, Pune, jointly organised a one-time workshop on successful parenting and tomorrow's technology. Sakal's report describes discussions on adolescent psychology, exam stress, mobile and gadget overuse, and communication between parents and children. This was a specific joint event and does not establish an ongoing institutional partnership.",
      },
      {
        heading: "Health awareness and volunteer learning",
        body:
          "A Times45 News report dated 13 June 2025 describes a health-awareness workshop organised at the SPCT hall with Arogya Sandesh Pratishthan. The report says more than 150 volunteers took part in the 'Aarogyadoot / Aarogyatai' initiative. This is a dated workshop record; it does not by itself establish a permanent volunteer service or current volunteer enrolment.",
      },
      {
        heading: "Culture, creativity and social messages",
        body:
          "A local report dated 28 August 2025 describes an SPCT Ganeshotsav activity in which students from the Jawed Habib department made an idol from old newspapers, used paper materials for decoration and fashion-design students created the idol's clothing. The reported theme was awareness about excessive mobile-phone use. A separate January 2025 article announced a rural Marathi children's literature gathering planned for 1–2 February, including student competitions. The announcement should not be treated as independent confirmation of the event's completion.",
      },
      {
        heading: "Other rural and community work",
        body:
          "SPCT's programme material also refers to farmer awareness, agricultural technology and community activities. Specific villages, dates, organisers and outcomes should be documented individually before they are described as continuing programmes. Future proposals should remain separate from completed or operating activities.",
      },
    ],
    audience: "Local families, volunteers, farmers, students and community organisations.",
    verificationNote:
      "The sources below document specific events. They do not confirm a permanent volunteer programme, ongoing institutional partnership or current schedule for the activities described.",
    sources: [
      {
        title: "Volunteer Meet at Shankarrao Patil Charitable Trust, Indapur",
        publisher: "Tushar Ranjankar (public LinkedIn post)",
        eventDate: "9 December 2024",
        publishedDate: "December 2024",
        summary:
          "The Trust's Treasurer describes a volunteer meet and discussions about education, healthcare, skills and local initiatives.",
        url: "https://www.linkedin.com/posts/tushar-ranjankar-9582872a8_communityservice-volunteermeet-socialimpact-activity-7275946567071653888-gJrG",
      },
      {
        title: "Health-awareness workshop with Arogya Sandesh Pratishthan",
        publisher: "Times45 News",
        eventDate: "June 2025",
        publishedDate: "13 June 2025",
        summary:
          "The report describes a health-awareness workshop at SPCT's hall and says more than 150 volunteers took part in the Aarogyadoot / Aarogyatai initiative.",
        url: "https://www.times45news.in/2025/06/blog-post_42.html",
      },
      {
        title: "SPCT's eco-conscious Ganeshotsav",
        publisher: "Shivsrushti News",
        eventDate: "August 2025",
        publishedDate: "28 August 2025",
        summary:
          "The report describes students using recycled paper for the idol and decoration, with a social message about excessive mobile-phone use.",
        url: "https://shivsrusthi.blogspot.com/2025/08/blog-post_28.html",
      },
      {
        title: "Rural Marathi children's literature gathering announced",
        publisher: "Shivsrushti News",
        eventDate: "Planned for 1–2 February 2025",
        publishedDate: "29 January 2025",
        summary:
          "An announcement describes a proposed student literature gathering with literary guests and student activities.",
        url: "https://shivsrusthi.blogspot.com/2025/01/blog-post_47.html",
      },
      {
        title: "Successful Parenting and Tomorrow's Technology Workshop",
        publisher: "Sakal",
        eventDate: "15 February 2026",
        publishedDate: "16 February 2026",
        summary:
          "A dated report on the one-time workshop jointly organised by SPCT and Vidyarthi Sahayyak Samiti, Pune.",
        url: "https://www.esakal.com/amp/pune/todays-latest-district-marathi-news-ind26b03973-txt-pd-today-20260216095218",
      },
    ],
  },
  {
    slug: "unmesh-skill-festival",
    title: "Unmesh Skill Festival 2024",
    group: "skills",
    introduction:
      "Unmesh Skill Festival 2024 appears in SPCT's official YouTube channel archive as a dedicated skills-festival video.",
    sections: [
      {
        heading: "A named event in the channel archive",
        body:
          "The three-page SPCT YouTube screenshot supplied for this research shows a video titled Unmesh Skill Festival 2024. The screenshot identifies it as an event recording, but does not establish the complete festival schedule, participating institutions, number of learners or outcomes.",
      },
      {
        heading: "What should be documented next",
        body:
          "The event programme, date and venue, participating students, course or trade categories, judges or trainers, awards and original event photographs should be added when SPCT's records are available.",
      },
    ],
    audience: "Learners, trainers and community members interested in vocational skills and student achievement.",
    verificationNote:
      "The YouTube channel screenshot confirms that an event video is present in the SPCT archive. Detailed event information and outcomes have not yet been verified.",
    sources: [
      {
        title: "SPCT official YouTube channel",
        publisher: "Shankarrao Patil Charitable Trust",
        publishedDate: "Channel archive",
        summary:
          "The channel screenshot supplied by SPCT includes the video title Unmesh Skill Festival 2024.",
        url: "https://www.youtube.com/@spctngo/videos",
      },
    ],
  },
  {
    slug: "rural-village-projects",
    title: "Rural Village Projects",
    group: "community",
    introduction:
      "SPCT's earlier CSR page describes village-level work involving women's empowerment, environmental awareness and the introduction of agricultural technologies for farmers in the Indapur area.",
    sections: [
      {
        heading: "Work across rural communities",
        body:
          "The former website describes initiatives involving students, young people, farmers and women across the Indapur block. It presents this work as part of a wider effort to support rural and semi-rural communities through education, skills, medical aid, agriculture, sports and cultural activities.",
      },
      {
        heading: "Skills and women's empowerment",
        body:
          "The earlier programme description refers to vocational learning for college students, homemakers and young people, including garment-related and personal-care skills. It describes these courses as a way to build capabilities for employment or small enterprise. Current courses, eligibility and delivery arrangements need to be established separately before a new project is proposed.",
      },
      {
        heading: "Agriculture and environmental awareness",
        body:
          "The former CSR material also names environmental awareness and the introduction of agricultural technologies to farmers. The material supplied does not specify current village locations, project dates, beneficiary numbers or measured results for these activities.",
      },
    ],
    audience:
      "Women, farmers, young people and families in rural and semi-rural communities around Indapur.",
    verificationNote:
      "This page reflects the historical description from SPCT's former website. Current activities, village coverage and outcomes should be confirmed before they are included in a new CSR proposal.",
  }

  {
    slug: "exed-junior-college",
    title: "SPCT's EXED Junior College of Science & Commerce",
    group: "education",
    introduction:
      "SPCT's EXED Junior College in Baramati appears in government institute listings and in historical college announcements for 11th and 12th Science and Commerce admissions.",
    sections: [
      {
        heading: "A college initiative in Baramati",
        body:
          "Historical announcements from 2021 describe admission activity for 11th and 12th Science and Commerce at SPCT's EXED Junior College, located at Prathamesh Complex opposite T.C. College, Baramati. The announcements mention collaboration with Latur Science Academy and subjects including Crop Science and Information Technology.",
      },
      {
        heading: "Student recognition",
        body:
          "A college post dated 10 September 2023 describes a student felicitation programme organised by EXED Junior College and Latur Science Academy. This provides a dated record of academic recognition activity associated with the college.",
      },
      {
        heading: "Current information",
        body:
          "The available public sources are historical announcements and listings. Current affiliation, course availability, admission status, campus details and operation of the college should be confirmed before publishing a current admissions message.",
      },
    ],
    audience: "Students and families exploring junior college education in Science and Commerce.",
    verificationNote:
      "Historical admissions and student recognition are documented. Current academic operation, affiliation, admission intake and contact details require direct confirmation.",
    sources: [
      {
        title: "SPCT's EXED Junior College — archived announcements",
        publisher: "EXED Junior College public page mirror",
        publishedDate: "2021–2023",
        summary:
          "The page reproduces admission announcements for 11th and 12th Science and Commerce and a September 2023 student recognition event.",
        url: "https://www.schoolandcollegelistings.com/IN/Baramati/244764656256580/SPCT%27s-EXED-Jr.-College-of-Science-%26-Commerce",
      },
      {
        title: "SPCT's EXED Junior College of Science and Commerce",
        publisher: "Maharashtra DVET institute listing",
        publishedDate: "Listing accessed December 2026",
        summary:
          "The state vocational education institute directory includes the named EXED Junior College in Baramati.",
        url: "https://vti.dvet.gov.in/Admin/SearchInstitute/Index/4",
      },
    ],
  },
  {
    slug: "jawed-habib-training",
    title: "Jawed Habib Academy Training",
    group: "skills",
    introduction:
      "SPCT's public media and 2025 community reporting identify a Jawed Habib department within its training activities, including hair and mehendi guidance and student participation in cultural projects.",
    sections: [
      {
        heading: "Beauty, hair and mehendi learning",
        body:
          "SPCT's YouTube channel archive includes a guidance-session video relating to Jawed Habib Academy hair and mehendi courses. The title and thumbnail are visible in the channel screenshot supplied by SPCT. Exact batch details, course duration, certification and current admission status are not established by that screenshot.",
      },
      {
        heading: "Students contributing beyond the classroom",
        body:
          "A report dated 28 August 2025 describes students from the Jawed Habib department making a Ganesh idol from old newspapers for SPCT's eco-conscious Ganeshotsav. The activity also involved fashion-design students preparing the idol's clothing and decorations made from paper materials.",
      },
      {
        heading: "Current course information",
        body:
          "Course schedules, authorised course names, trainer details, fees, certification and current availability should be confirmed with SPCT before prospective learners are invited to apply.",
      },
    ],
    audience: "Learners interested in hair, mehendi, beauty and related vocational skills.",
    verificationNote:
      "The available evidence documents historical course-related media and a 2025 student activity. It does not confirm current admissions or a current franchise / licensing arrangement.",
    sources: [
      {
        title: "SPCT YouTube video archive",
        publisher: "SPCT official YouTube channel",
        publishedDate: "Channel archive",
        summary:
          "The channel screenshot includes a video titled as a guidance session on Jawed Habib Academy hair and mehendi courses.",
        url: "https://www.youtube.com/@spctngo/videos",
      },
      {
        title: "SPCT's eco-conscious Ganeshotsav",
        publisher: "Shivsrushti News",
        eventDate: "August 2025",
        publishedDate: "28 August 2025",
        summary:
          "The report identifies students from the Jawed Habib department as makers of a recycled-paper Ganesh idol.",
        url: "https://shivsrusthi.blogspot.com/2025/08/blog-post_28.html",
      },
    ],
  },
  {
    slug: "robotics-stem",
    title: "Robotics, AI & STEM Education",
    group: "skills",
    introduction:
      "SPCT's media archive includes robotics and STEM education material associated with LSCL Robotics, including videos about robotics education, AI and coding.",
    sections: [
      {
        heading: "Robotics and coding in the media archive",
        body:
          "The Trust's YouTube channel screenshot includes videos titled around Robotics Education (AI and Coding), with references to LSCL Robotics and SJCIP, Japan. The website media archive also contains an SPCT and LSCL Robotics flyer describing Robotics and STEM Lab set-up in schools.",
      },
      {
        heading: "What the available sources establish",
        body:
          "These materials establish that robotics and STEM education were presented in SPCT's public media. They do not establish the number of schools currently participating, the number of students reached by SPCT, a continuing delivery schedule or an ongoing partnership.",
      },
      {
        heading: "Current programme details",
        body:
          "SPCT should confirm the schools, project dates, curriculum, delivery partner, student participation and current status before presenting this as an active programme or making claims about reach.",
      },
    ],
    audience: "School students and young people interested in robotics, AI and coding.",
    verificationNote:
      "The sources below are historical media and promotional material. Current school participation and programme availability require confirmation.",
    sources: [
      {
        title: "SPCT YouTube video archive",
        publisher: "SPCT official YouTube channel",
        publishedDate: "Channel archive",
        summary:
          "The channel screenshot includes robotics education videos relating to AI, coding and LSCL Robotics.",
        url: "https://www.youtube.com/@spctngo/videos",
      },
    ],
  },
];

export function getProgrammeDetail(slug: string): ProgrammeDetail | undefined {
  return programmeDetails.find((item) => item.slug === slug);
}
