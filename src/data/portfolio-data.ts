import type {
  Appointment,
  ApprovedFeedback,
  AwardItem,
  ExpertiseVertical,
  GalleryPhoto,
  ImpactStat,
  InsightArticle,
  OrganisationAssociation,
  PortfolioEntry,
  ProfileSettings,
  SpeakingEvent,
  TimelineMilestone,
} from "@/types/portfolio";

export const PROFILE_SETTINGS: ProfileSettings = {
  name: "Pavithra P",
  designations: [
    "Company Secretary",
    "LLB",
    "Independent Director",
    "Government Certified POSH Trainer",
    "Master Practitioner of NLP",
    "Founder, Accrescent Managed Services Private Limited",
  ],
  headline: "Empowering People. Strengthening Organisations. Transforming Workplaces.",
  tagline: "Empowering People. Strengthening Organisations. Transforming Workplaces.",
  shortBio:
    "Pavithra P is a Company Secretary, LLB graduate, Independent Director, Government Certified POSH Trainer, and Master Practitioner of Neuro-Linguistic Programming (NLP). As Founder Director of Accrescent Managed Services Private Limited, she brings together over a decade of legal, boardroom governance, workplace safety, and behavioural training experience across India's leading enterprises.",
  fullBio: [
    "Pavithra P is a legal and corporate governance specialist, workplace safety educator, and behavioural strategist with over a decade of multifaceted experience bridging statutory rigour and human potential.",
    "Holding a Bachelor of Commerce and Bachelor of Laws (LLB) from the University of Mysore, along with Associate membership of the Institute of Company Secretaries of India (ACS), Pavithra began her career across high-accountability corporate environments—including serving as Company Secretary and Legal Officer at Bank Note Paper Mill India Private Limited (a joint venture of the Reserve Bank of India and the Government of India), and playing a key governance and legal role at Vidwath Innovative Solutions during its transformation toward IPO readiness.",
    "Her boardroom experience spans listed and unlisted corporate governance, including serving as an Independent Director at Happy Square Outsourcing Services Limited and Synthetic Packers Limited, as well as past directorships at BPL Limited (a BSE and NSE listed company).",
    "She is the Founder Director of Accrescent Managed Services Private Limited, a corporate governance, compliance, virtual CFO, and capability-building firm. In parallel, she is a Government Certified POSH Trainer (MSME Technology Development Centre, Chennai – CFTI, May 2022) and serves as an External Member on Internal Complaints Committees (ICCs) for leading organisations including Infosys (Mysuru) and Kalyani Group entities.",
    "Certified as a Master Practitioner of Neuro-Linguistic Programming (NLP) by internationally renowned trainer Dr. Mangesh Dash, Pavithra also developed the 'Metapsychology Hacks' framework integrating behavioural science with organisational strategy—work that earned her the Saadhak 2023 Award from HAL Management Academy. She has also served as Visiting Faculty at HAL Management Academy and NMIMS – Narsee Monjee Institute of Management Studies.",
  ],
  philosophy:
    "Compliance cannot remain a checklist exercise, and leadership development cannot remain purely theoretical. Lasting organisational strength emerges when statutory clarity meets empathetic human communication.",
  vision:
    "To cultivate workplaces across India where ethical governance, psychological safety, and personal effectiveness operate as everyday organisational norms rather than reactive obligations.",
  mission:
    "To equip boards, Internal Committees, HR leaders, and teams with practical legal literacy, structured compliance systems, and NLP-informed behavioural tools that protect dignity and accelerate institutional growth.",
  phone: "+91 95355 74123",
  email: "pavithra@acms.pro",
  whatsappUrl: "https://wa.me/919535574123",
  companyName: "Accrescent Managed Services Private Limited",
  companyUrl: "https://acms.pro/",
  linkedinUrl: "https://www.linkedin.com/in/pavithra-p-6722721b6/",
  location: "Mysuru & Bengaluru, Karnataka, India",
  heroImage: "/images/portraits/pavithra-hero-blazer.jpg",
  secondaryPortrait: "/images/portraits/pavithra-accrescent-banner.jpg",
};

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: "stat-experience",
    value: 10,
    suffix: "+",
    label: "Years of Experience",
    sourceNote: "Legal, corporate governance & training practice (Rotary Mysore Midtown Feature, Oct 2025)",
    order: 1,
  },
  {
    id: "stat-posh-batches",
    value: 85,
    suffix: "+",
    label: "POSH Awareness Batches",
    sourceNote: "Employee & leadership sensitisation sessions conducted under the POSH Act, 2013",
    order: 2,
  },
  {
    id: "stat-icc-workshops",
    value: 10,
    suffix: "+",
    label: "ICC Skill-Building Workshops",
    sourceNote: "Specialised capability workshops for Internal Complaints Committee members",
    order: 3,
  },
  {
    id: "stat-saadhak",
    value: null,
    suffix: "",
    displayText: "Saadhak 2023",
    label: "HAL Management Academy Award",
    sourceNote: "Honoured for synergising Neuro-Linguistic Programming with Company Secretary practice",
    order: 4,
  },
];

export const ORGANISATION_ASSOCIATIONS: OrganisationAssociation[] = [
  { id: "org-infosys", name: "Infosys", shortMark: "INFOSYS", context: "External Member, POSH Committee (Mysuru)" },
  { id: "org-hal", name: "Hindustan Aeronautics Limited", shortMark: "HAL", context: "POSH ICC Training, LMS & NLP Faculty" },
  { id: "org-kalyani", name: "Kalyani Group", shortMark: "KALYANI GROUP", context: "External Member, POSH Committee (4 Group Entities)" },
  { id: "org-sonovision", name: "Sonovision Aetos – Ortec Group", shortMark: "SONOVISION AETOS", context: "ICC Skill-Building & 8 POSH Batches" },
  { id: "org-charles-river", name: "Charles River Laboratories", shortMark: "CHARLES RIVER", context: "POSH Awareness & Allyship Sessions" },
  { id: "org-excelsoft", name: "Excelsoft Technologies", shortMark: "EXCELSOFT", context: "In-Person POSH Training Sessions" },
  { id: "org-balfour", name: "Balfour Beatty", shortMark: "BALFOUR BEATTY", context: "India Unit POSH Compliance Series" },
  { id: "org-jubilant", name: "Jubilant Pharmova", shortMark: "JUBILANT PHARMOVA", context: "Stress Management & NLP Programme" },
  { id: "org-lnt", name: "Larsen & Toubro", shortMark: "L&T", context: "Goal Setting & Communication Skills" },
  { id: "org-fortis", name: "Fortis Hospital", shortMark: "FORTIS HOSPITAL", context: "Metapsychology Hacks Learning Initiative" },
  { id: "org-jss", name: "JSS Law College", shortMark: "JSS LAW COLLEGE", context: "Goal Setting Workshop for Law Students" },
  { id: "org-icsi", name: "ICSI", shortMark: "ICSI", context: "Member, Mysore Chapter & 49th National Convention" },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "tm-edu",
    periodLabel: "Academic Foundation",
    title: "B.Com, LLB & Associate Company Secretary (ACS)",
    organisation: "University of Mysore & ICSI",
    description:
      "Completed Bachelor of Commerce and Bachelor of Laws (LLB) at the University of Mysore and qualified as an Associate Member of the Institute of Company Secretaries of India (ICSI), establishing a dual legal-and-governance foundation.",
    category: "Education",
  },
  {
    id: "tm-corporate",
    periodLabel: "Corporate Governance & Leadership",
    title: "Company Secretary, Legal Officer & Board Directorships",
    organisation: "Bank Note Paper Mill India Pvt. Ltd., Vidwath Innovative Solutions, BPL Ltd., Happy Square & Synthetic Packers",
    description:
      "Served as Company Secretary and Legal Officer at Bank Note Paper Mill India Pvt. Ltd. (RBI & Govt. of India JV) and Vidwath Innovative Solutions (supporting transformation and IPO journey). Held board roles including past directorship at BPL Limited and Independent Directorships at Happy Square Outsourcing Services Limited and Synthetic Packers Limited.",
    category: "Corporate Leadership",
  },
  {
    id: "tm-founder",
    periodLabel: "Entrepreneurship",
    title: "Founder Director, Accrescent Managed Services Private Limited",
    organisation: "Accrescent Managed Services (acms.pro)",
    description:
      "Founded Accrescent Managed Services Private Limited to deliver integrated corporate governance, secretarial audits, HR & POSH compliance, virtual CFO, startup advisory, and NLP-based corporate training.",
    category: "Entrepreneurship",
  },
  {
    id: "tm-icsi-conv",
    periodLabel: "January 2022",
    title: "49th National Convention of Company Secretaries",
    organisation: "The Institute of Company Secretaries of India (ICSI), Bengaluru",
    description:
      "Invited to introduce panel speakers at the 49th National Convention of Company Secretaries held at The Bangalore Palace (6–8 January 2022) on the theme 'Good Governance: The Universal Dharma'.",
    category: "Speaking",
  },
  {
    id: "tm-msme",
    periodLabel: "May 2022",
    title: "Government Certified POSH Trainer",
    organisation: "MSME – Technology Development Centre, Chennai (CFTI)",
    description:
      "Completed the Certificate Course on POSH Law [The Sexual Harassment of Women at Workplace (Prevention, Prohibition & Redressal) Act, 2013] conducted from 4 May 2022 to 12 May 2022.",
    category: "Certification & Awards",
  },
  {
    id: "tm-saadhak",
    periodLabel: "2023",
    title: "Saadhak 2023 Award & NLP Integration",
    organisation: "HAL Management Academy, Bengaluru",
    description:
      "Honoured with the Saadhak 2023 Award by HAL Management Academy for pioneering the synergy between Neuro-Linguistic Programming (NLP) and Company Secretary governance practice.",
    category: "Certification & Awards",
  },
  {
    id: "tm-gss",
    periodLabel: "March 2024",
    title: "Panel Moderator — Global Startup Summit & Charter Member",
    organisation: "Global Startup Summit & Global Startups Club, Bengaluru",
    description:
      "Moderated the flagship investment panel 'Investing in Startups: Balancing Risk and Reward' at Hotel Royal Orchid (30 March 2024) with 500+ delegates and 30+ investors, and inducted as a Charter Member of Global Startups Club.",
    category: "Speaking",
  },
  {
    id: "tm-rotary",
    periodLabel: "October 2025",
    title: "Featured in Rotary Mysore Midtown 'Power Couple Series'",
    organisation: "Rotary Mysore Midtown Newsletter (Issue 17, Vol. 45)",
    description:
      "Profiled alongside co-founder CS Madhwesh Prathap, recognising over a decade of corporate governance advisory, 85+ POSH training batches, 10+ ICC workshops, visiting faculty engagements at HAL & NMIMS, and the Metapsychology Hacks initiative.",
    category: "Certification & Awards",
  },
];

