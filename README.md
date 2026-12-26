# Indapur Community Spark

Design and build a refined, high-trust, interactive React + Tailwind CSS homepage for Shankarrao Patil Charitable Trust (SPCT), Indapur, Maharashtra.

Aesthetic & Anti-Template Rules:
- Strictly avoid generic AI NGO templates, heavy dark backgrounds, and repetitive 3-column card grids.
- Light-First Palette (90-8-2 Balance):
  * 90% Light Surfaces: Pure White (#FFFFFF) for navbar and elevated surfaces over a Warm Off-White (#FAF9F6) canvas, with Subtle Cool Mist (#F3F5F8) for section contrast.
  * 8% Deep Civic Navy (#0F3D68): Matched to the organization's royal blue logo — used for editorial headings, active tabs, and footer.
  * 2% Heritage Crimson (#B91C1C): Matched to the logo's crimson red typography — used strictly for primary action buttons ("Donate / CSR", "Enquire") and subtle status pills.
- Typography & Readability: Pair Lora (serif) for headings with Plus Jakarta Sans (17px base body text, Deep Charcoal #1E293B) so middle-aged parents and rural students can read effortlessly.
- Micro-Interactions: Add smooth CSS transitions, hover lift on interactive rows, active pill animations, and a working mobile navigation drawer.

1. Sticky Header & Asymmetric Editorial Hero:
- Header: Pure White (#FFFFFF) with subtle bottom border (`border-slate-200`), a clean horizontal logo image slot (`/spct-logo.png` with fallback emblem + "SPCT" text) on left, 6 clean nav links (Home, About Us, Courses, Programs, CSR & Donate, Contact), clickable phone link "7057633555", and Heritage Crimson "Donate / CSR" CTA.
- Hero (55/45 split on Warm Off-White): Left column features location eyebrow "Indapur, Maharashtra • Est. 2015", serif headline "Education, skills and care for every family in Indapur", concise 2-line mission statement honoring Late Shri Shankarrao Patil's cooperative legacy, and dual CTAs ("Explore Skill Courses" in Deep Navy + "Partner / Donate" in Crimson). Right column features a large rounded photo frame ("SPCT Indapur Campus & Students") with an overlapping white glassmorphic badge: "80G Tax-Exempt Public Trust • 4 Core Pillars".

2. Legacy & Governance Strip (Editorial Split):
- Clean horizontal band pairing a dignified framed portrait slot of Late Shri Shankarrao Patil (former Maharashtra Cabinet Minister & 2-time MP whose Indapur residence bungalow was donated to start SPCT) with 3 crisp credential pillars: "Indapur & Pune Offices", "Free & Subsidized Skilling", and "4-Trustee Governance".

3. Interactive 4-Pillar Program Explorer (Tabbed Split View — NOT a Card Grid):
- Left side: 4 clickable vertical tabs with icons and subtle active indicator bars:
  1. "Skill & Vocational Training" (Tally Prime, Hardware & Networking, Diploma in Fashion Design, Robotics & AI, Govt. Batches)
  2. "Akshay Shikshan & Hostel" (Fee sponsorships, Earn-and-Learn stay, meals, water purification & youth sports)
  3. "SPCT Arogya Kendra" (Primary healthcare, mobile clinics for sugarcane workers & patient medical aid)
  4. "Women & Rural Upliftment" (Kopivarchi Shala study centers, women micro-enterprises & farmer tech workshops)
- Right side: Dynamic detail panel updating smoothly on click with program highlights, target beneficiaries, a photo slot, and a contextual action link.

4. Interactive Course Quick-Finder (Filterable Directory):
- Working qualification filter pills: "All Courses", "5th–10th Pass", "12th Pass & Above".
- Render clean, scannable horizontal course rows (not cramped cards) for: Tally Prime & Accounting, Computer Hardware & Networking, 1-Year Diploma in Fashion Design, Robotics & AI Coding, and Govt.-Certified Skill Batches.
- Each row shows duration, minimum qualification badge, "Free / Scholarship Available" tag, and a direct "Enquire on WhatsApp" button (linking to `https://wa.me/917057633555`).

5. Verified Community Voices (2x2 Editorial Quote Grid):
- Elevated white cards with subtle hairline borders featuring real SPCT beneficiaries and their exact stories:
  * Pratibha Sandeep Jain (28, widow supporting her daughter — Tally course fees sponsored by SPCT)
  * Priyanka Rajkumar Bansode (22, father unwell — studying Computer Hardware & Networking with Trust support)
  * Pruthviraj Navanath Waghmode (Hostel student from Karmala, Solapur — cricket, badminton, carrom & chess facilities)
  * Atul Maruti Aadlinge (Hostel student — safe pure drinking water filter facility)

6. Interactive 80G Support & CSR Module:
- Elevated white container on Soft Mist (#F3F5F8) background.
- Interactive preset chips (₹500, ₹1,000, ₹2,500, ₹5,000, Custom) that dynamically display how the contribution supports student skilling or medical aid, paired with an 80G tax-exemption note and a "View Bank & UPI Details" button that opens a clean modal with copyable bank/UPI placeholders.

7. Structured Deep Navy Footer (#0F3D68):
- 4-column layout: Trust summary including the Sanskrit motto "कर्मास्माभिस्थिनोति", Quick Navigation, Indapur Operational Office (Pune-Solapur Old Highway, Near SBI Bank, Indapur 413106) & Pune Registered Office (Bhosalenagar, Pune 411007), and Direct Contact (Mr. Tushar Ranjankar, 7057633555, secretaryspct@gmail.com).

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4acf6679-ac45-59bd-ac06-ce2b3bdff01e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
