// Long-form detail pages (story.html?s=<slug>). Facts only from the verified master documents.
// Content strings are trusted HTML written here (links allowed). Photos can be a flat list or groups:
// photos: [{ h: "Group title", list: ["img/..", ..] }]. More photos are merged at runtime from
// img/r5/story/<slug>/manifest.json when that file exists.
import { odommo, odommoYears } from "./data.js";

const A = (t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const L = {
  diu: A("Daffodil International University", "https://daffodilvarsity.edu.bd/"),
  itm: A("Department of Information Technology & Management", "https://daffodilvarsity.edu.bd/department/itm"),
  bue: A("The British University in Egypt", "https://www.bue.edu.eg/"),
  undp: A("UNDP Egypt", "https://www.undp.org/egypt"),
  mdu: A("Mälardalen University", "https://www.mdu.se/en"),
  umbc: A("University of Maryland, Baltimore County (UMBC)", "https://umbc.edu/"),
  geist: A("GEIST Foundation", "https://geistfoundation.org/umbc-exchange-program/"),
  asef: A("Asia-Europe Foundation (ASEF)", "https://asef.org/"),
  odommo: A("Odommo '19", "https://www.facebook.com/odommo.19"),
  beige: A("Beige Corporation", "https://beige.app/"),
  tenms: A("10 Minute School", "https://10minuteschool.com/"),
  iris: A("The Iris Project", "https://theirisproject.org/"),
  taf: A("The Asia Foundation", "https://asiafoundation.org/")
};

export const stories = {
  cop30: {
    kicker: "Climate policy, Egypt", title: "Head of Delegation for Bangladesh, COP30 Simulation",
    dates: "Jul – Oct 2025", place: "Online, then Cairo, Egypt", cover: "img/r5/covers/hod.jpg",
    stats: [["130", "delegates"], ["47", "countries"], ["2,300+", "applicants"], ["Top 10", "policy paper"]],
    lead: `In 2025 ${L.bue}, with ${L.undp}, ran a simulation of the UN climate negotiations for young people. I was selected as a delegate, led the Bangladesh delegation in the bloc of Least Developed Countries, and my policy paper was ranked among the top 10.`,
    sections: [
      { h: "Online capacity building", ul: [
        "19 July to 2 August 2025, fully online",
        "Carbon literacy training and 4 modules: climate science and diplomacy, the UNFCCC architecture, mitigation and adaptation, and loss and damage",
        `Mentor group on Action for Climate Empowerment (ACE) with Dr. Doaa Ayoub of BUE`,
        "Each delegate wrote a research and policy paper" ] },
      { h: "My policy paper", p: [
        `${A("\"A Global Mutirão in the Classroom\"", "https://buescholar.bue.edu.eg/cop30/28")} proposes a national curriculum policy for Bangladesh that builds young people's capacity for green jobs, in line with the Sharm el-Sheikh Adaptation Agenda and ACE. Bangladesh was the 7th most affected country by climate disasters from 2000 to 2019 and has about 28 million people aged 10 to 24, so the paper argues that climate skills belong in the classroom. It was ranked in the top 10 and published on BUE Scholar.` ] },
      { h: "The conference in Cairo", ul: [
        "Fully funded notification on 23 August 2025: flights and accommodation provided",
        "4 to 8 October 2025 on the BUE campus in Cairo",
        "Named Head of Delegation for Bangladesh on the LDC bloc delegation list",
        "Presented my research on day 2 and negotiated in simulated sessions",
        "Joined panels on digital tools for climate empowerment, climate literacy and green skills, and youth, gender and Indigenous leadership",
        "Certificate of Participation, 17 December 2025" ] }
    ],
    facts: [["Organisers", "The British University in Egypt, UNDP Egypt, Danish Egyptian Dialogue Initiative"], ["My role", "Head of Delegation, Bangladesh (LDC bloc)"], ["Paper", "Top 10, published on BUE Scholar"], ["Funding", "Fully funded: flights and accommodation"]],
    photos: [
      { h: "At the conference", list: ["img/cop30-podium.jpg", "img/cop30-speaking.jpg", "img/g2/cop30-presenting.jpg", "img/g2/cop30-global-mutirao.jpg", "img/cop30-bd-flag.jpg", "img/g2/cop30-flags-delegate.jpg", "img/cop30-odommo-flag.jpg"] },
      { h: "With the delegates", list: ["img/cop30-group.jpg", "img/g2/cop30-delegates.jpg", "img/g2/cop30-delegates-outdoor.jpg", "img/g2/cop30-official.jpg", "img/cop30-bue.jpg", "img/g2/cop30-bue-delegate.jpg"] },
      { h: "Certificate", list: ["img/cert-cop30.jpg"] }
    ],
    links: [
      ["My paper on BUE Scholar", "https://buescholar.bue.edu.eg/cop30/28"],
      ["UNDP Egypt: closing speech of the COP30 Simulation by the Resident Representative", "https://www.undp.org/egypt/speeches/closing-speech-cop30-simulation-mock-confrence-chitose-noguchi-undp-egypt-resident-representative"],
      ["Zawya: students at the COP30 Simulation Conference in Cairo", "https://www.zawya.com/en/press-release/companies-news/university-of-europe-for-applied-sciences-students-champion-sustainability-on-the-global-stage-at-cop-30-simulation-conference-in-cairo-vwnfhbij"],
      ["Ahram Online coverage", "https://english.ahram.org.eg/News/577752.aspx"]],
    orgs: ["bue", "undp", "unfccc"],
    next: ["cop31", "Selected again: COP31 Simulation"]
  },

  cop31: {
    kicker: "Climate policy, 2026", title: "COP31 Simulation: selected again to represent Bangladesh",
    dates: "Jun – Oct 2026", place: "Online, and the Cairo conference", cover: "img/cert-cop31.jpg",
    lead: `In 2026 ${L.bue} and ${L.undp} opened a new, separate competition for the COP31 Simulation. I applied again and was selected to represent Bangladesh for a second year.`,
    sections: [
      { h: "Timeline", ul: [
        "June 2026: applied with a research area, a motivation statement and a short video",
        "28 June 2026: accepted",
        "4 to 18 July 2026: completed the online capacity-building phase, with certificate",
        "31 July 2026: submitted my policy paper",
        "9 August 2026: selected, and funded, for the in-person conference in Cairo (26 September to 1 October 2026). I was not able to travel this time." ] },
      { h: "My policy paper", p: [
        "\"From Warning to Empowering: Leveraging Bangladesh's Cyclone Preparedness Programme to Deliver Action for Climate Empowerment\", under the theme Youth, ACE and Capacity Building. It asks how the community-based Cyclone Preparedness Programme, which already reaches villages through trained volunteers, could also deliver climate education and youth engagement.",
        `Supervised by Ms. Renad Awad and Dr. Rasha Tawfiq of ${L.bue} and Dr. Ragaa Magdy of ${A("Ahram Canadian University", "https://www.acu.edu.eg/")}.` ] }
    ],
    facts: [["Organisers", "The British University in Egypt with UNDP Egypt"], ["Online phase", "4 – 18 Jul 2026, completed"], ["Conference", "Selected and funded"]],
    photos: [{ h: "Certificate", list: ["img/cert-cop31.jpg"] }],
    links: [["UNDP Egypt: BUE and UNDP open the global COP31 Simulation programme", "https://www.undp.org/egypt/press-releases/british-university-egypt-and-united-nations-development-programme-open-global-cop31-simulation-programme-conference"], ["UNDP Egypt: COP31 Simulation programme concludes", "https://www.undp.org/egypt/press-releases/undp-and-bue-conclude-cop31-simulation-programme-youth-proposals-climate-action"]],
    orgs: ["bue", "undp", "acu", "unfccc"],
    next: ["cop30", "The year before: COP30 Simulation"]
  },

  "erasmus-sweden": {
    kicker: "Erasmus+, Sweden", title: "Erasmus+ exchange semester at Mälardalen University",
    dates: "Jan – Jun 2024", place: "Västerås, Sweden", cover: "img/r5/covers/erasmus.jpg",
    stats: [["30", "ECTS credits"], ["4", "courses"], ["100%", "credits transferred"], ["6", "months, fully funded"]],
    lead: `${L.diu} nominated me for an ${A("Erasmus+", "https://erasmus-plus.ec.europa.eu/")} International Credit Mobility (KA171) scholarship, funded by the European Commission. I spent the spring semester of 2024 at ${L.mdu} in Västerås, Sweden. The scholarship covered tuition, a monthly stipend and travel.`,
    sections: [
      { h: "Courses (30 ECTS, all transferred to my DIU degree)", ul: [
        "Artificial Intelligence 2",
        "Smart Digital Platforms: Cloud Computing, Security and Big Data",
        "The Internationalisation Process of Companies",
        "Swedish for Foreign Students, level 1 (passed)" ] },
      { h: "What I learned and made", ul: [
        `A group mini-article on the ${A("feasibility and life-cycle assessment of exporting Bangladeshi jute bags to Sweden", "https://docs.google.com/document/d/1xmcyQLdMI_8uvBsAKYYbzhfGsioSUACTZzpEB0ijiSk/view")} as a plastic alternative`,
        "A company visit to IKEA in Västerås as part of the internationalisation course" ] },
      { h: "Participation on campus", ul: [
        "Volunteer company host at Högvarv VT24, the student union's career fair, as the named contact for Fortifikationsverket, Swecon and Nordea",
        "Represented Bangladesh at MDU's International Week" ] },
      { h: "Programmes and travel from Sweden", ul: [
        `2nd ASECU Youth Winter School, Kielce, Poland (March 2024): <a href="story.html?s=asecu-kielce">read more</a>`,
        `European Forum of Young Leaders, Warsaw, Poland (April 2024): <a href="story.html?s=efyl-warsaw">read more</a>`,
        `Sustainable Mindset, Erasmus+ Youthpass training programme, Hungary (May to June 2024): <a href="story.html?s=hungary">read more</a>`,
        "A tour of Europe in February 2024: France, Germany, Austria, Switzerland, the Netherlands, Luxembourg, Denmark and Belgium" ] }
    ],
    facts: [["Programme", "Erasmus+ KA171 International Credit Mobility"], ["Host", "Mälardalen University, Västerås"], ["Credits", "30 ECTS, all transferred to DIU"], ["Funding", "Tuition, stipend and travel"]],
    photos: [
      { h: "Campus", list: ["img/mdu-international-week.jpg", "img/sweden-odommo-flag.jpg"] },
      { h: "Exploring Europe", list: ["img/paris.jpg"] }
    ],
    links: [["Erasmus+ at Mälardalen University", "https://www.mdu.se/en/malardalen-university/student/during-your-studies/study-abroad/erasmus-"], ["Erasmus+ programme", "https://erasmus-plus.ec.europa.eu/"]],
    orgs: ["erasmus", "eu", "mdu", "diu"]
  },

  umbc: {
    kicker: "Exchange, USA", title: "UMBC Summer Intensive English & Cultural Leadership Exchange Program",
    dates: "9 Jul – 5 Aug 2023", place: "Baltimore, Maryland, USA", cover: "img/r5/covers/umbc.jpg",
    stats: [["10", "students from Bangladesh"], ["19", "countries at Cultural Day"], ["4", "weeks"], ["100%", "funded"]],
    lead: `In March 2023 the ${A("U.S. Embassy in Dhaka", "https://bd.usembassy.gov/")} selected me as one of a 10-member team from Bangladesh for the Summer Intensive English & Cultural Leadership Exchange Program at ${L.umbc}, run with the ${L.geist}. The programme was fully funded by the U.S. Embassy Dhaka.`,
    sections: [
      { h: "Learning", ul: [
        "ELCA 399: intensive English and American studies every morning",
        "Afternoon discussions, presentations and leadership challenges",
        "Essay on reducing gun violence in the United States, and a final class presentation",
        "Certificate of Completion from the UMBC English Language Institute, 3 August 2023" ] },
      { h: "Representing Bangladesh", ul: [
        "Spoke at the podium at the UMBC Welcome Day (14 July)",
        "At the Summer Cultural Day (18 July), with exchange students from 19 countries, our team presented Bangladesh, sang the national anthem and gifted lungi and gamcha to our teachers" ] },
      { h: "Exploring", ul: [
        "Washington, D.C.: the Lincoln Memorial, the White House and museums",
        "NASA's Goddard Space Flight Center",
        "Goucher College, the National Aquarium and Patapsco Valley State Park" ] }
    ],
    facts: [["Funded by", "U.S. Embassy Dhaka"], ["Partner", "GEIST Foundation"], ["Team", "10 students from Bangladesh"], ["Certificate", "UMBC English Language Institute, Aug 2023"]],
    photos: [
      { h: "On campus", list: ["img/umbc-flag.jpg", "img/umbc-podium.jpg", "img/g2/umbc-welcome-event.jpg", "img/g2/umbc-classroom.jpg", "img/g2/umbc-cultural-day.jpg", "img/umbc-summer.jpg", "img/g2/umbc-photo-booth.jpg"] },
      { h: "Exploring the USA", list: ["img/umbc-whitehouse.jpg", "img/umbc-nasa.jpg"] },
      { h: "Certificate", list: ["img/g-award-umbc.jpg", "img/cert-umbc.jpg"] }
    ],
    links: [["GEIST Foundation: UMBC exchange program", "https://geistfoundation.org/umbc-exchange-program/"], ["U.S. Embassy in Bangladesh", "https://bd.usembassy.gov/"]],
    orgs: ["usdos", "usembassy", "geist", "umbc", "nasa"]
  },

  asef: {
    kicker: "Asia-Europe Foundation, 2026", title: "ASEF Young Leaders Summit 2026: capacity training and multiplier workshop",
    dates: "Jun – Dec 2026", place: "Online, and Birishiri, Netrokona", cover: "img/asef-netrokona-1.jpg",
    stats: [["1 of 100", "selected"], ["3,600+", "applicants"], ["26", "youth in my workshop"], ["2,900+", "youth reached by all workshops"]],
    lead: `The ${L.asef} selected me as one of 100 young leaders from more than 3,600 applicants for the ASEFYLS 2026 Capacity Training on Anticipatory Leadership in the Arctic, run with ${A("UiT The Arctic University of Norway", "https://en.uit.no/")}.`,
    sections: [
      { h: "Capacity training", ul: [
        "9 June to 30 July 2026, online",
        "Webinars and study groups on anticipatory leadership, systems thinking and futures thinking",
        "Presented our Netrokona workshop to the whole cohort on the closing day" ] },
      { h: "My multiplier workshop", ul: [
        "\"Strengthening Ethnic Youth Leadership and Civic Engagement for Inclusive Governance and Community Development\", designed with Odommo '19",
        "23 October 2026 at YMCA Birishiri, Netrokona",
        "26 young people, 17 of them Indigenous, and 3 facilitators",
        "I led the session \"Communicating with Confidence: Essential Skills for Youth Leadership\"",
        "Funded by an ASEF grant and delivered within budget",
        "Games and group work, including the balloon game, to build trust and teamwork" ] },
      { h: "Published by ASEFEdu", p: [`The Asia-Europe Foundation's education arm published my article ${A("Bringing the Future into the Present: My ASEFYLS 2026 Journey from Learning to Local Action", "https://medium.com/asefedu/bringing-the-future-into-the-present-my-asefyls-2026-journey-from-learning-to-local-action-f089008f9e19")} on its Medium blog and shared it on its Facebook and Instagram pages. In it I write about what I learned in the online training and the 1-day programme we ran in Netrokona.`] }
    ],
    facts: [["Organiser", "Asia-Europe Foundation, with UiT The Arctic University of Norway"], ["Selection", "1 of 100 from 3,600+ applicants"], ["Workshop", "23 Oct 2026, YMCA Birishiri"], ["Certificate", "Dec 2026"]],
    photos: [
      { h: "Workshop in Netrokona", list: ["img/asef-netrokona-1.jpg", "img/asef-netrokona-2.jpg"] },
      { h: "Online sessions", list: ["img/asef-online.jpg"] },
      { h: "Certificates", list: ["img/cert-asef.jpg", "img/cert-asef-multiplier.jpg"] }
    ],
    links: [["ASEFEdu Blog on Medium: my article \"Bringing the Future into the Present: My ASEFYLS 2026 Journey from Learning to Local Action\"", "https://medium.com/asefedu/bringing-the-future-into-the-present-my-asefyls-2026-journey-from-learning-to-local-action-f089008f9e19"], ["ASEF: multiplier activities reach over 2,900 youth", "https://asef.org/news/asefyls-capacity-buildings-2026-multiplier-activities-reach-over-2900-youth/"], ["Closing session recording", "https://youtu.be/4-g2Vg-5eOw"]],
    orgs: ["asef", "odommo"]
  },

  iris: {
    kicker: "Odommo '19, 2026", title: "Iris Prize 2026: Global Runner-Up, Stem Prize",
    dates: "Nov 2026", place: "Gafargaon and Mymensingh, Bangladesh", cover: "img/iris/street-drama.jpg",
    stats: [["1,301", "applications"], ["108", "countries"], ["Runner-Up", "Stem Prize, global"]],
    lead: `Odommo '19's project "Zero Plastic Movement: City to River" was named Global Runner-Up in the Stem Prize category of the Iris Prize 2026, run by ${L.iris} in partnership with the Global Fund for Children, from 1,301 applications in 108 countries.`,
    sections: [
      { h: "The project", p: [`The Zero Plastic Movement works in Gafargaon and Mymensingh to cut single-use plastic before it reaches the rivers. It ran under ${L.taf}'s PERI programme and uses methods people already enjoy.`] },
      { h: "What we did", ul: [
        "Folk songs and street drama about plastic in markets and bazaars",
        "Model plastic-free tea stalls and shops",
        "Clean-up drives and leaflets with the message \"Polluters must pay\"",
        "Graffiti and art for a plastic-free town",
        "The Planet vs Plastic exhibition in Mymensingh, April 2026",
        "A citizen survey and case study, \"Threat of plastic pollution and the way forward\"" ] },
      { h: "My role", p: ["As chair of Odommo's executive committee, I led the organisation during this term."] }
    ],
    facts: [["Award", "Iris Prize 2026, Stem Prize Global Runner-Up"], ["Field", "1,301 applications, 108 countries"], ["Project", "Zero Plastic Movement: City to River"]],
    photos: [
      { h: "Street drama and folk songs", list: ["img/iris/street-drama.jpg", "img/iris/folk-song.jpg", "img/iris/crowd.jpg", "img/iris/gold-market.jpg"] },
      { h: "Plastic-free shops and clean-ups", list: ["img/iris/tea-stall.jpg", "img/iris/grocery.jpg", "img/iris/dustbin.jpg", "img/iris/bhangari-mama.jpg", "img/iris/graffiti.jpg"] },
      { h: "Exhibition, training and advocacy", list: ["img/iris/exhibition.jpg", "img/iris/innovation-winners.jpg", "img/iris/training-dec2025.jpg", "img/iris/human-chain.jpg", "img/iris/manifesto.jpg"] }
    ],
    links: [["Official list of winners and runners-up, The Iris Project", "https://theirisproject.org/meet-the-winners/"], ["Odommo '19 announcement", "https://www.facebook.com/odommo.19/posts/1599396082224266"]],
    orgs: ["iris", "taf", "odommo"],
    next: ["odommo", "The full Odommo '19 story"]
  },

  lecturer: {
    flat: true,
    kicker: "Teaching, DIU", title: "Lecturer, Department of Information Technology & Management",
    dates: "Sep 2026 – Present", place: "Daffodil International University, Dhaka", cover: "img/diu-presenting.jpg",
    stats: [["4", "courses in Fall 2026"], ["3", "ITM podcasts"], ["120 h", "TEFL, with Distinction"], ["30", "students in my free course"]],
    lead: `In September 2026 I joined the ${L.itm} at ${L.diu} as a Lecturer, the same department where I had just completed my BSc with a CGPA of 3.91.`,
    sections: [
      { h: "Courses I teach (Fall 2026)", ul: ["Software Requirement Analysis and Design", "Principles of Marketing", "Entrepreneurship in IT", "Database Management System"] },
      { h: "In the department", ul: [
        "Led and directed the production of 3 ITM podcasts, including the recording with the DIU Media Lab on 3 October 2026",
        "Wrote the plan and script for the department's promotional video (October 2026)",
        "Supported the Fall 2026 orientation and the semester kick-off for new students",
        "Handle student attendance and special-consideration requests for my sections" ] },
      { h: "Mentoring and teaching before the title", ul: [
        "ITM Academic Mentorship Program (Spring 2026): my own initiative, co-designed and run as a student mentor",
        "Student Grooming Program, Batch 01: a free 4-week online course I created; 30 students chosen from 800+ interested, 7 live classes from 20 April to 22 May 2026, on career direction, communication, networking and leadership, and finding opportunities",
        "Private tutor to Afif (September 2023 to February 2026): Cambridge IGCSE Mathematics, Additional Mathematics, Physics, Chemistry, Biology, Business Studies and ICT",
        "Private tutor to Alvi (July to October 2024): Mathematics, Physics, Chemistry and Biology" ] },
      { h: "Teaching qualification", ul: [`TEFL, 120 hours, with Distinction: TEFL Professional Institute (${A("Teacher Record", "https://www.teacherrecord.com")}), August 2026`] }
    ],
    facts: [["Department", "Information Technology & Management"], ["Faculty", "Science and Information Technology"], ["Courses", "4 in Fall 2026"], ["Media", "3 ITM podcasts, department promo video"]],
    photos: [
      { h: "Teaching and talks", list: ["img/diu-presenting.jpg", "img/g-speak-diu-seminar.jpg", "img/diu-podcast.jpg", "img/g2/diu-itm-podcast-panel.jpg"] },
      { h: "Certificate", list: ["img/cert-tefl.jpg"] }
    ],
    links: [["Department of ITM, DIU", "https://daffodilvarsity.edu.bd/department/itm"], ["Teacher Record (TEFL)", "https://www.teacherrecord.com"]],
    orgs: ["diu"]
  },

  beige: {
    kicker: "Beige Corporation, USA (remote)", title: "My journey at Beige Corporation",
    dates: "Oct 2024 – Sep 2026", place: "Los Angeles, USA (remote, US hours)", cover: "img/g2/beige-diu-job-utsob.jpg",
    stats: [["4", "positions"], ["5", "functions coordinated"], ["9", "SOPs written"], ["~10 h", "a month saved by automation"]],
    lead: `${L.beige} is a photo and video production booking company in West Hollywood, California, with lines in 13 US cities. I worked for it remotely from Dhaka on US hours, starting in sales and moving into operations and accounts.`,
    sections: [
      { h: "Operations & Accounts Associate, May – Sep 2026", ul: [
        "Owned accounts receivable, invoicing and crew-partner payments; point person for accounts payable",
        "Reconciled 2 years of revenue (2025 to 2026) against bank, Zelle and Cash App records",
        "Calculated monthly sales commissions and reported outstanding receivables to the CEO",
        "Led software cost reviews" ] },
      { h: "Operations Manager, Dec 2025 – Feb 2026", ul: [
        "Coordinated 5 functions: sales, production, marketing, accounting and HR",
        "Worked directly with the CEO and COO",
        "Hired and onboarded new sales representatives" ] },
      { h: "Assistant Sales Manager, Mar – Nov 2025", ul: [
        "Wrote 9 SOPs, including sales onboarding, objection handling, lead ownership and the sales-to-client-success handoff",
        "Built a CRM and Slack-to-Thumbtack lead-routing automation that saved about 10 hours a month",
        "Monitored representative performance, reviewed call scripts and prepared pipeline reports",
        "Escalation point for active client projects",
        "This work formed my DIU industrial placement (Sales & Operations), graded A+" ] },
      { h: "Sales Representative, Oct 2024 – Feb 2025", ul: [
        "Handled inbound leads for photo and video shoots across 13 US city phone lines",
        "Averaged about USD 15,000 a month in closed deals",
        "Promoted to Assistant Sales Manager after 4 months" ] },
      { h: "Tools", p: ["HubSpot CRM, GoHighLevel, Thumbtack Pro, OpenPhone (Quo), HoneyBook, Invoice Simple, Slack, Google Workspace and Excel."] }
    ],
    facts: [["Company", "Beige Corporation (beige.app)"], ["Location", "West Hollywood, California (remote)"], ["Dates", "Oct 2024 – Sep 2026"], ["Path", "Sales → Assistant Sales Manager → Operations"]],
    photos: [{ h: "Beige at the DIU job fair", list: ["img/g2/beige-diu-job-utsob.jpg"] }],
    links: [["Beige", "https://beige.app/"]],
    orgs: ["beige", "diu"]
  },

  tenms: {
    kicker: "10 Minute School, Dhaka", title: "My journey at 10 Minute School",
    dates: "Jul 2020 – Dec 2023", place: "Dhaka, hybrid", cover: "img/g2/10ms-affiliates-meetup.jpg",
    stats: [["5,500+", "affiliates supported"], ["21", "hired for my team"], ["559", "certificates automated"], ["3.5", "years"]],
    lead: `${L.tenms} is Bangladesh's largest online education platform. I started as one of its affiliates while in college and grew into its sales and affiliate team.`,
    sections: [
      { h: "Project Executive, Sales (Affiliation), Sep – Dec 2023", ul: [
        "Oversaw an affiliate base of 5,500+ across Messenger, the affiliate page inbox, grievance forms and dashboard live chat",
        "Wrote the 2024 Affiliate Acquisition go-to-market plan, targeting 2,500 new affiliates",
        "Created 3 pitch decks and wrote 18 outreach email templates",
        "Ran the monthly Top 20 affiliate rankings and the October 2023 Top 20 meetup" ] },
      { h: "Affiliate Coordinator & Sales Advisor, Jun 2022 – Aug 2023", ul: [
        "Led the Affiliate Acquisition Project from November 2022: screened about 197 applicants and hired a team of 21",
        "Set daily KPIs, payroll and evaluation; built the grievance form and the central tracking sheet",
        "Automated 559 Sales Target Challenge certificates and produced 314 payment receipt PDFs",
        "Recorded 6 Loom tutorials and coached new Sales Advisors; ran the 10.10, 11.11 and First Sale Webinar campaigns",
        "Organised affiliate meetups and award events; sat on the interview panel for new team members" ] },
      { h: "Content Typist, Jun 2021 – Oct 2022", ul: ["Typed course content for the HSC 2022 Crash Course; certificate in October 2022"] },
      { h: "Retention Coordinator, Sep 2021 – May 2022", ul: ["Weekend retention team: about 50 calls a day to learners"] },
      { h: "Affiliate Partner, Jul 2020 – Dec 2023", ul: ["Silver Affiliate (January 2022)", "Top 120 affiliates, October to November 2021"] }
    ],
    facts: [["Organisation", "10 Minute School"], ["Dates", "Jul 2020 – Dec 2023"], ["Roles", "5, from affiliate to Project Executive"]],
    photos: [{ h: "With the 10 Minute School community", list: ["img/g2/10ms-affiliates-meetup.jpg", "img/g-speak-10ms.jpg"] }],
    links: [["10 Minute School", "https://10minuteschool.com/"]],
    orgs: ["tenms"]
  },

  odommo: {
    kicker: "Non-profit leadership, 2018 – present", title: "Odommo '19 Youth Foundation",
    dates: "Oct 2018 – Present", place: "Gafargaon, Mymensingh, Bangladesh", cover: "img/iris/human-chain.jpg",
    stats: odommo.stats.slice(0, 4).map(s => [s.n, s.l]),
    lead: odommo.intro,
    sections: [
      { h: "My role", ul: [
        "Co-founded Odommo '19 on 4 October 2018 with 2 classmates while in class 10",
        "Chair of the executive committee since June 2024, after earlier terms as Chairman in 2019 to 2020 and 2021 to 2023",
        "Kept the first accounts, opened the bank account and wrote the first press releases",
        "Built partnerships: National Youth Partner of ActionAid Bangladesh, and The Asia Foundation's PERI programme",
        "Facilitated youth-led Action for Climate Empowerment training for 30 young people in Gazipur (February 2025)",
        `Led the ${A("ASEF-funded Netrokona leadership workshop", "story.html?s=asef")} with the Odommo team (October 2026); ASEFEdu published ${A("my article about it", "https://medium.com/asefedu/bringing-the-future-into-the-present-my-asefyls-2026-journey-from-learning-to-local-action-f089008f9e19")}` ] },
      { h: "Impact", html: `<div class="enums">${odommo.stats.map(s => `<div><b>${s.n}</b><span>${s.l}</span></div>`).join("")}</div>` },
      { h: "Top projects", html: `<div class="prog-grid">${odommo.programmes.map(p => `<article><img src="${p.img}" alt="" loading="lazy"><div><h3>${p.t}</h3><p>${p.d}</p></div></article>`).join("")}</div>` },
      { h: "Year by year", html: `<div class="year-nav big">${odommoYears.map(o => `<a href="story.html?s=odommo-${o.y}"><b>${o.y}</b><span>${o.c}</span></a>`).join("")}</div>` },
      { h: "Our other pages", ul: [
        `<span lang="bn">অদম্য '১৯ পাঠাগার</span> (Odommo '19 Pathagar): the library, the mobile library van and book exchange festivals`,
        "Odommo '19 for Climate Movement: climate strikes and grassroots climate awareness" ] }
    ],
    facts: [["Founded", "4 October 2018, Gafargaon"], ["Registration", "Department of Youth Development, mym-147/Gafar-006"], ["My role", "Co-founder; Chairman of the Executive Committee"], ["Award", "Iris Prize 2026, Global Runner-Up"]],
    photos: [
      { h: "Zero Plastic Movement", list: ["img/iris/street-drama.jpg", "img/iris/folk-song.jpg", "img/iris/tea-stall.jpg", "img/iris/exhibition.jpg", "img/od-exhibition.jpg"] },
      { h: "Climate action", list: ["img/iris/human-chain.jpg", "img/od-y2026-climate-strike.jpg", "img/od-climate-strike-2025.jpg", "img/od-y2025-run4climate.jpg", "img/iris/jamalpur.jpg", "img/od-y2025-jamalpur-schools.jpg", "img/od-y2024-lcoy.jpg", "img/od-climate-art.jpg"] },
      { h: "Libraries and books", list: ["img/od-mobile-library.jpg", "img/od-library-van.jpg", "img/od-y2022-pathagar.jpg", "img/od-y2023-book-exchange.jpg", "img/od-y2025-rangpur-books.jpg", "img/od-bandarban-library.jpg"] },
      { h: "Community work", list: ["img/od-blanket-2018.jpg", "img/od-winter-clothes.jpg", "img/od-menstrual-health.jpg", "img/od-y2018-street-school.jpg", "img/od-y2024-tree-plantation.jpg", "img/od-y2024-youth-dialogue.jpg", "img/od-training.jpg"] }
    ],
    links: [["Odommo '19 on Facebook", "https://www.facebook.com/odommo.19"], ["The Iris Project", "https://theirisproject.org/"]],
    orgs: ["odommo", "actionaid", "taf", "iris", "asef"],
    next: ["iris", "Iris Prize 2026: Global Runner-Up"]
  },

  diu: {
    kicker: "Education, Bangladesh", title: "BSc in Information Technology & Management",
    dates: "Jul 2022 – Aug 2026", place: "Daffodil International University, Dhaka", cover: "img/g2/diu-research-presentation.jpg",
    stats: [["3.91", "CGPA of 4.00"], ["47", "courses"], ["136", "DIU credits"], ["36", "A+ grades"], ["300+", "tests, exams and presentations"], ["8+", "international accomplishments"]],
    lead: `I studied Information Technology & Management at ${L.diu} on an 85% merit tuition waiver, held every semester, while working, travelling on exchanges and running Odommo '19. The ${L.itm} later hired me as a Lecturer.`,
    sections: [
      { h: "Highlights", ul: [
        "Exchange semesters abroad: UMBC, USA (summer 2023) and Erasmus+ at Mälardalen University, Sweden (spring 2024)",
        "Virtual mobility with Universiti Tun Hussein Onn Malaysia (2023) and Ural State University of Economics, Russia (2023)",
        "Thesis (9 credits, A+): why rooftop solar net metering lags among building owners in Bangladesh, with policy recommendations",
        "Industrial placement (6 credits, A+) in sales and operations at Beige Corporation",
        "Champion, Case Study Competition 2025 and ITM Project Showcase Day 2025; Hult Prize DIU 2023 finalist; runner-up, Savoy ITM Business Case Competition 2022",
        "Co-founded the ITM Academic Mentorship Program (Spring 2026)" ] },
      { h: "Courses I completed", cols: true, ul: [
        "Art of Living", "Basic Functional English", "Computer Fundamentals (with lab)", "Principles of Accounting", "Principles of Management", "Business English",
        "Introduction to Statistics", "Principles of Marketing", "Social Media Marketing", "Structured Programming (with lab)", "Data Structure and Algorithm (with lab)",
        "Introduction to Web Design", "Legal Environment in Business", "Managerial Accounting", "Object Oriented Concepts", "Software Requirement Analysis and Design",
        "Bangladesh Studies", "Business and Web Analytics", "Database Management System (with lab)", "Engineering Economics", "Introduction to Finance",
        "Management Information System", "Website Application Development (with lab)", "HCI and User Experience", "Project Management", "Human Resource Management",
        "Software Documentation", "Software and Web Security", "Data Communication and Computer Networking (with lab)", "Distributed Systems and Cloud Computing",
        "Production and Operation Management", "Mobile Application Development (Android, with lab)", "Business Communication", "Research Methodology",
        "Entrepreneurship in IT", "Bangla Language and Literature", "Open Source Software System", "Industrial Placement", "Thesis" ] }
    ],
    facts: [["Degree", "BSc in Information Technology & Management"], ["Result", "CGPA 3.91 / 4.00"], ["Credits", "136 at DIU (166 with ECTS from Sweden)"], ["Scholarship", "85% merit tuition waiver"]],
    photos: [{ h: "At DIU", list: ["img/diu-presenting.jpg", "img/diu-thesis.jpg", "img/diu-hult.jpg", "img/diu-podcast.jpg", "img/g2/diu-research-presentation.jpg", "img/g2/diu-mis-presentation.jpg", "img/g2/diu-hult-prize.jpg", "img/g2/diu-hackathon-pitch.jpg", "img/g2/diu-content-fair-ceremony.jpg", "img/g2/diu-itm-podcast-panel.jpg", "img/g-award-savoy.jpg"] }],
    links: [["Daffodil International University", "https://daffodilvarsity.edu.bd/"], ["Department of ITM", "https://daffodilvarsity.edu.bd/department/itm"]],
    orgs: ["diu"]
  },

  usue: {
    kicker: "Virtual mobility, Russia", title: "Ural State University of Economics",
    dates: "Sep – Dec 2023", place: "Online, Yekaterinburg, Russia", cover: "",
    lead: `A full-scholarship virtual academic mobility semester at ${A("Ural State University of Economics (USUE)", "https://www.usue.ru/")}, arranged through DIU. I was accepted on 7 May 2023 and signed the learning agreement in June 2023.`,
    sections: [
      { h: "Courses", ul: [
        "Intercultural Communications, 4 ECTS, grade 5 (Excellent)",
        "International Project Management, from 30 October 2023" ] },
      { h: "What the courses covered", ul: [
        "Intercultural communication, with weekly online lectures, slides and activities from October 2023",
        "International project management" ] }
    ],
    facts: [["Duration", "1 semester, Fall 2023"], ["Mode", "Online"], ["Funding", "Full scholarship"], ["Result", "4 ECTS, grade 5 (Excellent)"]],
    links: [["Ural State University of Economics", "https://www.usue.ru/"]],
    orgs: ["usue", "diu"]
  },

  uthm: {
    kicker: "Virtual credit mobility, Malaysia", title: "Universiti Tun Hussein Onn Malaysia",
    dates: "Mar – Jul 2023", place: "Online, Johor, Malaysia", cover: "img/cert-uthm.jpg",
    lead: `A full-scholarship credit mobility semester with the Faculty of Technology Management and Business at ${A("Universiti Tun Hussein Onn Malaysia (UTHM)", "https://www.uthm.edu.my/")}, after a DIU selection interview in January 2023.`,
    sections: [
      { h: "Course", ul: ["BPK20802 Entrepreneurship, 2 credits, Semester 2, Session 2022/2023, grade 3.94 / 4.00", "Live classes on Google Meet and Microsoft Teams, such as Week 4: Business Idea Analysis (SWOT)"] },
      { h: "Team project", ul: [
        "\"Docu_Helper: Empowering Individuals with Exceptional Document Services\", a business plan by a 5-member DIU team",
        "Report submitted in July 2023; I signed the letter of transmittal for the team" ] },
    ],
    facts: [["Duration", "Mar – Jul 2023"], ["Mode", "Online"], ["Funding", "Full scholarship"], ["Certificate", "Certificate of Participation, signed by the Dean"]],
    photos: [{ h: "Certificate", list: ["img/cert-uthm.jpg"] }],
    links: [["Universiti Tun Hussein Onn Malaysia", "https://www.uthm.edu.my/"]],
    orgs: ["uthm", "diu"]
  },

  college: {
    kicker: "Higher Secondary, 2019 – 2021", title: "Shahid Syed Nazrul Islam College, Mymensingh",
    dates: "2019 – 2021", place: "Mymensingh, Bangladesh", cover: "img/r5/story/college/farewell.jpg",
    stats: [["5.00", "GPA (HSC, Science)"], ["11th", "Bangladesh Olympiad in Informatics"], ["1st", "national, Rover Talent Hunt (Qirat)"]],
    lead: "I studied Higher Secondary Science here, through the COVID years, while debating, competing in olympiads and building Odommo '19.",
    sections: [
      { h: "Achievements", ul: [
        "Champion team, District Administration online debate for Mymensingh Mukto Dibosh, Victory Day and Digital Bangladesh Day 2020; prize given at the Mymensingh District Shilpakala Academy",
        "Bangladesh team selection, Asia-Pacific Informatics Olympiad 2020; 11th place in the national round of the Bangladesh Olympiad in Informatics",
        "National 1st place in Qirat, Bangladesh Scouts Rover Talent Hunt 2020, and 1st in essay in Mymensingh district",
        "Volunteer of the Year 2019, Amar Ma Foundation, out of 3,000 volunteers" ] },
      { h: "Clubs and activities", ul: [
        "Debating Club and English Club member; college team at the Police Super intra-district debate (2019)",
        "Spoke for new students at the freshers' reception",
        "Organiser of Rag Day 2021 for the science group",
        "Hosted a Science Club online session (August 2020)" ] }
    ],
    facts: [["Programme", "HSC, Science"], ["Result", "GPA 5.00 / 5.00"], ["Years", "2019 – 2021"]],
    photos: [{ h: "College days", list: ["img/g2/college-farewell-podium.jpg"] }],
    links: [],
    orgs: ["ssnic"]
  },

  school: {
    kicker: "Secondary, 2014 – 2019", title: "Gafargaon Islamia Govt. High School",
    dates: "2014 – 2019", place: "Gafargaon, Mymensingh, Bangladesh", cover: "img/od-blanket-2018.jpg",
    stats: [["5.00", "GPA (SSC, Science)"], ["10th", "JSC scholarship, Gafargaon Upazila"], ["1906", "year the school was founded"]],
    lead: "My secondary school, founded in 1906. Odommo '19 was born on its field in October 2018, when I was in class 10.",
    sections: [
      { h: "Achievements", ul: [
        "JSC Government Scholarship (Talent Pool) 2016, 10th position in Gafargaon Upazila",
        "Dr. Jagdish Chandra and Basanti Devnath Memorial Scholarship (2015)",
        "National Children's Award Competition, Bangladesh Shishu Academy (2018 and 2019): Divisional Winner and national-level participant in Qirat",
        "Led the school team at the 39th National Science and Technology Week (2018); we built a school app and placed 1st at upazila level",
        "Meritorious reception for SSC 2019 results, with a medal and a stage speech",
        "DobriMir Welfare Fellowship 2019 (Moscow), for intelligence, creativity and social activities" ] },
      { h: "Leadership and activities", ul: [
        "Co-founded Odommo '19 with classmates in class 10 (4 October 2018)",
        "Organised an Hour of Code session for students of class 1 to 10, with the headmaster's permission (December 2018)",
        "Class captain many times; polling officer for the Students' Cabinet election (2016)",
        "Started learning C and HTML/CSS, and built my first website (2018)",
        "Quran recitation and a speech at the SSC farewell (January 2019)" ] }
    ],
    facts: [["Programme", "SSC, Science"], ["Result", "GPA 5.00 / 5.00"], ["Years", "2014 – 2019"]],
    photos: [{ h: "School years and Odommo's first days", list: ["img/od-blanket-2018.jpg", "img/od-y2018-street-school.jpg"] }],
    links: [],
    orgs: ["school", "odommo"]
  },

  "efyl-warsaw": {
    kicker: "Poland, 2024", title: "European Forum of Young Leaders, Warsaw",
    dates: "17 – 19 Apr 2024", place: "Warsaw, Poland", cover: "img/warsaw-team.jpg",
    stats: [["558", "applications"], ["3", "days"], ["100%", "funded"]],
    lead: `The European Forum of Young Leaders is organised by ${A("FRSE", "https://www.frse.org.pl/en")}, the Polish National Agency for Erasmus+. I was selected from 558 applications.`,
    sections: [
      { h: "What we did", ul: [
        "Workshops such as \"12 Ideas to Voice Your Vision\"",
        "My team presented \"Different cultures, same roots\" in the Dialogue Zone",
        "Networking with young leaders from across Europe" ] },
      { h: "Funding", p: ["My travel from Sweden was funded by MUCF, the Swedish Agency for Youth and Civil Society, and the host covered accommodation."] }
    ],
    facts: [["Organiser", "FRSE, Polish National Agency for Erasmus+"], ["Selection", "558 applications"], ["Funding", "Fully funded"]],
    photos: [{ h: "In Warsaw", list: ["img/warsaw-team.jpg", "img/g-work-warsaw-flipchart.jpg", "img/g2/efyl-warsaw-eu-flag.jpg", "img/warsaw-banner.jpg"] }, { h: "Certificate", list: ["img/cert-efyl.jpg"] }],
    links: [["FRSE", "https://www.frse.org.pl/en"], ["Erasmus+ programme", "https://erasmus-plus.ec.europa.eu/"]],
    orgs: ["frse", "erasmus"],
    next: ["asecu-kielce", "Also in Poland: ASECU Youth Winter School"]
  },

  "asecu-kielce": {
    kicker: "Poland, 2024", title: "2nd ASECU Youth Winter School",
    dates: "21 – 26 Mar 2024", place: "Kielce, Poland", cover: "img/asecu-collage.jpg",
    lead: `I was one of 3 DIU students at the ${A("2nd ASECU Youth Winter School", "https://asecu.gr/2nd-asecu-youth-winter-school/")}, hosted by ${A("Jan Kochanowski University", "https://ujk.edu.pl/")} with the ${A("Nicolaus Copernicus Academy", "https://akademiakopernikanska.gov.pl/international-winter-school-on-the-future-of-the-three-seas-region-english-translation")}.`,
    sections: [
      { h: "Theme", p: ["\"The Future of Cross-National Cooperation in the Three Seas Region\": the Baltic, the Black Sea and the Mediterranean."] },
      { h: "Topics we discussed", ul: ["Macro-regional economics and cooperation between countries", "Regional security policies"] },
      { h: "Outcome", ul: ["Worked in an international group on a project", "Presented it on stage at the end of the school"] }
    ],
    facts: [["Organisers", "ASECU, Jan Kochanowski University, Nicolaus Copernicus Academy"], ["Length", "6 days"], ["From DIU", "3 students"]],
    photos: [{ h: "In Kielce", list: ["img/asecu-speaking-kielce.jpg", "img/asecu-collage.jpg", "img/g2/poland-winter-school-torches.jpg"] }],
    links: [["ASECU: 2nd Youth Winter School", "https://asecu.gr/2nd-asecu-youth-winter-school/"], ["Nicolaus Copernicus Academy: International Winter School on the Future of the Three Seas Region", "https://akademiakopernikanska.gov.pl/international-winter-school-on-the-future-of-the-three-seas-region-english-translation"]],
    orgs: ["asecu", "ujk", "kopernik", "diu"],
    next: ["efyl-warsaw", "Also in Poland: European Forum of Young Leaders"]
  },

  hungary: {
    kicker: "Hungary, 2024", title: "Sustainable Mindset, Erasmus+ Youthpass training programme",
    dates: "24 May – 1 Jun 2024", place: "Hollókő, Hungary", cover: "img/r5/covers/hungary.jpg",
    lead: `An ${A("Erasmus+ training programme on sustainability", "https://salto-youth.net/tools/european-training-calendar/training/sustainable-mindset.12182")} for youth workers, held in the UNESCO World Heritage village of Hollókő and recognised with a Youthpass.`,
    sections: [
      { h: "What we learned", ul: [
        "Circular living and sustainable habits in daily life",
        "Non-formal learning and facilitation methods for youth work",
        "Hands-on workshops such as screen printing",
        "Group reflection and outdoor activities" ] },
      { h: "Outcome", ul: ["Each participant wrote a personal sustainability promise", "Youthpass certificate, June 2024"] }
    ],
    facts: [["Programme", "Erasmus+ youth training programme"], ["Place", "Hollókő, Hungary"], ["Recognition", "Youthpass, Jun 2024"]],
    photos: [{ h: "Sessions", list: ["img/g2/hungary-group-work.jpg", "img/g2/hungary-session.jpg", "img/g2/hungary-flipchart-session.jpg", "img/g-work-hungary-print.jpg", "img/g-work-hungary-promise.jpg"] }, { h: "Outdoors and the team", list: ["img/g2/hungary-outdoor-activity.jpg", "img/g2/hungary-team-selfie.jpg", "img/hungary-collage.jpg"] }, { h: "Certificate", list: ["img/cert-youthpass.jpg"] }],
    links: [["SALTO-YOUTH: Sustainable Mindset training course", "https://salto-youth.net/tools/european-training-calendar/training/sustainable-mindset.12182"]],
    orgs: ["erasmus", "salto", "youthpass"]
  }
};