export const APPOINTMENTS: Appointment[] = [
  {
    id: "app-infosys",
    organisation: "Infosys Limited",
    role: "External Member, POSH Committee",
    category: "External POSH Committee",
    status: "reported-active",
    location: "Mysuru Campus, Karnataka",
    periodNote: "Reported appointment in portfolio",
    summary:
      "Appointed as External Member on the Internal Committee (POSH Committee) at the Infosys Mysuru campus, contributing independent statutory oversight, procedural fairness, and workplace dignity governance.",
    image: "/images/portraits/pavithra-infosys-candid.jpg",
    isLowResImage: true,
    published: true,
  },
  {
    id: "app-kalyani",
    organisation: "Kalyani Group Companies",
    role: "External Member, POSH Committee",
    category: "External POSH Committee",
    status: "reported-active",
    location: "Mysuru & Karnataka Manufacturing Units",
    periodNote: "Reported appointment in portfolio",
    entities: [
      "Automotive Axles Limited",
      "Axletech India Private Limited",
      "Meritor",
      "Meritor Commercial Vehicle Systems",
    ],
    summary:
      "Serves as External Member of the POSH Committees across four Kalyani Group manufacturing and automotive engineering entities, advising on statutory compliance, impartial inquiry readiness, and safe workplace culture.",
    image: "/images/portraits/pavithra-hero-blazer.jpg",
    published: true,
  },
  {
    id: "app-independent-director",
    organisation: "Happy Square Outsourcing Services Limited & Synthetic Packers Limited",
    role: "Independent Director",
    category: "Board & Governance",
    status: "reported-active",
    periodNote: "Documented in Rotary Mysore Midtown Newsletter (Oct 2025)",
    entities: [
      "Happy Square Outsourcing Services Limited",
      "Synthetic Packers Limited",
    ],
    summary:
      "Brings independent board oversight, Companies Act compliance perspective, and corporate governance leadership across industrial packaging and enterprise outsourcing boards.",
    published: true,
  },
  {
    id: "app-bpl",
    organisation: "BPL Limited (BSE & NSE Listed)",
    role: "Past Directorship",
    category: "Board & Governance",
    status: "past",
    periodNote: "Previously held directorship (documented Oct 2025)",
    summary:
      "Previously served on the board of BPL Limited, a BSE and NSE listed enterprise, gaining listed-company governance and stakeholder oversight experience.",
    published: true,
  },
  {
    id: "app-bnpmi",
    organisation: "Bank Note Paper Mill India Private Limited",
    role: "Company Secretary & Legal Officer (Former)",
    category: "Board & Governance",
    status: "past",
    location: "Mysuru, Karnataka",
    periodNote: "Previously held key leadership role",
    summary:
      "Served as Company Secretary and Legal Officer at Bank Note Paper Mill India Private Limited, a joint venture of the Reserve Bank of India (RBI) and the Government of India.",
    published: true,
  },
  {
    id: "app-vidwath",
    organisation: "Vidwath Innovative Solutions Private Limited",
    role: "Company Secretary & Legal Officer Association",
    category: "Board & Governance",
    status: "status-unconfirmed",
    periodNote: "Documented association (transformation & IPO journey)",
    summary:
      "Associated with Vidwath Innovative Solutions Pvt. Ltd. as Company Secretary and Legal Officer, playing a significant role in its corporate transformation and IPO preparedness.",
    image: "/images/governance/vidwath-innovative-solutions-office.jpg",
    published: true,
  },
  {
    id: "app-thought-school",
    organisation: "The Thought School",
    role: "Trainer & Mentor",
    category: "Advisory & Mentoring",
    status: "reported-active",
    location: "Mysuru, Karnataka",
    periodNote: "Documented association",
    summary:
      "Associated with The Thought School (founded by TEDx speaker Aniruddha Padhmanabh) as a Trainer and Mentor delivering core competence development, soft skills, and NLP-backed executive training.",
    image: "/images/training/the-thought-school-mentor-profile.jpg",
    published: true,
  },
  {
    id: "app-gsc",
    organisation: "Global Startups Club",
    role: "Charter Member",
    category: "Advisory & Mentoring",
    status: "reported-active",
    location: "Bengaluru Chapter",
    periodNote: "Documented induction",
    summary:
      "Inducted as a Charter Member of Global Startups Club, aligning with Accrescent Managed Services' startup advisory vertical on incorporation, compliance, and founder mentoring.",
    image: "/images/speaking/global-startups-club-charter-member.jpg",
    published: true,
  },
];

export const EXPERTISE_VERTICALS: ExpertiseVertical[] = [
  {
    slug: "posh-workplace-safety",
    title: "POSH Training & Workplace Safety",
    eyebrow: "Vertical 01 • Statutory Compliance & Workplace Dignity",
    tagline:
      "Transforming the Sexual Harassment of Women at Workplace (Prevention, Prohibition & Redressal) Act, 2013 from paper compliance into lived organisational trust.",
    overview:
      "As a Government Certified POSH Trainer (MSME-CFTI, Chennai) and External Member on Internal Committees across major enterprises, Pavithra P designs legally sound, deeply engaging sensitisation and capability-building programmes for employees, people managers, and Internal Complaints Committees.",
    targetAudience: [
      "Board Members, CXOs & HR Leadership",
      "Internal Complaints Committee (ICC) Presiding Officers & Members",
      "Corporate, IT, Life Sciences & Engineering Teams",
      "Manufacturing Plant & Shop-Floor Workforces",
    ],
    services: [
      {
        name: "Employee POSH Awareness Training",
        description:
          "Interactive bilingual or English workshops covering workplace boundaries, bystander intervention, digital conduct, and redressal pathways (85+ batches delivered).",
        bookingStatus: "Active Offering",
      },
      {
        name: "Internal Committee (ICC) Skill-Building Workshops",
        description:
          "Full-day intensive training on committee constitution, statutory powers, principles of natural justice, interim reliefs, conciliation boundaries, and report drafting.",
        bookingStatus: "Active Offering",
      },
      {
        name: "Mock Inquiry Simulations",
        description:
          "Practical case-study and mock inquiry drills preparing ICC members to handle complex complaints calmly, impartially, and within statutory timelines.",
        bookingStatus: "Active Offering",
      },
      {
        name: "External IC Member Engagements",
        description:
          "Independent external representation on statutory Internal Committees in accordance with Section 4(2)(c) of the POSH Act, 2013.",
        bookingStatus: "Confirm Availability",
      },
      {
        name: "POSH Policy, SHe-Box & Annual Filing Support",
        description:
          "Advisory on policy alignment, SHe-Box portal registration awareness, mandatory display notices, and statutory annual reporting readiness.",
        bookingStatus: "Active Offering",
      },
      {
        name: "Digital POSH Training & LMS Content Development",
        description:
          "End-to-end video scripting and studio-recorded e-learning modules explaining POSH concepts, landmark judgments, and workplace scenarios.",
        bookingStatus: "Active Offering",
      },
    ],
    objectives: [
      "Ensure accurate legal understanding of the POSH Act, 2013 and landmark judicial precedents.",
      "Build psychological safety, bystander accountability, and empathetic leadership.",
      "Equip ICC members with structured, unbiased inquiry and documentation capabilities.",
      "Eliminate statutory non-compliance risks including penalties, licence revocation, and reputational harm.",
    ],
    methodology: [
      "Case-law grounded statutory instruction paired with relatable real-world scenarios.",
      "Interactive facilitation including role-play, group dialogue, and creative formats (such as educational games/drama for factory teams).",
      "Structured mock inquiries with step-by-step ICC procedural checklists.",
      "Scalable LMS video lectures for geographically distributed workforces.",
    ],
    relatedPortfolioSlugs: [
      "hal-posh-lms",
      "sonovision-icc-workshop",
      "infosys-mysuru-posh-committee",
      "balfour-beatty-posh-sessions",
      "charles-river-posh-training",
    ],
    heroImage: "/images/posh/hal-icc-leadership-training.jpg",
  },
  {
    slug: "corporate-training-nlp",
    title: "Corporate Training, NLP & Leadership Development",
    eyebrow: "Vertical 02 • Behavioural Effectiveness & Leadership Mindset",
    tagline:
      "Evidence-informed professional development programmes harnessing Neuro-Linguistic Programming (NLP) frameworks to sharpen communication, resilience, and goal execution.",
    overview:
      "Certified as a Master Practitioner of NLP by Dr. Mangesh Dash and honoured with the Saadhak 2023 Award by HAL Management Academy, Pavithra delivers structured corporate learning experiences for executives, engineering cohorts, healthcare volunteers, and aspiring professionals.",
    disclaimerNote:
      "Note: All NLP, stress-management, and Metapsychology Hacks programmes are designed strictly as professional development, communication, and workplace-effectiveness training—not as medical, clinical, or therapeutic interventions.",
    targetAudience: [
      "Senior Leaders, Managers & High-Potential Cohorts",
      "Early-Career Corporate Professionals & Management Trainees",
      "Healthcare & Institutional Volunteer Teams",
      "University & Law School Aspiring Professionals",
    ],
    services: [
      {
        name: "NLP for Leadership & Workplace Growth",
        description:
          "Practical application of NLP presuppositions, state management, and reframing techniques to strengthen team alignment and executive presence.",
        bookingStatus: "Active Offering",
      },
      {
        name: "Stress Management & Cognitive Resilience",
        description:
          "Full-day corporate programmes exploring negativity bias, evolutionary psychology perspectives on pressure, and practical cognitive tools to manage workplace stressors.",
        bookingStatus: "Active Offering",
      },
      {
        name: "Goal Setting & Action Architecture",
        description:
          "Interactive SMART goal-setting, strength mapping, and obstacle-overcoming labs tailored for emerging professionals and legal scholars.",
        bookingStatus: "Active Offering",
      },
      {
        name: "Communication Skills & Personal Effectiveness",
        description:
          "Applied communication mastery, active listening, and self-management workshops for young corporate aspirants.",
        bookingStatus: "Active Offering",
      },
      {
        name: "Metapsychology Hacks Initiative",
        description:
          "6-week Conscious Competency Learning programme built around 18 practical behavioural hacks tested through real-world workplace and personal application.",
        bookingStatus: "Active Offering",
      },
      {
        name: "Executive & Professional Mentoring",
        description:
          "Structured mentoring sessions delivered in association with The Thought School and founder networks.",
        bookingStatus: "Confirm Availability",
      },
    ],
    objectives: [
      "Shift stress from an unexamined burden into a manageable, consciously navigated signal.",
      "Develop self-awareness, emotional regulation, and constructive interpersonal communication.",
      "Translate abstract ambition into concrete, measurable action plans.",
      "Cultivate conscious competency across daily professional decisions.",
    ],
    methodology: [
      "Experiential adult-learning cycles combining cognitive framing with guided reflection.",
      "Interactive group debriefs, personal-effectiveness exercises, and real-time coaching cues.",
      "Multi-week habit tracking and challenge-journaling in longitudinal cohorts (such as the 6-week Metapsychology Hacks model).",
    ],
    relatedPortfolioSlugs: [
      "jubilant-stress-management",
      "hal-academy-nlp-sessions",
      "lnt-communication-effectiveness",
      "jss-law-college-goal-setting",
      "fortis-vonisha-metapsychology-hacks",
    ],
    heroImage: "/images/training/jubilant-pharmova-stress-management.jpg",
  },
  {
    slug: "corporate-governance-compliance",
    title: "Corporate Governance, Legal & Compliance Advisory",
    eyebrow: "Vertical 03 • Boardroom Strategy & Statutory Integrity",
    tagline:
      "End-to-end Company Secretary, Companies Act, secretarial audit, and growth-stage governance advisory from incorporation through IPO readiness.",
    overview:
      "Drawing on her credentials as an Associate Company Secretary (ACS), LLB, Independent Director, and Founder of Accrescent Managed Services Private Limited, Pavithra advises promoters, boards, and growing enterprises on building resilient governance architectures.",
    disclaimerNote:
      "Service availability note: Specific Company Secretary attestation, secretarial audit, and Independent Directorship engagements are subject to statutory capacity limits and formal scope confirmation prior to onboarding.",
    targetAudience: [
      "Promoters, Founders & Startup Leadership Teams",
      "Boards of Directors & Audit / Governance Committees",
      "SMEs Preparing for Institutional Funding or IPO",
      "In-House Legal, Secretarial & HR Compliance Teams",
    ],
    services: [
      {
        name: "Company Secretary & Companies Act Compliance",
        description:
          "Advisory across the full corporate lifecycle—from entity incorporation and statutory registers to board processes and regulatory filings.",
        bookingStatus: "Confirm Availability",
      },
      {
        name: "Secretarial Audits & Governance Reviews",
        description:
          "Comprehensive compliance diagnostics to identify statutory gaps, strengthen board documentation, and institutionalise governance discipline.",
        bookingStatus: "Confirm Availability",
      },
      {
        name: "IPO Readiness & Transformation Support",
        description:
          "Legal and secretarial structuring for high-growth companies transitioning toward public-market governance standards.",
        bookingStatus: "Confirm Availability",
      },
      {
        name: "HR & Labour Compliance Advisory",
        description:
          "Alignment of workplace policies, statutory committees, and employment compliance frameworks.",
        bookingStatus: "Active Offering",
      },
      {
        name: "SME Funding & Investor Readiness Advisory",
        description:
          "Strategic guidance on institutional vs. non-institutional equity funding trade-offs, governance expectations, and investor diligence.",
        bookingStatus: "Active Offering",
      },
      {
        name: "Independent Director Governance Roles",
        description:
          "Independent board oversight bringing balanced legal, compliance, and risk-management perspective.",
        bookingStatus: "Confirm Availability",
      },
    ],
    objectives: [
      "Embed clean, audit-ready corporate governance from early growth stages.",
      "Protect promoters and directors through proactive statutory adherence.",
      "Bridge legal obligations with pragmatic business and capital-raising strategy.",
    ],
    methodology: [
      "Structured compliance diagnostics benchmarked against the Companies Act, 2013 and SEBI/statutory standards.",
      "Clear executive advisory notes translating complex legal requirements into actionable board calendars.",
      "Integrated coordination across legal, secretarial, finance, and HR functions via Accrescent Managed Services.",
    ],
    relatedPortfolioSlugs: [
      "vidwath-innovative-solutions-governance",
      "global-startup-summit-2024",
    ],
    heroImage: "/images/governance/vidwath-innovative-solutions-office.jpg",
  },
];

