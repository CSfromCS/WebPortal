// The one file to edit when a fact about you changes.
// The site's pages, /llms.txt and the WebMCP tool all read it when the site is built.
// The longer stories on Home, About and Now are still written in src/pages.

export const profile = {
  name: "Christian Sarabia",
  tagline: "Software engineer at Microsoft Azure. Filipino in Melbourne.",
  location: "Melbourne, Australia",
  // summary, workRights and skills are word for word from the resume PDF.
  summary:
    "Software engineer at Microsoft Azure, validating and securing the GPU, compute, and storage hardware behind 400+ datacenters. Works with many teams and stakeholders to get impact delivered. Promoted in one year. Previously worked on identity and access management at Citi and consulted for over 60 youth organisations. Builds and runs personal AI agents outside of work.",
  workRights: "Holds permanent full working rights in Australia.",
  skills: {
    languages: "C#, Python, C++, SQL, Java, JavaScript, R",
    cloudDataAndAI:
      "Azure, Docker, NoSQL, LiteLLM, Claude Code, Transformers, XGBoost, Power BI, Tableau",
  },
  email: "cs@christiansarabia.com",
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
  hardware: [
    "SONiC, Redfish, network switches, serial consoles (working knowledge)",
  ],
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
