// Verified links and real structure from https://rise.mmu.ac.uk/
export const RISE_BASE_URL = "https://rise.mmu.ac.uk";

export const RISE_LINKS = {
  home: "https://rise.mmu.ac.uk/",
  login: "https://rise.mmu.ac.uk/login/index.php",
  allCategories: "https://rise.mmu.ac.uk/course/index.php?categoryid=all",
  eventsAll: "https://rise.mmu.ac.uk/course/index.php?categoryid=10",
  trainingAndSupport: "https://rise.mmu.ac.uk/course/index.php?categoryid=20",
  developmentResources: "https://rise.mmu.ac.uk/course/index.php?categoryid=21",
  careers: "https://rise.mmu.ac.uk/course/index.php?categoryid=39",
  aboutRise: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/page.php?id=10",
  selfClaimPoints: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/page.php?id=11",
  yourPortfolio: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/page.php?id=12",
  connect: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/page.php?id=8",
  coCurricularCredit: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/page.php?id=40",
  futureMePlan: "https://rise.mmu.ac.uk/course/view.php?id=132",
  selfGuidedActivity: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/page.php?id=16",
  eventsAndActivitiesPage: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/pagedraft.php?id=67",
  coursesAndCertifications: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/page.php?id=19",
  volunteering: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Our%20Volunteering%20Partners",
  internships: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/pagedraft.php?id=40",
  themesAndBadgesLearnMore: "https://rise.mmu.ac.uk/local/edwiserpagebuilder/page.php?id=22",
  linkedIn: "https://www.linkedin.com/company/mcr-met-rise/",
  mmuLogo:
    "https://rise.mmu.ac.uk/pluginfile.php/1/theme_remui/logo/1792191749/Manchester%20Metropolitan%20University%20Logo.svg",
  heroImage:
    "https://media.base44.com/images/public/6ae22486b00f3b3ef9ce304c/0f81eff2c_generated_image.png",
};