export const PORTFOLIO_ENTRIES: PortfolioEntry[] = [
  {
    id: "pe-hal-lms",
    slug: "hal-posh-lms",
    organisation: "Hindustan Aeronautics Limited (HAL)",
    title: "POSH Learning Management System (LMS) Content Development",
    category: "Digital Learning Projects",
    secondaryCategories: ["POSH Training"],
    location: "Bengaluru, Karnataka",
    featuredImage: "/images/posh/hal-posh-lms-studio.jpg",
    galleryImages: [
      "/images/posh/hal-posh-lms-studio.jpg",
      "/images/posh/hal-icc-leadership-training.jpg",
    ],
    summary:
      "Collaborated with Hindustan Aeronautics Limited to develop comprehensive video-based Learning Management System modules on POSH awareness, landmark judgments, and workplace conduct.",
    overview:
      "To help Hindustan Aeronautics Limited scale consistent POSH education across a large aerospace and defence workforce, Pavithra P partnered with HAL to create structured Learning Management System (LMS) video modules. Drawing on years of facilitation mastery—progressing from multi-take early recordings to delivering over an hour of continuous, studio-ready instruction in a single take—she translated complex statutory provisions into clear, engaging employee learning.",
    objectives: [
      "Deliver uniform, legally accurate POSH awareness across geographically dispersed HAL divisions.",
      "Explain the rationale, definitions, and boundaries under the POSH Act, 2013 in accessible language.",
      "Walk employees through landmark judicial pronouncements shaping workplace conduct in India.",
    ],
    topicsCovered: [
      "Importance and core concepts of Prevention of Sexual Harassment at the workplace",
      "Dimensions and forms of workplace sexual harassment (quid pro quo & hostile work environment)",
      "Relevant Supreme Court and High Court judgments on POSH law",
      "Employee rights, responsibilities, and redressal mechanisms",
    ],
    methodology: [
      "Structured studio-recorded e-learning lectures designed for HAL's internal LMS platform.",
      "Clear modular breakdown pairing legal principles with workplace examples.",
    ],
    highlights: [
      "Successfully recorded over an hour of uninterrupted instructional video in a single take.",
      "Built for enterprise-wide digital deployment across HAL teams.",
    ],
    outcomes: [
      "Provided HAL with a repeatable digital POSH learning asset covering statutory concepts and judicial precedents.",
    ],
    referenceLinks: [
      {
        label: "Hindustan Aeronautics Limited (LinkedIn)",
        url: "https://www.linkedin.com/company/hindustanaeronauticslimited/",
      },
    ],
    relatedSlugs: ["hal-icc-leadership-training", "hal-academy-nlp-sessions", "sonovision-icc-workshop"],
    featured: true,
    published: true,
  },
  {
    id: "pe-infosys-ic",
    slug: "infosys-mysuru-posh-committee",
    organisation: "Infosys Limited, Mysuru",
    title: "External Member Appointment — POSH Committee, Infosys Mysuru",
    category: "Professional Appointments",
    location: "Mysuru Campus, Karnataka",
    featuredImage: "/images/portraits/pavithra-infosys-candid.jpg",
    isLowResImage: true,
    galleryImages: ["/images/portraits/pavithra-infosys-candid.jpg"],
    summary:
      "Appointed as External Member of the POSH Committee at the Infosys Mysuru campus, supporting independent governance and workplace dignity.",
    overview:
      "Pavithra P was appointed as an External Member of the POSH Committee at the Infosys Mysuru campus. Bringing together her legal training (LLB), Company Secretary governance background, and MSME Government-certified POSH specialisation, this appointment reinforces independent oversight and a culture of respect and equity at one of India's flagship corporate campuses.",
    objectives: [
      "Fulfil the statutory External Member mandate under Section 4(2)(c) of the POSH Act, 2013.",
      "Provide impartial, legally sound perspective during Internal Committee proceedings and reviews.",
      "Support ongoing workplace dignity and equitable governance standards.",
    ],
    topicsCovered: [
      "Independent External Member governance",
      "Principles of natural justice and statutory inquiry compliance",
      "Preventive workplace culture advocacy",
    ],
    methodology: [
      "Independent statutory committee participation alongside internal Infosys committee leadership.",
    ],
    highlights: [
      "External Member appointment at the Infosys Mysuru campus.",
      "Alignment of corporate governance standards with empathetic workplace safety practices.",
    ],
    outcomes: [
      "Strengthened independent representation on the Infosys Mysuru POSH Committee.",
    ],
    referenceLinks: [
      {
        label: "Pavithra P on LinkedIn",
        url: "https://www.linkedin.com/in/pavithra-p-6722721b6/",
      },
    ],
    relatedSlugs: ["kalyani-group-posh-committee", "sonovision-icc-workshop", "hal-icc-leadership-training"],
    featured: true,
    published: true,
  },
  {
    id: "pe-sonovision-icc",
    slug: "sonovision-icc-workshop",
    organisation: "Sonovision Aetos – Ortec Group",
    title: "ICC Skill-Building Workshop & 8-Batch Employee POSH Training",
    category: "Internal Committee Workshops",
    secondaryCategories: ["POSH Training", "Corporate Visits"],
    location: "Bengaluru / Hybrid",
    featuredImage: "/images/posh/sonovision-ortec-team-visit.jpg",
    galleryImages: [
      "/images/posh/sonovision-ortec-team-visit.jpg",
      "/images/posh/sonovision-icc-boardroom.jpg",
      "/images/posh/sonovision-posh-collage.jpg",
      "/images/posh/sonovision-client-feature.jpg",
    ],
    summary:
      "Delivered a full-day ICC skill-building workshop with mock inquiry, an online ICC workshop, and eight structured batches of POSH awareness training.",
    overview:
      "Partnering with multinational engineering and technical documentation leader Sonovision Aetos – Ortec Group, Pavithra P led a comprehensive POSH capability initiative spanning both Internal Complaints Committee (ICC) mastery and organisation-wide employee sensitisation. The engagement combined in-person boardroom workshops, a full-day ICC skill-building module culminating in a live mock inquiry, and eight employee training batches.",
    objectives: [
      "Verify statutory correctness of ICC composition, powers, and procedural do's and don'ts.",
      "Equip ICC members to handle inquiries impartially and within statutory timelines.",
      "Sensitise employees across eight batches on harassment prevention, respect, and reporting channels.",
    ],
    topicsCovered: [
      "Statutory ICC composition, jurisdiction, and powers under the POSH Act, 2013",
      "Do's and don'ts for Internal Committee members",
      "Step-by-step inquiry procedure, evidence evaluation, and documentation",
      "Live mock inquiry simulation and debrief",
      "Workplace harassment prevention and respectful culture across 8 employee batches",
    ],
    methodology: [
      "Full-day intensive ICC skill-building workshop followed by structured mock inquiry.",
      "One-day online ICC workshop and 8 interactive employee batches featuring group discussions, case studies, and Q&A.",
    ],
    highlights: [
      "Delivered 8 employee POSH batches plus dedicated ICC skill-building workshops.",
      "First time across 60+ POSH batches that a participant solved one of Pavithra's toughest scenario questions accurately on the spot.",
      "Featured directly on Sonovision Aetos – Ortec Group's official company LinkedIn page for driving active engagement and workplace respect.",
    ],
    outcomes: [
      "Empowered participants to recognise and address workplace harassment, ensure timely complaint resolution, and foster an inclusive environment.",
    ],
    referenceLinks: [
      {
        label: "Sonovision Aetos – Ortec Group (LinkedIn)",
        url: "https://www.linkedin.com/company/sonovisionaetos/",
      },
    ],
    relatedSlugs: ["hal-icc-leadership-training", "balfour-beatty-posh-sessions", "charles-river-posh-training"],
    featured: true,
    published: true,
  },
  {
    id: "pe-gss-2024",
    slug: "global-startup-summit-2024",
    organisation: "Global Startup Summit 2024",
    title: "Panel Moderator — Investing in Startups: Balancing Risk & Reward",
    category: "Speaking Engagements",
    dateNote: "30 March 2024",
    location: "Hotel Royal Orchid, Bengaluru",
    featuredImage: "/images/speaking/global-startup-summit-2024-poster.jpg",
    galleryImages: [
      "/images/speaking/global-startup-summit-2024-poster.jpg",
      "/images/portraits/pavithra-accrescent-banner.jpg",
    ],
    summary:
      "Moderated the flagship investor panel at Global Startup Summit 2024 in Bengaluru before 500+ delegates, 30+ investors, and 100+ startups.",
    overview:
      "At the Global Startup Summit 2024 held at Hotel Royal Orchid, Bengaluru, Pavithra P served as Panel Moderator for 'Investing in Startups: Balancing Risk and Reward'. Uniting her Company Secretary governance lens with her NLP Master Practitioner skill in reading founder and investor mindsets, she guided a balanced conversation between equity and debt investors—including Vittal Ramakrishna, Lalit Singla, P Mohan (SEEDICON), Sudharsan Venkatakrishnan, and Ashwin Raguraman.",
    objectives: [
      "Surface practical founder questions that early-stage entrepreneurs hesitate to ask institutional investors.",
      "Contrast equity-investor growth perspectives with debt-investor risk discipline.",
      "Highlight governance, revenue sustainability, and co-founder readiness for fundraising startups.",
    ],
    topicsCovered: [
      "Startup investment risk-reward evaluation",
      "Equity vs. debt capital perspectives for founders",
      "Revenue fundamentals, solopreneur vs. co-founder dynamics, and governance readiness",
    ],
    methodology: [
      "Moderated live B2B summit panel integrating structured legal/governance framing with NLP-informed audience inquiry.",
    ],
    highlights: [
      "500+ delegates, 40+ speakers, 30+ investors, and 100+ participating startups.",
      "Balanced panel featuring both equity investors and debt perspective.",
      "Represented Accrescent Managed Services Private Limited alongside the summit showcase.",
    ],
    outcomes: [
      "Provided actionable clarity to startup founders on investor expectations, revenue comfort, and fundraising governance.",
    ],
    referenceLinks: [
      {
        label: "Global Startup Summit (LinkedIn)",
        url: "https://www.linkedin.com/company/global-startup-summits/",
      },
    ],
    relatedSlugs: ["vidwath-innovative-solutions-governance", "jubilant-stress-management"],
    featured: true,
    published: true,
  },
  {
    id: "pe-kalyani",
    slug: "kalyani-group-posh-committee",
    organisation: "Kalyani Group",
    title: "External Member — POSH Committees Across Four Group Entities",
    category: "Professional Appointments",
    location: "Mysuru & Karnataka",
    featuredImage: "/images/portraits/pavithra-hero-blazer.jpg",
    galleryImages: ["/images/portraits/pavithra-hero-blazer.jpg"],
    summary:
      "Appointed External Member of the POSH Committees for Automotive Axles Limited, Axletech India Private Limited, Meritor, and Meritor Commercial Vehicle Systems.",
    overview:
      "Pavithra P serves as External Member on the POSH Committees across four Kalyani Group automotive and commercial vehicle manufacturing enterprises: Automotive Axles Limited, Axletech India Private Limited, Meritor, and Meritor Commercial Vehicle Systems—bringing independent statutory guidance to industrial and corporate workplaces.",
    objectives: [
      "Provide independent external oversight across four group Internal Committees.",
      "Strengthen safe, respectful, and inclusive industrial workplace norms.",
    ],
    topicsCovered: [
      "External IC Member statutory oversight",
      "Industrial and corporate POSH governance",
      "Fair, confidential, and timely redressal standards",
    ],
    methodology: [
      "Ongoing committee consultation, statutory review, and inquiry participation as required under the POSH Act.",
    ],
    highlights: [
      "Simultaneous External Member appointments across four prominent Kalyani Group automotive companies.",
    ],
    outcomes: [
      "Reinforced group-wide POSH committee readiness and independent governance.",
    ],
    referenceLinks: [
      {
        label: "Automotive Axles Limited (LinkedIn)",
        url: "https://www.linkedin.com/company/automotive-axle-limited/",
      },
      {
        label: "Meritor (LinkedIn)",
        url: "https://www.linkedin.com/company/meritor/",
      },
    ],
    relatedSlugs: ["infosys-mysuru-posh-committee", "sonovision-icc-workshop"],
    featured: false,
    published: true,
  },
  {
    id: "pe-hal-icc",
    slug: "hal-icc-leadership-training",
    organisation: "Hindustan Aeronautics Limited (HAL)",
    title: "POSH Leadership & ICC Implementation Workshop",
    category: "Internal Committee Workshops",
    secondaryCategories: ["POSH Training", "Corporate Visits"],
    location: "Bengaluru, Karnataka",
    featuredImage: "/images/posh/hal-icc-leadership-training.jpg",
    galleryImages: [
      "/images/posh/hal-icc-leadership-training.jpg",
      "/images/posh/hal-posh-lms-studio.jpg",
    ],
    summary:
      "Conducted practical POSH implementation and complaint-handling sessions for HAL leaders serving on Internal Complaints Committees.",
    overview:
      "Pavithra P collaborated with Hindustan Aeronautics Limited to facilitate Prevention of Sexual Harassment training for senior leaders serving as ICC members and compliance custodians. The sessions examined statutory frameworks alongside practical implementation strategies and real-world case scenarios.",
    objectives: [
      "Clarify statutory responsibilities of ICC leaders and implementing officers.",
      "Bridge legal theory with practical approaches to handling complex workplace complaints.",
    ],
    topicsCovered: [
      "Legal architecture of the POSH Act, 2013",
      "Practical POSH implementation strategies across large public-sector teams",
      "Real-life case studies and nuances of handling complex complaints",
    ],
    methodology: [
      "Peer-level executive dialogue, case-study dissection, and structured legal Q&A.",
    ],
    highlights: [
      "High-engagement session with experienced HAL leadership and ICC representatives.",
    ],
    outcomes: [
      "Deepened practical confidence among ICC decision-makers responsible for statutory implementation.",
    ],
    referenceLinks: [
      {
        label: "Hindustan Aeronautics Limited (LinkedIn)",
        url: "https://www.linkedin.com/company/hindustan-aeronautics-limited/",
      },
    ],
    relatedSlugs: ["hal-posh-lms", "sonovision-icc-workshop", "hal-academy-nlp-sessions"],
    featured: false,
    published: true,
  },
  {
    id: "pe-balfour-beatty",
    slug: "balfour-beatty-posh-sessions",
    organisation: "Balfour Beatty plc – India Unit",
    title: "Workplace Respect & POSH Sensitisation Series",
    category: "POSH Training",
    secondaryCategories: ["Corporate Visits"],
    location: "India Unit",
    featuredImage: "/images/posh/balfour-beatty-posh-session.jpg",
    galleryImages: ["/images/posh/balfour-beatty-posh-session.jpg"],
    summary:
      "Delivered interactive POSH compliance and psychological safety sessions for young engineering and infrastructure professionals at Balfour Beatty India.",
    overview:
      "At Balfour Beatty plc's India Unit, Pavithra P moved beyond checkbox compliance to facilitate candid conversations with energetic young professionals on building respectful, inclusive, and psychologically safe project environments.",
    objectives: [
      "Engage early- and mid-career professionals on workplace boundaries and empathy.",
      "Foster open, non-defensive dialogue on evolving modern workplace dynamics.",
    ],
    topicsCovered: [
      "Foundations of POSH compliance in modern multinational teams",
      "Psychological safety, everyday respect, and empathetic workplace culture",
      "Navigating grey areas through candid peer Q&A",
    ],
    methodology: [
      "Interactive two-way facilitation encouraging real-world questions from participants.",
    ],
    highlights: [
      "Strong curiosity and candid dialogue from Balfour Beatty India's young professional cohort.",
    ],
    outcomes: [
      "Strengthened awareness and personal ownership of a POSH-compliant, empathetic workplace culture.",
    ],
    referenceLinks: [
      {
        label: "Balfour Beatty plc (LinkedIn)",
        url: "https://www.linkedin.com/company/balfour-beatty-plc/",
      },
    ],
    relatedSlugs: ["charles-river-posh-training", "excelsoft-posh-sessions"],
    featured: false,
    published: true,
  },
  {
    id: "pe-charles-river",
    slug: "charles-river-posh-training",
    organisation: "Charles River Laboratories India",
    title: "POSH Awareness, Bystander Intervention & Allyship Training",
    category: "POSH Training",
    secondaryCategories: ["Corporate Visits"],
    location: "Bengaluru, Karnataka",
    featuredImage: "/images/posh/charles-river-team-group.jpg",
    galleryImages: [
      "/images/posh/charles-river-team-group.jpg",
      "/images/posh/charles-river-boardroom-session.jpg",
    ],
    summary:
      "Led interactive POSH training in Bengaluru with active leadership participation from Managing Director Dr. Chitnis, focusing on empathy and bystander allyship.",
    overview:
      "Conducted comprehensive POSH awareness sessions for Charles River Laboratories India Private Limited in Bengaluru. Notably attended actively by Managing Director Dr. Chitnis—setting a visible tone from the top—the programme explored the nuances of workplace harassment, supportive allyship, and practical strategies for cultivating an inclusive environment.",
    objectives: [
      "Educate employees on preventing sexual harassment and its organisational impact.",
      "Promote active bystander intervention and supportive workplace allyship.",
    ],
    topicsCovered: [
      "Nuances of sexual harassment and impact on individuals and teams",
      "Bystander intervention and supportive allyship",
      "Practical strategies for respect, empathy, and inclusivity",
    ],
    methodology: [
      "Boardroom facilitation with senior leadership participation and group reflection.",
    ],
    highlights: [
      "Visible executive sponsorship with MD Dr. Chitnis actively participating throughout the session.",
    ],
    outcomes: [
      "Reinforced leadership commitment to a safe, empathetic, and respectful scientific workplace.",
    ],
    relatedSlugs: ["balfour-beatty-posh-sessions", "sonovision-icc-workshop"],
    featured: false,
    published: true,
  },
  {
    id: "pe-excelsoft",
    slug: "excelsoft-posh-sessions",
    organisation: "Excelsoft Technologies Private Limited",
    title: "Accessible In-Person POSH Sensitisation Sessions",
    category: "POSH Training",
    secondaryCategories: ["Corporate Visits"],
    location: "Mysuru, Karnataka",
    featuredImage: "/images/posh/excelsoft-posh-workshop.jpg",
    galleryImages: ["/images/posh/excelsoft-posh-workshop.jpg"],
    summary:
      "Brought interactive in-person POSH training to operational and support teams at Excelsoft Technologies who rarely receive classroom sessions.",
    overview:
      "Pavithra P partnered with Excelsoft Technologies Private Limited to deliver inclusive, in-person POSH awareness workshops tailored specifically for team members who typically have fewer opportunities to attend classroom training—ensuring workplace safety education reaches every level of the organisation.",
    objectives: [
      "Make POSH literacy accessible and relatable to all workforce segments.",
      "Encourage open participation and practical understanding of workplace dignity.",
    ],
    topicsCovered: [
      "Core provisions of the POSH Act, 2013",
      "Respectful day-to-day workplace conduct and reporting avenues",
    ],
    methodology: [
      "Inclusive, conversational classroom sessions built around high participant engagement.",
    ],
    highlights: [
      "Enthusiastic turnout and participation from operational and support staff.",
    ],
    outcomes: [
      "Extended inclusive workplace safety education across previously underserved employee groups.",
    ],
    referenceLinks: [
      {
        label: "Excelsoft Technologies (LinkedIn)",
        url: "https://www.linkedin.com/company/excelsoftcorp/",
      },
    ],
    relatedSlugs: ["first-step-babywear-posh", "colortone-textiles-posh"],
    featured: false,
    published: true,
  },
  {
    id: "pe-first-step",
    slug: "first-step-babywear-posh",
    organisation: "First Step Babywear Private Limited",
    title: "Creative POSH Awareness & ICC Workshop (Drama & Interactive Games)",
    category: "POSH Training",
    secondaryCategories: ["Internal Committee Workshops", "Corporate Visits"],
    location: "Karnataka Manufacturing Facility",
    featuredImage: "/images/posh/first-step-babywear-icc-group.jpg",
    galleryImages: [
      "/images/posh/first-step-babywear-icc-group.jpg",
      "/images/posh/first-step-babywear-factory-session.jpg",
    ],
    summary:
      "Conducted ICC workshops and factory-floor POSH training using creative drama and Snakes-and-Ladders educational formats.",
    overview:
      "Travelling 424 km in a single day to reach First Step Babywear Private Limited's manufacturing facility, Pavithra P delivered both an ICC capability workshop and engaging employee POSH training. In collaboration with Prashanth Gulur Bhyranna, the sessions incorporated creative awareness formats including drama and Snakes-and-Ladders games so young factory staff could question, interact, and internalise workplace rights effortlessly.",
    objectives: [
      "Build ICC readiness and grassroots POSH awareness across a large manufacturing workforce.",
      "Use participatory creative tools to make legal concepts memorable for young workers.",
    ],
    topicsCovered: [
      "ICC duties and harassment-free workplace standards",
      "Interactive POSH scenarios via drama and gamified learning",
      "Direct Q&A with factory staff on boundaries and reporting",
    ],
    methodology: [
      "Participatory experiential workshops integrating visual slides, role-play drama, and educational games.",
    ],
    highlights: [
      "424 km single-day field training visit covering both ICC members and young factory staff.",
      "Innovative Snakes-and-Ladders and drama-based POSH awareness execution.",
    ],
    outcomes: [
      "Sparked candid questions and lasting comprehension among shop-floor teams and ICC members.",
    ],
    relatedSlugs: ["colortone-textiles-posh", "excelsoft-posh-sessions"],
    featured: false,
    published: true,
  },
  {
    id: "pe-colortone",
    slug: "colortone-textiles-posh",
    organisation: "Colortone Textiles",
    title: "POSH Law Awareness Training — Chamarajnagar Unit",
    category: "POSH Training",
    secondaryCategories: ["Corporate Visits"],
    location: "Chamarajnagar, Karnataka",
    featuredImage: "/images/posh/colortone-textiles-chamarajnagar.jpg",
    galleryImages: ["/images/posh/colortone-textiles-chamarajnagar.jpg"],
    summary:
      "Delivered foundational Prevention of Sexual Harassment (POSH) law awareness training for teams at Colortone Textiles in Chamarajnagar.",
    overview:
      "Extended practical POSH Act awareness to regional industrial operations at Colortone Textiles, Chamarajnagar, ensuring plant teams understand statutory protections, respectful conduct, and grievance redressal.",
    objectives: [
      "Deliver clear regional-context awareness on the POSH Act, 2013.",
      "Reinforce safe, respectful conduct across manufacturing teams.",
    ],
    topicsCovered: [
      "Overview of the POSH Act, 2013",
      "Recognising prohibited conduct and respectful workplace behaviour",
    ],
    methodology: [
      "On-site group session with visual presentation and direct workforce interaction.",
    ],
    highlights: [
      "Full-room team participation at the Chamarajnagar textile facility.",
    ],
    outcomes: [
      "Broadened statutory POSH awareness across regional textile plant personnel.",
    ],
    relatedSlugs: ["first-step-babywear-posh", "excelsoft-posh-sessions"],
    featured: false,
    published: true,
  },
  {
    id: "pe-jubilant",
    slug: "jubilant-stress-management",
    organisation: "Jubilant Pharmova",
    title: "Full-Day Stress Management, NLP & Metapsychology Programme",
    category: "NLP & Leadership",
    secondaryCategories: ["Corporate Visits"],
    location: "Nanjangud / Mysuru Region",
    featuredImage: "/images/training/jubilant-pharmova-stress-management.jpg",
    galleryImages: ["/images/training/jubilant-pharmova-stress-management.jpg"],
    summary:
      "Designed and delivered a full-day cognitive resilience workshop covering Negativity Bias, Evolutionary Psychology, NLP tools, and Metapsychology Hacks.",
    overview:
      "At Jubilant Pharmova, Pavithra P led an intensive full-day Stress Management programme built around a grounded premise: workplace pressure cannot simply be wished away, so sustainable effectiveness begins with understanding and consciously managing one's response to stressors. Integrating Negativity Bias, Evolutionary Psychology, healthy stress mechanics, NLP techniques, Metapsychology Hacks, and a guided Meadow relaxation process, the session equipped participants to identify non-obvious stressors beyond work, finance, and family.",
    objectives: [
      "Demystify the evolutionary and cognitive roots of workplace stress.",
      "Equip teams with practical NLP and Metapsychology tools to manage daily pressure.",
    ],
    topicsCovered: [
      "Negativity Bias and Evolutionary Psychology in modern workplaces",
      "Distinguishing healthy stress from chronic overwhelm",
      "Practical NLP reframing tools and Metapsychology Hacks",
      "Guided Meadow relaxation exercise for mental reset",
    ],
    methodology: [
      "Full-day experiential corporate workshop blending behavioural science, NLP exercises, and guided relaxation.",
    ],
    highlights: [
      "Recognised by participants as a distinctive, deeply practical programme.",
      "Helped professionals uncover hidden stressors beyond routine work and financial pressures.",
    ],
    outcomes: [
      "Participants reported renewed confidence in recognising triggers and applying structured stress-management techniques.",
    ],
    relatedSlugs: ["hal-academy-nlp-sessions", "fortis-vonisha-metapsychology-hacks", "lnt-communication-effectiveness"],
    featured: false,
    published: true,
  },
  {
    id: "pe-hal-nlp",
    slug: "hal-academy-nlp-sessions",
    organisation: "HAL Management Academy",
    title: "Neuro-Linguistic Programming (NLP) Series for Leaders",
    category: "NLP & Leadership",
    location: "Bengaluru, Karnataka",
    featuredImage: "/images/training/hal-academy-nlp-session.jpg",
    galleryImages: [
      "/images/training/hal-academy-nlp-session.jpg",
      "/images/awards/hal-saadhak-2023-award.jpg",
    ],
    summary:
      "Delivered a multi-session NLP series at HAL Management Academy focused on leadership agility, teamwork, and personal-professional growth.",
    overview:
      "As Visiting Faculty at HAL Management Academy, Pavithra P delivered a series of Neuro-Linguistic Programming (NLP) sessions tailored for high-energy leadership cohorts—helping managers bridge individual mindset, sociological awareness, attitude, and execution discipline.",
    objectives: [
      "Introduce NLP principles as practical tools for leadership and team collaboration.",
      "Connect self-awareness and attitude calibration to measurable professional growth.",
    ],
    topicsCovered: [
      "Foundations of Neuro-Linguistic Programming for leaders",
      "Individual and sociological dimensions of workplace influence",
      "Attitude, communication alignment, and personal growth frameworks",
    ],
    methodology: [
      "Structured faculty lectures paired with cohort discussions and applied reflection.",
    ],
    highlights: [
      "Multi-session Visiting Faculty series at HAL Management Academy.",
      "Synergy of NLP and corporate governance practices recognised with the Saadhak 2023 Award.",
    ],
    outcomes: [
      "Empowered participating leaders to balance bold executive leadership with candid teamwork.",
    ],
    referenceLinks: [
      {
        label: "HAL Management Academy (LinkedIn)",
        url: "https://www.linkedin.com/school/hal-management-academy/",
      },
    ],
    relatedSlugs: ["jubilant-stress-management", "hal-icc-leadership-training", "lnt-communication-effectiveness"],
    featured: false,
    published: true,
  },
  {
    id: "pe-jss-law",
    slug: "jss-law-college-goal-setting",
    organisation: "JSS Law College (Autonomous)",
    title: "Goal Setting Workshop for Aspiring Legal Professionals",
    category: "NLP & Leadership",
    dateNote: "22 October 2024",
    location: "Kuvempunagar, Mysuru",
    featuredImage: "/images/training/jss-law-college-goal-setting-panel.jpg",
    galleryImages: [
      "/images/training/jss-law-college-goal-setting-panel.jpg",
      "/images/training/jss-law-college-goal-setting-stage.jpg",
    ],
    summary:
      "Conducted an interactive Goal Setting & Growth Mindset workshop for law students at JSS Law College, Mysuru.",
    overview:
      "Invited by JSS Law College (Autonomous), Kuvempunagar, Mysuru, Pavithra P facilitated an interactive workshop on Goal Setting for aspiring legal professionals. Moving from self-discovery to structured execution, the session guided students through SMART goal architecture, actionable milestone planning, and strategies to overcome career obstacles.",
    objectives: [
      "Help law students identify personal strengths and professional passions.",
      "Guide students to translate aspirations into achievable SMART goals and action plans.",
      "Cultivate resilience and a structured growth mindset early in their legal careers.",
    ],
    topicsCovered: [
      "Strength and passion discovery",
      "SMART goal architecture and milestone planning",
      "Overcoming obstacles and developing a growth mindset",
    ],
    methodology: [
      "Interactive auditorium session combining group discussions and hands-on goal-mapping exercises.",
    ],
    highlights: [
      "Generated visible 'A-ha!' clarity moments among aspiring legal scholars.",
    ],
    outcomes: [
      "Students left with clearer personal action plans and renewed career purpose.",
    ],
    relatedSlugs: ["lnt-communication-effectiveness", "the-thought-school-mentoring"],
    featured: false,
    published: true,
  },
  {
    id: "pe-lnt",
    slug: "lnt-communication-effectiveness",
    organisation: "Larsen & Toubro (L&T)",
    title: "Goal Setting, Communication Skills & Personal Effectiveness",
    category: "NLP & Leadership",
    secondaryCategories: ["Corporate Visits"],
    location: "Mysuru / Karnataka",
    featuredImage: "/images/training/lnt-communication-effectiveness.jpg",
    galleryImages: ["/images/training/lnt-communication-effectiveness.jpg"],
    summary:
      "Facilitated high-energy personal effectiveness, communication, and goal-setting sessions for young engineering aspirants at L&T.",
    overview:
      "Working with young corporate aspirants at Larsen & Toubro (L&T), Pavithra P delivered an applied workshop treating goal setting, communication mastery, and personal effectiveness not as motivational slogans, but as disciplined daily habits.",
    objectives: [
      "Strengthen workplace communication clarity among early-career engineering talent.",
      "Embed personal effectiveness and goal discipline as everyday professional practices.",
    ],
    topicsCovered: [
      "Structured goal setting for early-career engineers",
      "Effective workplace communication and active listening",
      "Personal effectiveness habits",
    ],
    methodology: [
      "High-energy interactive cohort facilitation and peer dialogue.",
    ],
    highlights: [
      "Vibrant cohort engagement with L&T's young talent pool.",
    ],
    outcomes: [
      "Equipped participants with practical communication and self-management takeaways.",
    ],
    relatedSlugs: ["jss-law-college-goal-setting", "jubilant-stress-management"],
    featured: false,
    published: true,
  },
  {
    id: "pe-fortis-vonisha",
    slug: "fortis-vonisha-metapsychology-hacks",
    organisation: "Fortis Hospital Rajajinagar & Vonisha NGO",
    title: "Metapsychology Hacks — 6-Week Conscious Competency Programme",
    category: "NLP & Leadership",
    location: "Rajajinagar, Bengaluru",
    featuredImage: "/images/training/fortis-vonisha-metapsychology-hacks.jpg",
    galleryImages: ["/images/training/fortis-vonisha-metapsychology-hacks.jpg"],
    summary:
      "Launched a 6-week Conscious Competency Learning pilot applying 18 Metapsychology Hacks with volunteers from Fortis Hospital Rajajinagar and Vonisha NGO.",
    overview:
      "Taking the foundational step toward authoring her forthcoming work 'Metapsychology Hacks', Pavithra P rolled out the first series of 18 practical behavioural hacks with volunteers at Fortis Hospital Rajajinagar, Bengaluru and Vonisha (an NGO dedicated to underprivileged children). Over a structured six-week Conscious Competency Learning programme, participants applied these hacks across personal and professional contexts while documenting challenges and breakthroughs.",
    objectives: [
      "Field-test 18 structured Metapsychology Hacks through real-world longitudinal application.",
      "Build conscious competency in everyday self-regulation, focus, and communication.",
    ],
    topicsCovered: [
      "18 applied Metapsychology Hacks for personal and professional effectiveness",
      "6-week Conscious Competency Learning cycle",
      "Reflective documentation of behavioural challenges and solutions",
    ],
    methodology: [
      "6-week experiential action-learning cohort combining workshop orientation with weekly real-world practice.",
    ],
    highlights: [
      "Cross-sector collaboration bridging Fortis Hospital Rajajinagar volunteers and Vonisha NGO.",
      "Foundational experiential research toward Pavithra's upcoming book 'Metapsychology Hacks'.",
    ],
    outcomes: [
      "Captured practical volunteer insights on applying behavioural frameworks under real-life conditions.",
    ],
    relatedSlugs: ["jubilant-stress-management", "hal-academy-nlp-sessions"],
    featured: false,
    published: true,
  },
  {
    id: "pe-thought-school",
    slug: "the-thought-school-mentoring",
    organisation: "The Thought School",
    title: "Trainer & Mentor — Core Competence & Leadership Development",
    category: "NLP & Leadership",
    location: "Mysuru, Karnataka",
    featuredImage: "/images/training/the-thought-school-mentor-profile.jpg",
    galleryImages: ["/images/training/the-thought-school-mentor-profile.jpg"],
    summary:
      "Associated with The Thought School in Mysuru as Trainer and Mentor for tailored corporate competence and soft-skills programmes.",
    overview:
      "Partnering with The Thought School (founded by TEDx speaker and leadership mentor Aniruddha Padhmanabh), Pavithra P serves as Trainer and Mentor designing customised corporate learning interventions that cultivate leadership mindset, clarity of thought, and soft-skill mastery.",
    objectives: [
      "Deliver tailored corporate learning interventions bridging multiple domain competencies.",
      "Help professionals discover effective thought processes and leadership mindsets.",
    ],
    topicsCovered: [
      "Core competence development and soft skills",
      "NLP-informed communication clarity and career navigation",
    ],
    methodology: [
      "Customised corporate workshops and group mentoring programmes.",
    ],
    highlights: [
      "Collaborative faculty association with TEDx speaker Aniruddha Padhmanabh.",
    ],
    outcomes: [
      "Enabled corporate learners across Mysuru to build clarity and career momentum.",
    ],
    relatedSlugs: ["jubilant-stress-management", "jss-law-college-goal-setting"],
    featured: false,
    published: true,
  },
  {
    id: "pe-vidwath",
    slug: "vidwath-innovative-solutions-governance",
    organisation: "Vidwath Innovative Solutions Private Limited",
    title: "Company Secretary & Legal Officer — Transformation & IPO Journey",
    category: "Corporate Governance",
    location: "Karnataka",
    featuredImage: "/images/governance/vidwath-innovative-solutions-office.jpg",
    galleryImages: ["/images/governance/vidwath-innovative-solutions-office.jpg"],
    summary:
      "Served as Company Secretary and Legal Officer supporting Vidwath Innovative Solutions through institutional transformation and IPO readiness.",
    overview:
      "In her association with EdTech enterprise Vidwath Innovative Solutions Private Limited as Company Secretary and Legal Officer, Pavithra P played an instrumental role in strengthening legal governance structures and supporting the company's transformational growth toward IPO readiness.",
    objectives: [
      "Institutionalise statutory governance and legal compliance during rapid corporate scaling.",
      "Support board structuring and procedural readiness for capital-market milestones.",
    ],
    topicsCovered: [
      "Companies Act statutory governance and secretarial compliance",
      "Corporate legal structuring and transformation support",
      "IPO-readiness governance coordination",
    ],
    methodology: [
      "Hands-on in-house Company Secretary and Legal Officer leadership alongside promoter management.",
    ],
    highlights: [
      "Key governance role in Vidwath Innovative Solutions' corporate transformation and IPO trajectory.",
    ],
    outcomes: [
      "Established disciplined secretarial and legal governance foundations for enterprise growth.",
    ],
    relatedSlugs: ["global-startup-summit-2024"],
    featured: false,
    published: true,
  },
];

