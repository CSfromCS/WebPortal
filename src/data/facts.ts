// The one file to edit when a fact about you changes.
// The site's pages, /llms.txt and the WebMCP tools all read it when the site is built.
// The longer stories on Home, About and Now are still written in src/pages.

export const profile = {
  name: "Christian Sarabia",
  tagline: "Software engineer at Microsoft Azure. Filipino in Melbourne.",
  location: "Melbourne, Australia",
  // summary, workRights and skills are word for word from the resume.
  summary:
    "Software engineer at Microsoft Azure, validating and securing the GPU, compute, and storage hardware behind 400+ datacenters. Works with many teams and stakeholders to get impact delivered. Promoted in one year. Previously worked on identity and access management at Citi and consulted for over 60 youth organisations. Builds and runs personal AI agents outside of work.",
  workRights: "Holds permanent full working rights in Australia.",
  skills: {
    languages: "C#, Python, C++, SQL, Java, JavaScript, R",
    cloudDataAndAI:
      "Azure, Docker, NoSQL, LiteLLM, Claude Code, Transformers, XGBoost, Power BI, Tableau",
    hardwareAndNetworking: "SONiC, Redfish, network switches, serial consoles (working knowledge)",
    moreTools: "AWS, Jira, Excel, Power Query",
    waysOfWorking: "Project management, stakeholder engagement, Agile, Scrum, ITIL, Figma",
    interests: "Urban development, gender studies, philosophy, education, photography, mountaineering",
  },
  email: "cs@christiansarabia.com",
};

// The resume, line by line, for the get_resume tool. Copied from the resume Google Doc,
// so when the Doc changes, update these lines and the summary and skills above.
// An assistant has no page limit, so detail that was cut from the one-page resume can go
// in "more" on any entry, or in a new entry. Only get_resume reads this, not the pages.
interface ResumeEntry {
  name: string;
  role?: string;
  period?: string;
  points?: string[];
  more?: string[];
}