export const SIX_THEMES = [
  {
    id: "community",
    categoryId: 14,
    eventCategoryId: 22,
    calendarCourseId: 159,
    title: "Community",
    code: "THM-01",
    colorHex: "#0284C7", // Deep Ocean Blue (WCAG AA compliant)
    badgeBg: "bg-[#E0F2FE]",
    badgeText: "text-[#0369A1]",
    borderAccent: "border-[#0284C7]",
    topStripe: "bg-[#0284C7]",
    hoverRing: "hover:border-[#0284C7]",
    description:
      "Engage with civic projects, volunteering partners, peer mentoring, and social impact initiatives across Manchester and beyond.",
    skills: ["Civic Engagement", "Collaboration", "Social Impact"],
    courseUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=14",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=22",
    calendarUrl: "https://rise.mmu.ac.uk/calendar/view.php?view=upcoming&course=159",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Community",
  },
  {
    id: "digital",
    categoryId: 15,
    eventCategoryId: 23,
    calendarCourseId: 166,
    title: "Digital",
    code: "THM-02",
    colorHex: "#7C3AED", // Electric Violet
    badgeBg: "bg-[#F3E8FF]",
    badgeText: "text-[#6D28D9]",
    borderAccent: "border-[#7C3AED]",
    topStripe: "bg-[#7C3AED]",
    hoverRing: "hover:border-[#7C3AED]",
    description:
      "Build technical fluency through coding bootcamps, industry certifications, AI literacy, data analytics, and creative digital tools.",
    skills: ["Digital Fluency", "Certifications", "Emerging Tech"],
    courseUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=15",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=23",
    calendarUrl: "https://rise.mmu.ac.uk/calendar/view.php?view=upcoming&course=166",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Digital",
    badgeImg:
      "https://rise.mmu.ac.uk/pluginfile.php/5541/mod_label/intro/BAP-7984_Rise%20Digital%20Badges-2%20%282%29.png",
  },
  {
    id: "enterprise",
    categoryId: 16,
    eventCategoryId: 24,
    calendarCourseId: 177,
    title: "Enterprise",
    code: "THM-03",
    colorHex: "#D97706", // Amber Gold
    badgeBg: "bg-[#FEF3C7]",
    badgeText: "text-[#B45309]",
    borderAccent: "border-[#D97706]",
    topStripe: "bg-[#D97706]",
    hoverRing: "hover:border-[#D97706]",
    description:
      "Develop commercial awareness, leadership, freelance readiness, startup thinking, and problem-solving through live briefs.",
    skills: ["Innovation", "Leadership", "Commercial Thinking"],
    courseUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=16",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=24",
    calendarUrl: "https://rise.mmu.ac.uk/calendar/view.php?view=upcoming&course=177",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Enterprise",
  },
  {
    id: "internationalisation",
    categoryId: 17,
    eventCategoryId: 25,
    calendarCourseId: 179,
    title: "Internationalisation",
    code: "THM-04",
    colorHex: "#E11D48", // Crimson Rose
    badgeBg: "bg-[#FFE4E6]",
    badgeText: "text-[#BE123C]",
    borderAccent: "border-[#E11D48]",
    topStripe: "bg-[#E11D48]",
    hoverRing: "hover:border-[#E11D48]",
    description:
      "Broaden your global perspective through language learning, intercultural workshops, global citizenship, and study exchanges.",
    skills: ["Intercultural Fluency", "Global Perspective", "Languages"],
    courseUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=17",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=25",
    calendarUrl: "https://rise.mmu.ac.uk/calendar/view.php?view=upcoming&course=179",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Internationalisation",
    badgeImg:
      "https://rise.mmu.ac.uk/pluginfile.php/5541/mod_label/intro/BAP-7984_Rise%20Digital%20Badges-22%20%282%29.png",
  },
  {
    id: "self-effectiveness",
    categoryId: 18,
    eventCategoryId: 26,
    calendarCourseId: 180,
    title: "Self Effectiveness",
    code: "THM-05",
    colorHex: "#0D9488", // Deep Teal
    badgeBg: "bg-[#CCFBF1]",
    badgeText: "text-[#0F766E]",
    borderAccent: "border-[#0D9488]",
    topStripe: "bg-[#0D9488]",
    hoverRing: "hover:border-[#0D9488]",
    description:
      "Strengthen personal resilience, critical reflection, career confidence, communication, and study-life balance.",
    skills: ["Personal Growth", "Communication", "Critical Reflection"],
    courseUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=18",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=26",
    calendarUrl: "https://rise.mmu.ac.uk/calendar/view.php?view=upcoming&course=180",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Self%20Effectiveness",
    badgeImg:
      "https://rise.mmu.ac.uk/pluginfile.php/5541/mod_label/intro/BAP-7984_Rise%20Digital%20Badges-10%20%282%29.png",
  },
  {
    id: "sustainability",
    categoryId: 19,
    eventCategoryId: 27,
    calendarCourseId: 181,
    title: "Sustainability",
    code: "THM-06",
    colorHex: "#166534", // Forest Green
    badgeBg: "bg-[#DCFCE7]",
    badgeText: "text-[#166534]",
    borderAccent: "border-[#166534]",
    topStripe: "bg-[#166534]",
    hoverRing: "hover:border-[#166534]",
    description:
      "Explore climate action, carbon literacy, sustainable design, biodiversity, and environmental leadership across campus.",
    skills: ["Climate Action", "Carbon Literacy", "Systems Thinking"],
    courseUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=19",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=27",
    calendarUrl: "https://rise.mmu.ac.uk/calendar/view.php?view=upcoming&course=181",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Sustainability",
    badgeImg:
      "https://rise.mmu.ac.uk/pluginfile.php/5541/mod_label/intro/BAP-7984_Rise%20Digital%20Badges-6%20%282%29.png",
  },
];

export const FACULTIES = [
  {
    id: "arts-humanities",
    name: "Arts and Humanities",
    shortCode: "FAH",
    description:
      "Curated workshops, creative briefs, cultural projects, and faculty-specific training and development resources.",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Arts%20and%20Humanities",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=28",
    trainingUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=32",
  },
  {
    id: "business-law",
    name: "Business and Law",
    shortCode: "FBL",
    description:
      "Commercial challenges, legal & business clinics, leadership talks, and tailored professional development pathways.",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Business%20and%20Law",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=29",
    trainingUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=33",
  },
  {
    id: "health-education",
    name: "Health and Education",
    shortCode: "FHE",
    description:
      "Community wellbeing initiatives, interdisciplinary placements, educator workshops, and specialist support.",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Health%20and%20Education",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=30",
    trainingUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=34",
  },
  {
    id: "science-engineering",
    name: "Science and Engineering",
    shortCode: "FSE",
    description:
      "Technical hackathons, lab & maker sessions, sustainability challenges, and STEM industry certifications.",
    tagUrl: "https://rise.mmu.ac.uk/tag/index.php?tc=1&tag=Science%20and%20Engineering",
    eventsUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=31",
    trainingUrl: "https://rise.mmu.ac.uk/course/index.php?categoryid=35",
  },
];