export const SPEAKING_EVENTS: SpeakingEvent[] = [
  {
    id: "spk-gss-2024",
    slug: "global-startup-summit-2024",
    title: "Panel Moderator — Investing in Startups: Balancing Risk & Reward",
    eventName: "Global Startup Summit 2024",
    role: "Panel Moderator",
    dateNote: "30 March 2024",
    location: "Hotel Royal Orchid, Bengaluru",
    status: "past",
    image: "/images/speaking/global-startup-summit-2024-poster.jpg",
    description:
      "Moderated the flagship investor discussion before 500+ delegates, 40+ speakers, 30+ investors, and 100+ startups—bringing equity and debt investors together on founder readiness, governance, and capital strategy.",
    topics: [
      "Startup Investment: Balancing Risk & Reward",
      "Equity vs. Debt Investor Perspectives",
      "Corporate Governance & Compliance from Incorporation to IPO",
    ],
    highlights: [
      "Panelists included Vittal Ramakrishna, Lalit Singla, P Mohan (SEEDICON), Sudharsan Venkatakrishnan, and Ashwin Raguraman.",
      "Showcased Accrescent Managed Services Private Limited's Virtual CFO, Startup Consulting, and Compliance services.",
    ],
    published: true,
  },
  {
    id: "spk-ol-womens-day",
    slug: "official-liquidator-womens-day",
    title: "Chief Guest Address — Women's Day Celebration",
    eventName: "Women's Day Celebration, Office of the Official Liquidator",
    role: "Chief Guest & Keynote Speaker",
    location: "Bengaluru, Karnataka",
    status: "past",
    image: "/images/speaking/official-liquidator-womens-day-chief-guest.jpg",
    description:
      "Invited not as a practising Company Secretary representing a client, but as Chief Guest for the Women's Day Celebration at the Official Liquidator's Office, Bengaluru. Delivered a reflective address reframing 'midlife crises' as empowering 'midlife experiences', inspired by the theme 'Life Begins After 40'.",
    topics: [
      "Reframing Midlife Transitions as Midlife Experiences",
      "Leadership, Self-Renewal & Purpose Beyond 40",
      "Women's Dignity and Professional Growth",
    ],
    highlights: [
      "Honoured as Chief Guest at the Official Liquidator's Office, Bengaluru.",
      "Deeply personal keynote bridging behavioural insight and professional resilience.",
    ],
    published: true,
  },
  {
    id: "spk-icsi-49",
    slug: "icsi-49th-national-convention",
    title: "Panelist Introductions — 49th National Convention of Company Secretaries",
    eventName: "ICSI 49th National Convention of Company Secretaries",
    role: "Convention Speaker / Panelist Introducer",
    dateNote: "6–8 January 2022",
    location: "The Bangalore Palace, Bengaluru",
    status: "past",
    image: "/images/speaking/icsi-49th-national-convention-podium.jpg",
    description:
      "Took the stage at the 49th National Convention of The Institute of Company Secretaries of India (ICSI), themed 'Good Governance: The Universal Dharma', with the privilege of introducing distinguished convention panelists.",
    topics: [
      "Good Governance: The Universal Dharma",
      "Board Independence & Institutional Governance Standards",
    ],
    highlights: [
      "National-level ICSI flagship governance platform at The Bangalore Palace.",
    ],
    published: true,
  },
  {
    id: "spk-gsc-charter",
    slug: "global-startups-club-charter-member",
    title: "Charter Member — Global Startups Club",
    eventName: "Global Startups Club Ecosystem",
    role: "Charter Member & Governance Mentor",
    location: "Bengaluru",
    status: "past",
    image: "/images/speaking/global-startups-club-charter-member.jpg",
    description:
      "Inducted as a Charter Member of Global Startups Club, supporting founders across startup governance, incorporation-to-IPO compliance, HR & POSH frameworks, and NLP-led team development.",
    topics: [
      "Founder Governance & Early Compliance",
      "SME & Startup Capital Readiness",
    ],
    highlights: [
      "Aligns directly with Accrescent Managed Services' startup advisory vertical.",
    ],
    published: true,
  },
];

