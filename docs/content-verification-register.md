# SPCT Website — Content Verification Register

**Status:** Working draft for website planning  
**Prepared:** 26 December 2026  
**Purpose:** Keep proposed website wording, historical reporting, current activity and items awaiting documentary confirmation separate. This register is an editorial control document; it is not itself proof of any claim.

## 1. Proposed website structure

### Main navigation
1. Home
2. About SPCT
3. Our Work
4. CSR & Partnerships
5. Stories & Media
6. Contact

**Separate action:** Donate / Get Involved.

Programme, course, project and story detail pages should sit beneath the relevant main section rather than expanding the primary navigation.

### Our Work — proposed programme groups
1. **Education & Child Development:** Kopivarchi Shala; Akshay Shikshan Yojana; student scholarships and educational assistance; Earn-and-Learn support; historical junior-college initiative.
2. **Skills & Livelihood Development:** computer and IT training; fashion, garment and tailoring skills; women's vocational development; beauty and hair-related training; government-linked skill programmes where the relevant batch and scheme are confirmed.
3. **Healthcare & Medical Support:** Shankarrao Patil Primary Health Centre; rural medical outreach; sugarcane-worker health examinations; health-awareness activities.
4. **Rural & Community Development:** environmental initiatives; community-awareness programmes; blood-donation activities; rural workshops; other documented community projects.

These are proposed information groups, not a representation that every listed activity is currently operating. Each detail page must identify its status and date the evidence.

## 2. Historical figures — do not present as current totals

A Sakal report published on 13 September 2021 attributed the following historical figures to SPCT Chairperson Padmatai Bhosale:

| Reported activity | Figure | Publication context |
| --- | ---: | --- |
| Women reported as having become self-reliant | 5,000 | Reported in 2021 |
| Women reported as receiving employment opportunities | 1,500 | Reported in 2021 |
| Women reported as receiving free vocational training | 900+ | Reported in 2021 |
| Students reported as receiving Akshay Shikshan-related training during the pandemic | 500+ | Reported in 2021 |
| Sugarcane workers reported as receiving health examinations | 7,830 | Reported in 2021 |
| Vocational training types mentioned | 17+ | Reported in 2021 |

**Publication rule:** Attribute these as figures reported by SPCT in the 2021 Sakal article. Do not relabel them as current, independently audited, annual or cumulative totals without newer supporting records.

## 3. Verified event entry — one-time joint programme

**Event:** Successful Parenting and Tomorrow’s Technology workshop  
**Event date:** 15 February 2026 (Mahashivratri)  
**Publication date:** 16 February 2026  
**Reported by:** Sakal  
**Organisers named in the report:** Shankarrao Patil Charitable Trust, Indapur, and Vidyarthi Sahayyak Samiti, Pune.  
**Coverage:** Adolescent psychology, exam stress, mobile and gadget overuse, and parent-child communication; the report names psychologists Dr. Snehal Maheshkar and Dr. Smita Joshi as speakers.

The user has confirmed that this was a one-time jointly organised event. The site may include the dated event with a link to the original report. It must not imply an institutional affiliation, shared governance, continuing partnership or a VSS programme operated by SPCT.

## 4. Claims requiring documentary confirmation before publication

| Area | Existing claim or content | Evidence / decision needed | Safe interim treatment |
| --- | --- | --- | --- |
| Trust history | Trust established through donation of Late Shri Shankarrao Patil's residence bungalow | Trust deed, donation instrument or approved Trust history | Do not state as established fact until confirmed |
| Registration date | Directory lists 26 October 2015; a 2021 report describes establishment in 2016 | Registration certificate and Trust-approved explanation of registration vs. operational start | Do not choose one date or conflate the two |
| Leadership | Trustee names, designations, biographies and external credentials | Current trustee resolution / approved roster and approved bios | Keep bios focused on confirmed SPCT role |
| Vision and mission | Current English wording is grammatically unclear | Trust-approved English and/or Marathi wording | Do not silently invent a new official mission |
| Programmes | Six programme records combine current, past and future-oriented descriptions | Current programme owner confirmation, latest activity date and evidence | Label as historical, current, paused or planned |
| Courses | Ten coded course entries include durations and eligibility | Current batch list, admissions status, duration, eligibility, fees and awarding body | Do not imply admissions are open or that every course is currently offered |
| DDU-GKY / government schemes | Government-linked training and partner language | Current sanction, affiliation, project order or authorised status documentation | Use scheme name only with its accurate period and role |
| CSR | 80G, DDU-GKY, Schedule VII and Public Trust badges | Valid certificates, registration records, CSR-1 (where applicable), project agreements and reports | Do not present Schedule VII alignment as a certification |
| Donations | Online payment URL, bank beneficiary and 80G eligibility | Written confirmation of payment portal ownership, active bank details and current 80G approval | Do not promise tax deductions or a receipt until verified |
| Contact | Phone, email, office addresses and contact-person role | Confirmation that details are current and authorised for publication | Avoid changing details without confirmation |
| Social channels | No confirmed official URLs in the reviewed source | Official profile URLs supplied or confirmed by SPCT | Do not link unofficial or personal accounts |
| Testimonials | Named individual stories and photographs | Consent for public use, approved wording and date/context | Hold until consent and accuracy are confirmed |