export const BADGE_TIERS = [
  {
    tier: "Bronze",
    points: 75,
    requirement: "Earn 75 Rise points within a single theme through any combination of self-study packs, talks, or events.",
    highlight: "Can be completed entirely at your own pace through self-guided learning.",
    accentColor: "#B45309",
    bgClass: "bg-amber-50 border-amber-300 text-amber-950",
    pillClass: "bg-amber-800 text-white",
  },
  {
    tier: "Silver",
    points: 150,
    requirement: "Earn 150 Rise points within a theme, including at least 50 points from interactive activities (workshops, guest talks, group sessions).",
    highlight: "Demonstrates active collaboration and engagement with peers and experts.",
    accentColor: "#475569",
    bgClass: "bg-slate-100 border-slate-300 text-slate-900",
    pillClass: "bg-slate-700 text-white",
  },
  {
    tier: "Gold",
    points: 300,
    requirement: "Earn 300 Rise points within a theme, including at least 100 points from applied knowledge (projects, placements, internships, volunteering).",
    highlight: "Also unlocks eligibility for official Rise Co-Curricular Credit on your university transcript.",
    accentColor: "#CA8A04",
    bgClass: "bg-yellow-50 border-yellow-400 text-slate-950",
    pillClass: "bg-[#FEF08A] text-[#854D0E]",
  },
];

export const WAYS_TO_ENGAGE = [
  {
    title: "Self-Guided Activity",
    subtitle: "Work at your own pace, anytime",
    description: "Pick up new skills with online self-study packs with no cut-off date between academic years.",
    url: RISE_LINKS.selfGuidedActivity,
    tag: "Flexible",
  },
  {
    title: "Events & Activities",
    subtitle: "Workshops, guest talks & intensives",
    description: "Join live on-campus and online sessions to connect with peers and industry speakers.",
    url: RISE_LINKS.eventsAll,
    tag: "Interactive",
  },
  {
    title: "Courses & Certifications",
    subtitle: "Industry-recognised credentials",
    description: "Earn formal certifications that complement your degree and stand out on LinkedIn.",
    url: RISE_LINKS.coursesAndCertifications,
    tag: "Recognised",
  },
  {
    title: "Volunteering",
    subtitle: "Our Volunteering Partners",
    description: "Make a tangible difference in the wider community while building confidence and applied experience.",
    url: RISE_LINKS.volunteering,
    tag: "Applied",
  },
  {
    title: "Internships & Projects",
    subtitle: "Real-world placements",
    description: "Apply your learning in live projects and placements that count towards Gold badges and transcript credit.",
    url: RISE_LINKS.internships,
    tag: "Career-Ready",
  },
];

export const PLATFORM_TOOLS = [
  {
    id: "self-claim",
    title: "Self-Claim Points",
    description:
      "Claim Rise points for independent activities outside university — including volunteering, clubs, societies, or part-time work.",
    cta: "Claim Points Now",
    url: RISE_LINKS.selfClaimPoints,
    badge: "Returning Students",
  },
  {
    id: "portfolio",
    title: "Your Rise Portfolio",
    description:
      "View your personalised record of points, completed activities, and digital badges ready to share on LinkedIn or print for your CV.",
    cta: "Open Your Portfolio",
    url: RISE_LINKS.yourPortfolio,
    badge: "Track Progress",
  },
  {
    id: "credit",
    title: "Co-Curricular Transcript Credit",
    description:
      "Reach 300 Rise points and complete a reflective assessment to have Rise recognised as official practice credit on your transcript.",
    cta: "Learn About Credit",
    url: RISE_LINKS.coCurricularCredit,
    badge: "300 Points Milestone",
  },
  {
    id: "future-me",
    title: "Future Me Plan",
    description:
      "Access your structured personal and professional development plan directly inside the Rise learning environment.",
    cta: "Go to Future Me Plan",
    url: RISE_LINKS.futureMePlan,
    badge: "Personal Plan",
  },
];