export const AWARDS_AND_CREDENTIALS: AwardItem[] = [
  {
    id: "aw-msme",
    title: "Government Certified POSH Trainer (Certificate Course on POSH Law)",
    issuer: "MSME – Technology Development Centre, Chennai (CFTI), Ministry of MSME, Govt. of India",
    dateNote: "4 May 2022 – 12 May 2022",
    category: "Certification",
    description:
      "Successfully completed the Government of India (Autonomous), Ministry of MSME – Technology Development Centre, Chennai (CFTI) Certificate Course on POSH Law [The Sexual Harassment of Women at Workplace (Prevention, Prohibition & Redressal) Act, 2013].",
    image: "/images/awards/msme-posh-certificate.jpg",
    redactionNote: "Certificate registration ID, signatures, and QR verification code are redacted for security.",
    published: true,
  },
  {
    id: "aw-saadhak",
    title: "Saadhak 2023 Award",
    issuer: "HAL Management Academy",
    dateNote: "2023",
    category: "Award",
    description:
      "Awarded 'Saadhak 2023' by HAL Management Academy in recognition of innovatively synergising Neuro-Linguistic Programming (NLP) with Company Secretary governance practices. Presented in the presence of academy leadership including Dr. G Srikantha Sharma and Dr. Himagiri Gedela.",
    image: "/images/awards/hal-saadhak-2023-award.jpg",
    published: true,
  },
  {
    id: "aw-rotary",
    title: "Rotary Mysore Midtown Newsletter — 'Power Couple Series' Feature",
    issuer: "Rotary Mysore Midtown (Issue 17, Volume 45)",
    dateNote: "15 October 2025",
    category: "Media Feature",
    description:
      "Featured alongside CS Madhwesh Prathap in the Rotary Mysore Midtown 'About Us / Power Couple Series' newsletter, highlighting over a decade of corporate governance advisory, 85+ POSH training batches, 10+ ICC workshops, Independent Directorships, Visiting Faculty appointments at HAL Management Academy & NMIMS, and the Metapsychology Hacks framework.",
    image: "/images/media/rotary-mysore-midtown-power-couple.jpg",
    published: true,
  },
  {
    id: "aw-nlp",
    title: "Master Practitioner of Neuro-Linguistic Programming (NLP)",
    issuer: "Certified by Dr. Mangesh Dash",
    category: "Certification",
    description:
      "Certified Master Practitioner of Neuro-Linguistic Programming under internationally renowned NLP trainer Dr. Mangesh Dash, applying NLP frameworks across executive stress management, communication, and leadership training.",
    image: "/images/training/the-thought-school-mentor-profile.jpg",
    published: true,
  },
  {
    id: "aw-academic",
    title: "Company Secretary (ACS), LLB & Bachelor of Commerce",
    issuer: "Institute of Company Secretaries of India (ICSI) & University of Mysore",
    category: "Academic & Professional",
    description:
      "Associate Member of the Institute of Company Secretaries of India (ICSI – Mysore Chapter), paired with Bachelor of Laws (LLB) and Bachelor of Commerce degrees from the University of Mysore, and Qualified Independent Director credential.",
    published: true,
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: "ins-shebox",
    slug: "she-box-registration-posh-compliance",
    title: "SHe-Box Registration & Mandatory POSH Compliance: What Employers Need to Know",
    kind: "Article",
    category: "POSH Law",
    dateNote: "Compliance Briefing (Subject to Legal Review)",
    readingTime: "4 min read",
    featuredImage: "/images/media/she-box-compliance-infographic.jpg",
    excerpt:
      "Why registering your Internal Committee on the Government's SHe-Box portal is more than a procedural formality—and the statutory consequences of non-compliance under the POSH Act, 2013.",
    reviewNotice: "Educational compliance briefing based on Pavithra P's documented POSH awareness publication; consult qualified counsel for entity-specific legal opinions.",
    sections: [
      {
        id: "beyond-a-portal",
        heading: "More Than Another Government Portal",
        body: [
          "For HR leaders, compliance officers, and corporate directors, the Sexual Harassment Electronic Box (SHe-Box) is not merely an administrative registration portal. It represents a national accountability mechanism enabling women in workplaces across India to register complaints of workplace sexual harassment online.",
          "If an organisation has not constituted and registered its Internal Committee (IC) or remains non-compliant with the Sexual Harassment of Women at Workplace (Prevention, Prohibition & Redressal) Act, 2013, the gap exposes the enterprise to both legal liability and erosion of employee trust.",
        ],
      },
      {
        id: "why-it-matters",
        heading: "Why SHe-Box & IC Readiness Matter",
        body: [
          "Demonstrates visible leadership commitment to a safe, inclusive workplace culture.",
          "Builds institutional trust with employees, candidates, investors, and external stakeholders.",
          "Fulfils mandatory statutory obligations under the POSH Act, 2013.",
        ],
      },
      {
        id: "consequences",
        heading: "Statutory Risks of Non-Compliance",
        body: [
          "Monetary penalties of up to ₹50,000 for statutory non-compliance.",
          "Risk of cancellation or non-renewal of business licences for repeated violations.",
          "Potential criminal liability under applicable penal provisions in serious cases.",
        ],
      },
      {
        id: "action-checklist",
        heading: "Moving Beyond Ticking a Box",
        body: [
          "True workplace safety means dignity is non-negotiable. Organisations should ensure their Internal Committee is duly constituted with an experienced External Member, registered on SHe-Box, and supported by regular employee awareness and ICC skill-building training before a crisis occurs.",
        ],
      },
    ],
    relatedSlugs: ["hal-posh-lms-case-study", "sonovision-icc-capability-case-study"],
    featured: true,
    published: true,
  },
  {
    id: "ins-sme-funding",
    slug: "institutional-vs-non-institutional-funding-for-smes",
    title: "Institutional vs. Non-Institutional Equity Funding for SMEs: Choosing the Right Capital Partner",
    kind: "Article",
    category: "SME Funding",
    dateNote: "Corporate Advisory Brief",
    readingTime: "5 min read",
    featuredImage: "/images/media/sme-funding-institutional-vs-non-institutional.jpg",
    excerpt:
      "When SMEs exchange equity for growth capital, the choice between institutional investors and non-institutional backers shapes governance, speed, and long-term control.",
    reviewNotice: "General corporate governance & capital-structuring insight authored by Pavithra P.",
    sections: [
      {
        id: "capital-choice",
        heading: "More Than Capital: Choosing Your Strategic Partner",
        body: [
          "For most Small and Medium Enterprises (SMEs), sustainable expansion requires more than operating revenue—it demands growth capital. When founders evaluate issuing equity in exchange for capital, a foundational distinction emerges between institutional equity funding and non-institutional equity funding.",
          "The decision goes well beyond valuation; it determines the governance expectations, decision cadence, and strategic partners seated around your boardroom table.",
        ],
      },
      {
        id: "institutional",
        heading: "What Is Institutional Equity Funding?",
        body: [
          "Institutional funding originates from professional investment entities whose core mandate is deploying capital for structured returns—including Venture Capital (VC) firms, Private Equity (PE) funds, and corporate venture arms.",
          "These investors provide substantial capital rounds suited for rapid market expansion or acquisitions, alongside specialist advisory teams, operational discipline, and wide industry networks. In exchange, founders must be prepared for rigorous due diligence, formal board reporting, and institutional governance standards.",
        ],
      },
      {
        id: "non-institutional",
        heading: "What Is Non-Institutional Equity Funding?",
        body: [
          "Non-institutional funding stems from individuals or smaller private groups—such as angel investors, friends and family, and equity crowdfunding platforms.",
          "The process is typically faster and less bureaucratic, with greater term flexibility for early-stage businesses demonstrating a strong founding team. Experienced angel investors frequently contribute hands-on mentoring and warm ecosystem introductions.",
        ],
      },
      {
        id: "balancing-tradeoffs",
        heading: "Weighing the Governance Trade-Offs",
        body: [
          "Ultimately, founders must weigh the speed and personal rapport of non-institutional capital against the scale and strategic reach of institutional funds. Understanding both paths enables SMEs to align capital selection with their long-term corporate vision.",
        ],
      },
    ],
    relatedSlugs: ["icsi-mysore-chapter-emagazine", "sonovision-icc-capability-case-study"],
    featured: true,
    published: true,
  },
  {
    id: "ins-icsi-emagazine",
    slug: "icsi-mysore-chapter-emagazine",
    title: "Two Decades of Professional Discourse: ICSI Mysuru Chapter e-Magazine",
    kind: "Article",
    category: "Corporate Governance",
    dateNote: "Edition No. 241 Spotlight",
    readingTime: "3 min read",
    featuredImage: "/images/speaking/icsi-49th-national-convention-podium.jpg",
    excerpt:
      "Celebrating the ICSI Mysuru Chapter's 20-year e-Magazine milestone—reaching nearly 20,000 governance and legal professionals across India.",
    sections: [
      {
        id: "rare-jewel",
        heading: "A Consistent Pillar of the CS Professional Community",
        body: [
          "Started as a chapter e-newsletter in 2003, the ICSI Mysuru Chapter e-Magazine has evolved over 20 years into one of India's most respected and consistently published professional periodicals after the ICSI's national journal, Chartered Secretary.",
          "With Edition No. 241 reaching nearly 20,000 professionals across the country, the publication continues to offer Company Secretaries and corporate practitioners a vital platform to contribute analytical writing and share regulatory perspectives.",
        ],
      },
    ],
    relatedSlugs: ["institutional-vs-non-institutional-funding-for-smes", "she-box-registration-posh-compliance"],
    featured: false,
    published: true,
  },
  {
    id: "ins-cs-hal-lms",
    slug: "hal-posh-lms-case-study",
    title: "Case Study: Scaling Enterprise POSH Literacy Through Studio-Recorded LMS Modules at HAL",
    kind: "Case Study",
    category: "Workplace Safety",
    dateNote: "Non-Confidential Training Implementation Case Study",
    readingTime: "4 min read",
    featuredImage: "/images/posh/hal-posh-lms-studio.jpg",
    excerpt:
      "How structured video curriculum design enabled scalable, legally grounded POSH education across Hindustan Aeronautics Limited's workforce.",
    reviewNotice: "Non-confidential training project summary strictly covering educational delivery—no confidential complaint or internal inquiry records.",
    sections: [
      {
        id: "background",
        heading: "Background",
        body: [
          "Large multi-unit enterprises such as Hindustan Aeronautics Limited (HAL) require consistent, legally accurate Prevention of Sexual Harassment education across diverse employee cohorts. Classroom sessions alone can leave temporal gaps between onboarding batches.",
        ],
      },
      {
        id: "objective",
        heading: "Objective",
        body: [
          "Develop engaging, authoritative video content for HAL's internal Learning Management System (LMS) explaining the statutory intent of the POSH Act, 2013, types of workplace harassment, and relevant judicial precedents.",
        ],
      },
      {
        id: "approach",
        heading: "Approach",
        body: [
          "Leveraged Pavithra P's dual background as Company Secretary/LLB and seasoned corporate trainer to structure complex legal principles into lucid, story-driven instructional modules without diluting statutory precision.",
        ],
      },
      {
        id: "implementation",
        heading: "Implementation",
        body: [
          "Recorded continuous, single-take instructional lectures spanning over an hour in a controlled studio environment, covering workplace dignity, types and dimensions of sexual harassment, and landmark judgments.",
        ],
      },
      {
        id: "outcomes",
        heading: "Documented Outcomes",
        body: [
          "Delivered cohesive, enterprise-ready LMS video assets capable of reaching employees consistently across locations, complementing live leadership and ICC sessions at HAL.",
        ],
      },
      {
        id: "learnings",
        heading: "Key Learnings",
        body: [
          "Digital POSH modules succeed when legal accuracy is matched with natural, authoritative human delivery—turning statutory education into accessible workplace dialogue.",
        ],
      },
    ],
    relatedSlugs: ["sonovision-icc-capability-case-study", "she-box-registration-posh-compliance"],
    featured: true,
    published: true,
  },
  {
    id: "ins-cs-sonovision",
    slug: "sonovision-icc-capability-case-study",
    title: "Case Study: Building ICC Readiness & Eight-Batch POSH Awareness at Sonovision Aetos – Ortec Group",
    kind: "Case Study",
    category: "POSH Law",
    dateNote: "Non-Confidential Training Implementation Case Study",
    readingTime: "5 min read",
    featuredImage: "/images/posh/sonovision-icc-boardroom.jpg",
    excerpt:
      "Combining full-day ICC skill-building and mock inquiries with eight employee sensitisation batches for a multinational engineering organisation.",
    reviewNotice: "Non-confidential training case study based solely on documented educational workshops and public client acknowledgements.",
    sections: [
      {
        id: "background",
        heading: "Background",
        body: [
          "As a multinational engineering and technical services company, Sonovision Aetos – Ortec Group sought to reinforce compliance with Indian workplace safety laws while embedding a culture of respect and inclusion across teams.",
        ],
      },
      {
        id: "objective",
        heading: "Objective",
        body: [
          "Audit Internal Complaints Committee (ICC) procedural understanding while simultaneously educating the wider workforce across eight structured training batches.",
        ],
      },
      {
        id: "approach",
        heading: "Approach",
        body: [
          "Paired a dedicated full-day ICC Skill-Building Workshop (plus a one-day online ICC refresher) with eight interactive employee sensitisation batches supported by HR and leadership sponsors.",
        ],
      },
      {
        id: "implementation",
        heading: "Implementation",
        body: [
          "ICC sessions examined statutory committee composition, committee powers, member do's and don'ts, investigation procedures, and a practical mock inquiry. Employee batches used interactive discussions and real-life case studies.",
        ],
      },
      {
        id: "outcomes",
        heading: "Documented Outcomes",
        body: [
          "Completed 8 employee batches and ICC workshops with high participant curiosity—including an unprecedented participant solving a complex scenario challenge accurately for the first time across 60+ batches. The initiative was publicly highlighted by Sonovision Aetos – Ortec Group on its corporate page.",
        ],
      },
      {
        id: "learnings",
        heading: "Key Learnings",
        body: [
          "Pairing leadership-backed employee sensitisation with hands-on mock inquiries for ICC members ensures both prevention and procedural preparedness work in tandem.",
        ],
      },
    ],
    relatedSlugs: ["hal-posh-lms-case-study", "she-box-registration-posh-compliance"],
    featured: false,
    published: true,
  },
  {
    id: "ins-cs-fortis",
    slug: "metapsychology-hacks-conscious-competency-case-study",
    title: "Case Study: 6-Week Conscious Competency Learning with 18 Metapsychology Hacks",
    kind: "Case Study",
    category: "NLP",
    dateNote: "Experiential Learning Pilot",
    readingTime: "4 min read",
    featuredImage: "/images/training/fortis-vonisha-metapsychology-hacks.jpg",
    excerpt:
      "Inside the six-week experiential programme engaging volunteers from Fortis Hospital Rajajinagar and Vonisha NGO in practical behavioural habits.",
    reviewNotice: "Educational and professional-development pilot; makes no clinical or therapeutic claims.",
    sections: [
      {
        id: "background",
        heading: "Background",
        body: [
          "Traditional single-day workshops often inspire immediate enthusiasm without capturing how participants apply new habits under everyday work pressures. To test practical behavioural frameworks for her forthcoming book 'Metapsychology Hacks', Pavithra P designed a longitudinal cohort pilot.",
        ],
      },
      {
        id: "objective",
        heading: "Objective",
        body: [
          "Guide volunteers from Fortis Hospital Rajajinagar, Bengaluru and Vonisha NGO through six weeks of Conscious Competency Learning applying 18 practical behavioural hacks.",
        ],
      },
      {
        id: "approach",
        heading: "Approach",
        body: [
          "Moved participants from awareness into deliberate daily practice, pairing structured behavioural prompts with structured reflection on real-world friction points.",
        ],
      },
      {
        id: "implementation",
        heading: "Implementation",
        body: [
          "Volunteers implemented the 18 hacks across personal and professional routines over six weeks, documenting both successes and obstacles overcome.",
        ],
      },
      {
        id: "outcomes",
        heading: "Documented Outcomes",
        body: [
          "Generated an experiential body of real-world reflections informing Pavithra P's upcoming 'Metapsychology Hacks' publication and corporate stress-resilience curriculum.",
        ],
      },
      {
        id: "learnings",
        heading: "Key Learnings",
        body: [
          "Multi-week reflection loops turn abstract psychological concepts into durable professional habits.",
        ],
      },
    ],
    relatedSlugs: ["hal-posh-lms-case-study", "sonovision-icc-capability-case-study"],
    featured: false,
    published: true,
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    src: "/images/portraits/pavithra-hero-blazer.jpg",
    alt: "Pavithra P professional portrait in brown blazer",
    caption: "Pavithra P — Company Secretary, LLB, Independent Director, POSH & NLP Trainer",
    organisation: "Accrescent Managed Services",
    category: "Professional Portraits",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-2",
    src: "/images/awards/hal-saadhak-2023-award.jpg",
    alt: "Pavithra P receiving Saadhak 2023 Award at HAL Management Academy",
    caption: "Receiving the Saadhak 2023 Award from HAL Management Academy for synergising NLP and Company Secretary skills",
    organisation: "HAL Management Academy",
    category: "Awards & Recognition",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-3",
    src: "/images/awards/msme-posh-certificate.jpg",
    alt: "MSME Chennai Government Certified POSH Trainer Certificate (QR & signatures redacted)",
    caption: "Certificate Course on POSH Law — MSME Technology Development Centre, Chennai (CFTI)",
    organisation: "Ministry of MSME, Govt. of India",
    category: "Awards & Recognition",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-4",
    src: "/images/posh/hal-icc-leadership-training.jpg",
    alt: "Pavithra P with Hindustan Aeronautics Limited ICC leaders after POSH workshop",
    caption: "POSH Implementation & ICC Leadership Training at Hindustan Aeronautics Limited (HAL)",
    organisation: "Hindustan Aeronautics Limited",
    category: "Workshops",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-5",
    src: "/images/posh/hal-posh-lms-studio.jpg",
    alt: "Studio recording for HAL POSH Learning Management System",
    caption: "Recording POSH Learning Management System (LMS) training modules for HAL",
    organisation: "Hindustan Aeronautics Limited",
    category: "Corporate Training",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-6",
    src: "/images/posh/sonovision-ortec-team-visit.jpg",
    alt: "Pavithra P with Sonovision Aetos – Ortec Group team",
    caption: "On-site visit with the Sonovision Aetos – Ortec Group leadership & HR team",
    organisation: "Sonovision Aetos – Ortec Group",
    category: "Organisation Visits",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-7",
    src: "/images/posh/sonovision-icc-boardroom.jpg",
    alt: "Boardroom POSH session at Sonovision Aetos – Ortec Group",
    caption: "Facilitating interactive POSH compliance dialogue in the Sonovision Aetos boardroom",
    organisation: "Sonovision Aetos – Ortec Group",
    category: "Corporate Training",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-8",
    src: "/images/posh/sonovision-client-feature.jpg",
    alt: "Sonovision Aetos POSH workshop featured photograph",
    caption: "Client-featured POSH training session at Sonovision Aetos – Ortec Group",
    organisation: "Sonovision Aetos – Ortec Group",
    category: "Workshops",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-9",
    src: "/images/posh/balfour-beatty-posh-session.jpg",
    alt: "Group photo with Balfour Beatty India Unit team after POSH session",
    caption: "POSH sensitisation & psychological safety sessions at Balfour Beatty plc – India Unit",
    organisation: "Balfour Beatty plc – India Unit",
    category: "Corporate Training",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-10",
    src: "/images/posh/charles-river-team-group.jpg",
    alt: "Pavithra P with Charles River Laboratories India team",
    caption: "With the Charles River Laboratories India team following POSH & allyship training",
    organisation: "Charles River Laboratories India",
    category: "Organisation Visits",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-11",
    src: "/images/posh/charles-river-boardroom-session.jpg",
    alt: "Active leadership participation at Charles River Laboratories Bengaluru",
    caption: "Executive-sponsored POSH session at Charles River Laboratories, Bengaluru",
    organisation: "Charles River Laboratories India",
    category: "Corporate Training",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-12",
    src: "/images/posh/excelsoft-posh-workshop.jpg",
    alt: "In-person POSH session at Excelsoft Technologies Private Limited",
    caption: "In-person POSH training session for teams at Excelsoft Technologies Private Limited",
    organisation: "Excelsoft Technologies",
    category: "Corporate Training",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-13",
    src: "/images/posh/first-step-babywear-icc-group.jpg",
    alt: "First Step Babywear POSH ICC workshop team outdoors",
    caption: "POSH ICC Workshop team at First Step Babywear Private Limited",
    organisation: "First Step Babywear Pvt. Ltd.",
    category: "Workshops",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-14",
    src: "/images/posh/first-step-babywear-factory-session.jpg",
    alt: "Pavithra P delivering factory POSH training at First Step Babywear",
    caption: "Delivering interactive POSH training at First Step Babywear manufacturing unit",
    organisation: "First Step Babywear Pvt. Ltd.",
    category: "Corporate Training",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-15",
    src: "/images/posh/colortone-textiles-chamarajnagar.jpg",
    alt: "POSH awareness session at Colortone Textiles Chamarajnagar",
    caption: "POSH Law Awareness Training at Colortone Textiles, Chamarajnagar",
    organisation: "Colortone Textiles",
    category: "Corporate Training",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-16",
    src: "/images/training/jubilant-pharmova-stress-management.jpg",
    alt: "Jubilant Pharmova stress management workshop participants",
    caption: "Full-day Stress Management, NLP & Metapsychology programme at Jubilant Pharmova",
    organisation: "Jubilant Pharmova",
    category: "Corporate Training",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-17",
    src: "/images/training/hal-academy-nlp-session.jpg",
    alt: "Pavithra P teaching NLP at HAL Management Academy",
    caption: "Facilitating Neuro-Linguistic Programming (NLP) sessions at HAL Management Academy",
    organisation: "HAL Management Academy",
    category: "Corporate Training",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-18",
    src: "/images/training/jss-law-college-goal-setting-panel.jpg",
    alt: "Goal Setting Workshop at JSS Law College Mysuru",
    caption: "Goal Setting Workshop for aspiring legal minds at JSS Law College, Mysuru",
    organisation: "JSS Law College",
    category: "Workshops",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-19",
    src: "/images/training/lnt-communication-effectiveness.jpg",
    alt: "Pavithra P with young aspirants at Larsen & Toubro",
    caption: "Goal Setting, Communication Skills & Personal Effectiveness cohort at L&T",
    organisation: "Larsen & Toubro (L&T)",
    category: "Corporate Training",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-20",
    src: "/images/training/fortis-vonisha-metapsychology-hacks.jpg",
    alt: "Pavithra P speaking at Fortis Hospital Rajajinagar",
    caption: "Metapsychology Hacks 6-week learning pilot at Fortis Hospital Rajajinagar & Vonisha",
    organisation: "Fortis Hospital & Vonisha",
    category: "Workshops",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-21",
    src: "/images/speaking/global-startup-summit-2024-poster.jpg",
    alt: "Global Startup Summit 2024 Panel Moderator announcement poster",
    caption: "Panel Moderator — Investing in Startups, Global Startup Summit 2024, Bengaluru",
    organisation: "Global Startup Summit",
    category: "Speaking & Conferences",
    aspect: "square",
    published: true,
  },
  {
    id: "gal-22",
    src: "/images/portraits/pavithra-accrescent-banner.jpg",
    alt: "Pavithra P beside Accrescent Managed Services banner at Global Startup Summit",
    caption: "Representing Accrescent Managed Services Private Limited at Global Startup Summit 2024",
    organisation: "Accrescent Managed Services",
    category: "Professional Portraits",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-23",
    src: "/images/speaking/official-liquidator-womens-day-chief-guest.jpg",
    alt: "Pavithra P addressing audience as Chief Guest at Official Liquidator Office Bengaluru",
    caption: "Chief Guest address at Women's Day Celebration, Official Liquidator's Office, Bengaluru",
    organisation: "Official Liquidator's Office",
    category: "Speaking & Conferences",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-24",
    src: "/images/speaking/icsi-49th-national-convention-podium.jpg",
    alt: "Pavithra P at podium during ICSI 49th National Convention of Company Secretaries",
    caption: "Introducing panelists at the 49th National Convention of ICSI, The Bangalore Palace",
    organisation: "ICSI",
    category: "Speaking & Conferences",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-25",
    src: "/images/governance/vidwath-innovative-solutions-office.jpg",
    alt: "Pavithra P at Vidwath Innovative Solutions office",
    caption: "Company Secretary & Legal Officer association at Vidwath Innovative Solutions Pvt. Ltd.",
    organisation: "Vidwath Innovative Solutions",
    category: "Organisation Visits",
    aspect: "landscape",
    published: true,
  },
  {
    id: "gal-26",
    src: "/images/media/rotary-mysore-midtown-power-couple.jpg",
    alt: "Rotary Mysore Midtown Newsletter Power Couple Series feature",
    caption: "Rotary Mysore Midtown Newsletter — 'Power Couple Series' (15 October 2025)",
    organisation: "Rotary Mysore Midtown",
    category: "Media & Publications",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-27",
    src: "/images/media/she-box-compliance-infographic.jpg",
    alt: "SHe-Box Registration Compliance Awareness Infographic by Pavithra P",
    caption: "SHe-Box Registration & POSH Compliance Awareness publication",
    organisation: "Accrescent Managed Services",
    category: "Media & Publications",
    aspect: "portrait",
    published: true,
  },
  {
    id: "gal-28",
    src: "/images/media/sme-funding-institutional-vs-non-institutional.jpg",
    alt: "Institutional vs Non-Institutional Funding for SMEs editorial brief",
    caption: "Corporate Advisory Brief: Institutional vs. Non-Institutional Funding for SMEs",
    organisation: "Accrescent Managed Services",
    category: "Media & Publications",
    aspect: "portrait",
    published: true,
  },
];

export const APPROVED_FEEDBACK: ApprovedFeedback[] = [
  {
    id: "fb-sonovision",
    sourceName: "Sonovision Aetos – Ortec Group",
    sourceRole: "Official Corporate Page Feature",
    quote:
      "The session featured engaging discussions, insightful case studies, and practical tips from experienced trainers, fostering active participation and enthusiasm among participants. Investing in such essential training demonstrates our commitment to upholding the highest standards of professionalism and diversity.",
    context: "Published on Sonovision Aetos – Ortec Group's official LinkedIn page following POSH training",
    published: true,
  },
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "POSH Training",
  "Internal Committee Workshops",
  "Professional Appointments",
  "Corporate Visits",
  "NLP & Leadership",
  "Corporate Governance",
  "Digital Learning Projects",
  "Speaking Engagements",
  "Awards & Recognition",
] as const;

export const INSIGHT_CATEGORIES = [
  "All",
  "POSH Law",
  "Workplace Safety",
  "Corporate Governance",
  "Leadership",
  "NLP",
  "Personal Effectiveness",
  "SME Funding",
  "Regulatory Compliance",
] as const;