export const resume: Record<string, ResumeEntry[]> = {
  experience: [
    {
      name: "Microsoft Azure",
      role: "Software Engineer - Full-time",
      period: "Feb 2025 - Present",
      points: [
        "Onboarded a new rack type across many teams and factories, moving validation earlier for faster buildouts worldwide.",
        "Handled 60+ live incidents as on-call DRI, often under high pressure, impact, and ambiguity.",
        "Validate and secure hardware for 400+ Azure datacenters, and isolate new devices until fully provisioned.",
        "Build AI coding workflows with shared context and real test checks, and co-led an Australia-wide workshop.",
        "Joined as my team's first Melbourne engineer and onboarded the rest. Promoted in one year (usually 1.5 to 2).",
        "Led Early-in-Career in Melbourne and won an ANZ award for community impact.",
      ],
      more: [
        "Added factory checks for network racks, covering device identity, cabling and simulation.",
        "Added network isolation with a safe rollout, and a network mapping service that rolls back automatically.",
        "Questioned whether a network link was needed, which let teams remove it.",
        "Documented 30+ incident investigations and reviewed 36 code changes by 15 engineers.",
        "Led the hands-on lab at an Australia-wide AI workshop and was invited back.",
      ],
    },
    {
      name: "Citi",
      role: "Enterprise Operations & Technology Summer Analyst - Internship",
      period: "Jun - Aug 2023",
      points: [
        "Independently built a tool that saves analysts 8 hours of work globally every month.",
        "Analysed automation failures and proposed recommendations for global IAM operations.",
        "Led local development to move manual work into an AI virtual assistant, Kore.AI.",
        "Received a return offer for the Management Trainee graduate program.",
      ],
    },
    {
      name: "Ria's Filipino Grocery",
      period: "Mar - Aug 2022",
      more: ["Ran the shop independently and introduced its point-of-sale system."],
    },
  ],
  projects: [
    {
      name: "Cosine, personal AI agent system",
      period: "2026 - Present",
      points: [
        "Run a self-hosted assistant on an Azure VM, using Telegram, LiteLLM, and Azure OpenAI.",
        "Connected to smart glasses for an always-on dashboard and a receipt printer for daily briefs.",
      ],
    },
    {
      name: "PUHRR, offline-first health record app for hospital rounds",
      period: "2026 - Present",
      points: [
        "Built the first versions in React and TypeScript, with encrypted sync between devices.",
        "Taught a medical professional to develop it, who now co-builds most of its new features.",
      ],
    },
    {
      name: "Beekeeper, household finance bot",
      period: "2026 - Present",
      points: ["Telegram bot that keeps a double-entry ledger with envelope budgets in AUD and PHP."],
    },
    {
      name: "E-Jeepney arrival time prediction, undergraduate thesis",
      period: "2023 - 2024",
      points: [
        "Built 3 Raspberry Pi sensors with two co-authors and collected nine operating days of transport data.",
        "Trained XGBoost and Transformer models. Accepted for oral presentation in Macau.",
      ],
    },
  ],
  educationAndCertifications: [
    {
      name: "Ateneo de Manila University, B.S. (Hons) Computer Science, Specialisation in Data Science and Analytics",
      period: "Jun 2024",
      points: [
        "Summa Cum Laude, GPA 3.94/4.0, 1st in program at the top-ranking Philippine university.",
        "St. Ignatius Award for Most Outstanding Scholar. Three scholarships, including Full-ride and Director's (Top 2%).",
      ],
      more: ["Coursework: AI, natural language processing, information security, business intelligence."],
    },
    { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", period: "Jan 2026" },
    {
      name: "Certified Associate in Project Management (CAPM), Project Management Institute",
      period: "Earned Sep 2023",
    },
  ],
  leadershipAndCommunity: [
    {
      name: "PinoyTech Victoria, Digital Transformation Consultant, Core Team",
      period: "Sep 2024 - Present",
      points: ["Gathered client requirements for mentorship, cybersecurity, and not-for-profit projects."],
      more: ["Created the logo, branding and publication materials."],
    },
    {
      name: "Ateneo CODE, Project Head, Information Process Manager, OrgDev Consultant",
      period: "Sep 2020 - Jun 2024",
      points: [
        "Consulted for over 60 youth organisations nationwide, led project teams, and built internal tools for link shortening and Zoom reservations.",
      ],
    },
    { name: "HackFest 2023 Grand Champion, Google Developer Student Clubs Loyola", period: "Apr 2023" },
    {
      name: "P&G Next 8, one of 8 IT graduates selected in the Philippines by Procter & Gamble",
      period: "Feb 2023",
    },
    {
      name: "Highest-ranking Philippine team, ICPC 2021, Ateneo Programming Varsity",
      period: "Sep 2020 - Jan 2023",
    },
    { name: "Volunteering: Filipino Community Council of Victoria and Volunteer West" },
  ],
};

export const credentials = {
  education: [
    "B.S. Computer Science (Hons), Specialisation in Data Science & Analytics — Ateneo de Manila University",
    "GPA: 3.94/4.0 | Rank 1 | Summa Cum Laude | St. Ignatius Award",
    "3 full scholarships: Ateneo Full-ride and Director's List (Top 2%)",
    {
      text: "Certified Associate in Project Management (CAPM), earned 2023",
      href: "https://drive.google.com/file/d/1HbIhRr1YquOchFkRBYYd5ScxyzG_lSZy/preview",
    },
    {
      text: "Microsoft Certified: AZ-900 Azure Fundamentals",
      href: "https://learn.microsoft.com/en-gb/users/csfromcs/credentials/b7bc6fff0b2b263e",
    },
  ],
  hardware: [profile.skills.hardwareAndNetworking],
  notable: [
    "Citi Management Trainee Return Offer — Selective leadership pipeline (Fortune 500, 160+ countries)",
    "ICPC 2021 — Highest-ranking Philippine team",
    "Google HackFest 2023 — Grand Champion (built Refind in 2 days)",
    "P&G Next 8 — Selected as one of the top 8 IT graduates in the Philippines",
    "University thesis on Transformer-based transit prediction — accepted for oral presentation in Macau",
  ],
  community: [
    "PinoyTech Victoria — Digital Transformation Consultant, Core Team",
    "Ateneo CODE — Consultancy for 60+ youth organisations nationwide",
    "ICPC Manila 2022 — Secretariat Head",
    "Filipino Community Council of Victoria — Volunteer, Driver, Host",
  ],
  press: [
    {
      text: 'The Philippine Times (Australia) — March 2025: "700 rejections inspired a top graduate to become a Microsoft Software Engineer"',
      href: "https://www.linkedin.com/posts/csfromcs_microsoft-softwareengineer-techjourney-activity-7311160097613778945-bPo4/",
    },
  ],
};

export interface Project {
  id: string;
  title: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: "azure",
    title: "Microsoft Azure",
    role: "Software Engineer",
    period: "2025 \u2013 Present",
    description:
      "Scaling GPU, Compute, and Storage infrastructure across 400+ Azure datacenters worldwide.",
    highlights: [
      "Validating and securing hardware SKUs from factories to customers for cloud infrastructure",
      "Delivered a security initiative for secure hardware onboarding \u2014 preventing devices from accessing other devices until fully provisioned",
      "Promoted in one year \u2014 rare for a graduate hire",
      "Also performing PM and team leadership work within role",
    ],
    tags: ["C#", "Azure", "Infrastructure"],
  },
  {
    id: "puhrr",
    title: "PUHRR: Portable Unofficial Health Record, Really",
    role: "Personal Project",
    period: "2026 \u2013 Present",
    description:
      "A phone app for medical clerks on hospital rounds. It replaces the spreadsheet used to track around ten patients at a time.",
    highlights: [
      "Built together with a doctor in training, who I taught along the way",
      "Works offline first, so notes never wait on a signal",
      "Keeps problems, vitals, labs, medications, orders and photos together for each patient",
      "Turns the day's notes into clean text, ready to paste into the official record",
    ],
    tags: ["React", "TypeScript", "PWA", "Offline-first"],
  },
  {
    id: "one-thing",
    title: "One Thing: a Dashboard for Smart Glasses",
    role: "Personal Project",
    period: "Dec 2026",
    description:
      "A widget for Even G2 smart glasses that shows what matters today at a glance. No tapping, no app to open.",
    highlights: [
      "Shows the day's plan, the next event with a countdown, and the weather",
      "Changes its own layout, from one box to four, depending on what the day holds",
      "Built with Claude, which also keeps it up to date",
    ],
    tags: ["Even G2", "TypeScript", "Wearables"],
  },
  {
    id: "beekeeper",
    title: "Beekeeper",
    role: "Personal Project",
    period: "2026 \u2013 Present",
    description:
      "A Telegram bot that takes care of everyday admin: bookkeeping, reminders and to-do lists.",
    highlights: [
      "Log something by sending a message or a photo",
      "Keeps its books in plain text with hledger, so every entry can be read and checked by a person",
    ],
    tags: ["AI Agents", "Telegram", "hledger"],
  },
  {
    id: "thesis",
    title:
      "AdMU E-Jeepney Time of Arrival Prediction Using XGBoost and Transformers",
    role: "Undergraduate Thesis",
    period: "2023 \u2013 2024",
    description:
      "Built sensor modules, collected real-world data, and trained ML models to predict campus e-jeepney arrival times with near-perfect accuracy.",
    highlights: [
      "Co-authors: Anna Ysabella Habana, Franco Manuel D. Velasco",
      "Advisers: Patricia Angela R. Abu, PhD; Raphael B. Alampay, PhD",
      "Accepted for Oral Presentation at Macau",
      "Built 3 Raspberry Pi sensor modules (GPS, temperature, humidity) placed on campus e-jeeps across 9 operational days",
      "Full ML pipeline: data collection \u2192 42 feature extraction \u2192 preprocessing \u2192 model training \u2192 hyperparameter tuning (Bayesian Optimization) \u2192 feature reduction (PCA + Autoencoders)",
      "Transformer + Autoencoders achieved R\u00B2 = 0.9992 \u2014 near-perfect prediction",
      "Demonstrated Transformers\u2019 viability for transportation time-series data",
    ],
    tags: [
      "Python",
      "XGBoost",
      "Transformers",
      "Raspberry Pi",
      "Machine Learning",
    ],
  },
  {
    id: "arfid",
    title: "ARFID: Automated RFID-Based ID System",
    role: "High School Thesis",
    period: "Age 16\u201317",
    description:
      "Built an RFID-based attendance system from scratch using Arduino, a spare PC, GSM module, and RFID cards.",
    highlights: [
      "Features: attendance logging, parent SMS notification, teacher email summaries, visual interface",
      "Tested with 100 students, 100 parents, 5 teachers",
      "Statistically significant improvement in adoption and positive perception",
      "Won Best Thesis in Applied Sciences & Engineering",
    ],
    tags: ["Arduino", "RFID", "GSM", "Hardware"],
  },
  {
    id: "hackfest",
    title: "Google HackFest 2023 \u2014 Grand Champion",
    role: "Google Developer Student Clubs \u2013 Loyola",
    period: "2023",
    description:
      'Built "Refind": an app bridging the preloved clothes market into a dating-swipe format.',
    highlights: [
      "Built the team, developed the idea, and pitched \u2014 all in 2 days",
    ],
    tags: ["Hackathon", "Product Design", "Pitch"],
    link: "https://github.com/devnamme/refind",
  },
  {
    id: "citi",
    title: "Citibank \u2014 Summer Analyst",
    role: "Enterprise Operations & Technology",
    period: "Jun \u2013 Aug 2023",
    description:
      "Proposed CISO recommendations for IAM operations globally by analysing automation failures.",
    highlights: [
      "Built a tool independently that saves 8 hours/month from analysts globally",
      "Led as main local developer migrating manual work into AI virtual assistant (Kore.AI)",
      "Received return offer for exclusive Management Trainee graduate program",
    ],
    tags: ["IAM", "Kore.AI", "Automation"],
  },
  {
    id: "cs-summit",
    title: "CS Summit 5.0 Ideathon \u2014 1st Runner-up + MDI Novare Award",
    role: "Ideathon Competition",
    period: "Jan 2022",
    description:
      "Smart agriculture advisory app using weather and IoT data to advise farmers on optimal crop strains.",
    highlights: [
      "Incorporated farmer knowledge feedback loops and collective coordination to prevent market imbalance",
    ],
    tags: ["IoT", "Agriculture", "Product Design"],
  },
];