## 5. Programme and course detail-page content checklist

Every programme detail page should record:
- Official programme name and approved short description.
- Audience / intended beneficiaries.
- Activities actually delivered.
- Current status: active, seasonal, completed, paused or planned.
- Latest verified activity date.
- Location(s) and responsible contact.
- A genuine photograph with a verified caption and usage approval.
- Related reports, media or project documents.

Every course detail page should record:
- Course title and awarding / certifying body, if any.
- What learners study.
- Eligibility and prerequisites.
- Duration and delivery format.
- Fees or subsidy status.
- Admission status and next batch date.
- Enquiry method that actually reaches the Trust.

Historical courses should be placed in an archive, not mixed with current admissions.

## 6. Media and image controls

The reviewed repository contains photographs, group images, collages, newspaper clippings and a Robotics / STEM promotional poster. A file's folder name alone is not proof of what the image depicts.

Before assigning any image to a public programme page or gallery, record:
- Exact filename.
- What is visibly shown.
- Actual activity / event and date, if known.
- Programme and location.
- Original source and rights / consent status.
- Approved caption and alt text.

Newspaper clippings belong in **Press Coverage**, not the activity-photo gallery. Collages should not be captioned as one discrete event unless the individual panels are understood. Partner-reported impact figures must not be attributed to SPCT without evidence.

The repository audit also found image files whose bytes appear to be JPEG although their extension is .webp. Standardise the file format and extension together, then update references and verify rendering.

## 7. Functional work that requires implementation and testing

| Feature | Current issue found in source review | Required outcome |
| --- | --- | --- |
| Contact form | Submission currently changes local UI state only | Send/store the enquiry and show success only after confirmed delivery |
| CSR enquiry form | Submission currently changes local UI state only | Deliver the enquiry to an authorised destination and report failures honestly |
| Donation amount | Selected amount changes helper text but is not passed into the external payment link | Confirm payment integration and amount handling before enabling amount-specific claims |
| Privacy policy | Wording must match the real form and data workflow | Update after backend, retention and consent decisions |
| Terms | Wording must match actual donations and course admissions | Update after those workflows are verified |
| Header / footer | Footer uses an SP text mark while header uses the logo asset | Approve and implement consistent brand treatment |
| Course data | Duplicate course datasets exist | Establish one source of truth after confirming which courses are current |
| Tests | Existing tests do not cover real form delivery | Add tests for validation, successful submission and failure states |

## 8. Status vocabulary for all public copy

Use these distinctions consistently:
- **Current:** supported by recent records and confirmed by the responsible SPCT representative.
- **Historical:** happened in the past; show the date or reporting period.
- **Completed:** a defined project or event has ended.
- **Seasonal:** runs at certain times; show the latest and/or next confirmed period.
- **Planned:** proposed, not yet delivered.
- **Partner activity:** name each organisation's specific role and avoid implying an ongoing relationship unless documented.

Do not publish an unqualified beneficiary number, course claim, compliance badge, partnership, event caption or donation promise when the available evidence does not support it.

## 9. Approval workflow

1. SPCT confirms the facts and supporting documents for each item.
2. Draft page copy is prepared from confirmed material and marked historical/current/planned as appropriate.
3. SPCT reviews and approves the copy, photos, captions and public contact information.
4. Implementation is made on a development branch, not directly on main.
5. Forms, payment links, navigation, mobile layouts, media and accessibility are tested.
6. The reviewed changes are merged only after approval.

**Important:** This register is a planning aid. It does not certify legal, tax, financial, programme or beneficiary claims.
