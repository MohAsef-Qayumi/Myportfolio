export const profile = {
  name: "Mohammad Asef Qayumi",
  shortName: "Asef Qayumi",
  role: "AI/ML Engineer & Full-Stack Developer",
  specialty: "AI/ML Engineer & Full-Stack Web and Mobile Developer",
  availability: "Available for work",
  headline: "I build AI tools, web platforms and mobile apps.",
  tagline:
    "I work with React, Next.js, Flutter and Python. Recent work includes a marketplace for Afghanistan, a translator for classical Arabic and a dashboard for comparing heart disease models.",
  location: "Islamabad, Pakistan",
  hometown: "Herat, Afghanistan",
  email: "asef.qayumi0747@gmail.com",
  phone: "+93 747 684 440",
  resume: "/resume.pdf",
  photo: "/asef-qayumi.jpg",
  socials: {
    github: "https://github.com/MohAsef-Qayumi",
    linkedin: "https://www.linkedin.com/in/mohammadasef-qayumi/",
    x: "https://x.com/AsefQayumi7989",
  },
}

export const about = {
  intro: "I’m Asef, an AI/ML engineer and full-stack developer based in Islamabad. I work with clients and remote teams to take products from database design to launch.",
  work: [
    {
      label: "AI and machine learning",
      tools: "Python, scikit-learn, XGBoost, LLM APIs, n8n",
      detail: "Tarjuman translates classical Arabic into six languages. For CardioSense, I compared five classifiers on 13,722 records to see which missed the fewest positive cases.",
    },
    {
      label: "Full-stack web",
      tools: "TypeScript, React, Next.js, Node.js, PostgreSQL",
      detail: "For AsanBazar, I built a marketplace where people can search by province and district in English, Dari or Pashto.",
    },
    {
      label: "Mobile apps",
      tools: "Flutter, Dart, Firebase, Android, iOS",
      detail: "I’ve delivered Android and iOS apps for healthcare and productivity clients using Flutter, Firebase Authentication, Firestore and push notifications.",
    },
  ],
}

export type Experience = {
  role: string
  company: string
  location: string
  period: string
  summary: string
  stack: string[]
}

export const experience: Experience[] = [
  {
    role: "Full-Stack Developer",
    company: "Freelance",
    location: "Remote",
    period: "Jun 2025 to present",
    summary: "Built AsanBazar for a client: a web and mobile marketplace in English, Dari and Pashto. Level 1 seller on Fiverr.",
    stack: ["React", "Supabase", "Vite", "Cloudflare"],
  },
  {
    role: "Java Developer",
    company: "CodeAlpha",
    location: "Remote",
    period: "Feb 2025 to Jun 2025",
    summary: "Maintained Java services with Spring and Hibernate, fixed production bugs and reviewed changes with a remote team.",
    stack: ["Java", "Spring", "Hibernate", "Git"],
  },
  {
    role: "Frontend Developer",
    company: "Cognifyz Technologies",
    location: "Remote",
    period: "Dec 2024 to Feb 2025",
    summary: "Built responsive pages with React, Next.js and Tailwind CSS and improved rendering performance in the modules I maintained.",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    role: "Flutter Developer",
    company: "Freelance",
    location: "Remote",
    period: "Sep 2023 to Jun 2024",
    summary: "Shipped healthcare and productivity apps for Android and iOS with Firebase authentication, Firestore and push notifications.",
    stack: ["Flutter", "Dart", "Firebase"],
  },
  {
    role: "Web Developer",
    company: "Freelance",
    location: "Herat, Afghanistan",
    period: "Feb 2020 to Jun 2022",
    summary: "Designed and built websites for local businesses in Herat, from the first client meeting through hosting and maintenance.",
    stack: ["HTML", "CSS", "JavaScript", "WordPress"],
  },
]

export const categories = ["All", "AI/ML", "Full-stack", "Mobile", "Desktop"] as const
export type Category = (typeof categories)[number]
export type ProjectApp = {
  name: string
  summary: string
  repo: string
  image: string
}

export type Project = {
  title: string
  kind: string
  categories: Exclude<Category, "All">[]
  /** Featured projects appear as full rows with a screenshot. */
  featured?: boolean
  summary: string
  problem: string
  highlights: string[]
  stack: string[]
  year: string
  repo?: string
  live?: string
  /** Screenshots in /public/projects. */
  images?: { web?: string; mobile?: string[] }
  /** Shown as a gallery of cards, each linking to its own source. */
  apps?: ProjectApp[]
}

// Featured projects appear as rows with a screenshot. Others appear in the project list.
export const projects: Project[] = [
  {
    title: "Tarjuman",
    kind: "AI translation",
    categories: ["AI/ML", "Desktop"],
    featured: true,
    summary: "Read classical Arabic in six languages, with translations and word roots alongside the original text.",
    problem: "A general translator can miss the technical meaning of a word in classical Arabic. Switching tabs also breaks the flow of reading.",
    highlights: [
      "Glossary entries for hadith, fiqh and usul guide the language model. A schema checks the structure of each response.",
      "The browser extension and Electron app share the same translation logic. Readers can select an entire passage or look up one word.",
      "The app caches translations and switches providers when a rate limit blocks a request.",
    ],
    stack: ["TypeScript", "Next.js", "LLM APIs", "Electron", "Playwright"],
    images: { web: "/projects/tarjuman.jpg" },
    year: "2026",
    repo: "https://github.com/MohAsef-Qayumi/Tarjuman",
    live: "https://tarjuman-xi.vercel.app",
  },
  {
    title: "AsanBazar",
    kind: "Client marketplace",
    categories: ["Full-stack", "Mobile"],
    featured: true,
    summary: "A web and mobile marketplace for Afghanistan with local listings in English, Dari and Pashto.",
    problem: "Buyers need to find listings close to home, and sellers need to post them in a language their neighbors read.",
    highlights: [
      "Buyers can filter 14 categories by province, district and subcategory, then save listings to their account.",
      "The interface supports English, Dari and Pashto, with right-to-left layouts for both local languages.",
      "The web app supports installation and push notifications. The mobile app includes dark mode.",
    ],
    stack: ["React", "Supabase", "Vite", "i18next", "Cloudflare"],
    year: "2026",
    live: "https://asanbazar.net",
    images: {
      web: "/projects/asanbazar-web.jpg",
      mobile: ["/projects/asanbazar-app-home.jpg", "/projects/asanbazar-app-profile.jpg"],
    },
  },
  {
    title: "CardioSense",
    kind: "Machine learning",
    categories: ["AI/ML", "Full-stack"],
    featured: true,
    summary: "An experimental dashboard comparing five heart disease classifiers on an evaluation set of 13,722 records.",
    problem: "Two classifiers can have nearly identical accuracy and still miss different numbers of positive cases. I wanted to see that trade-off directly.",
    highlights: [
      "The dashboard displays accuracy, precision, recall and ROC AUC for calibrated tree models and two ensembles.",
      "At roughly 72% precision, soft voting missed 60 fewer positives than XGBoost, with 23 additional false positives.",
      "The React interface reads metrics from a FastAPI endpoint and can fall back to a saved evaluation file.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "XGBoost", "LightGBM"],
    images: { web: "/projects/cardiosense.jpg" },
    year: "2026",
    repo: "https://github.com/MohAsef-Qayumi/Cardiosense",
  },
  {
    title: "Sehat",
    kind: "Offline-first web app",
    categories: ["Full-stack"],
    featured: true,
    summary: "Patient records and a daily queue that clinic staff can use offline and sync across devices when service returns.",
    problem: "An internet outage shouldn’t keep a receptionist from registering a patient or a doctor from writing a prescription.",
    highlights: [
      "Each screen reads and writes to IndexedDB. A background process syncs local changes to PostgreSQL.",
      "Field-level timestamps let a change to an address on one device and a new phone number on another survive the same sync.",
      "Tests simulate disconnected devices and run their changes through the server’s merge logic.",
    ],
    stack: ["Next.js", "PostgreSQL", "IndexedDB", "Drizzle", "Vitest"],
    images: { web: "/projects/sehat.jpg" },
    year: "2026",
    repo: "https://github.com/MohAsef-Qayumi/Sehat",
    live: "https://sehat-phi.vercel.app",
  },
  {
    title: "Model Bench",
    kind: "ML evaluation",
    categories: ["AI/ML"],
    summary: "A Streamlit workspace for exploring classification and regression on tabular data.",
    problem: "I wanted to experiment with preprocessing, feature selection and model settings without rewriting the same training script.",
    highlights: [
      "Load a CSV or Excel file, select input features and choose a target column.",
      "Adjust the train/test split and model parameters from the sidebar.",
      "Inspect prediction errors with a confusion matrix or an actual versus predicted scatter plot.",
    ],
    stack: ["Python", "scikit-learn", "Streamlit", "pandas", "seaborn"],
    year: "2025",
    repo: "https://github.com/MohAsef-Qayumi/ML_Evaluation",
  },
  {
    title: "Posting Agent",
    kind: "AI automation",
    categories: ["AI/ML"],
    summary: "A publishing workflow that drafts social posts with Claude and waits for approval in Telegram.",
    problem: "Preparing posts for four different platforms takes time. I wanted to automate the formatting while keeping editorial control.",
    highlights: [
      "A scheduled Python job generates structured drafts and renders carousel slides in headless Chromium.",
      "A Telegram preview lets the editor approve, regenerate or reject a draft and request Dari or Pashto copy.",
      "A Cloudflare Worker relays decisions to GitHub Actions for publishing through platform APIs.",
    ],
    stack: ["Python", "Claude", "GitHub Actions", "Cloudflare Workers"],
    year: "2026",
    repo: "https://github.com/MohAsef-Qayumi/posting-agent",
  },
  {
    title: "PC Helper Pack",
    kind: "Windows utilities",
    categories: ["Desktop"],
    summary: "A translator, a Spotlight-style search, sticky notes and a system monitor that stay out of the way until you need them.",
    problem:
      "Everyday PC helpers are often heavy, need installing, or pull you out of the book, movie or work you're in.",
    highlights: [
      "Compact C# apps from about 45 KB to 390 KB each, with nothing to install",
      "Open over your current window from a global shortcut, then wait quietly in the tray",
      "Linguix: screen text recognition, speech practice, flashcards and a 125,000-word offline dictionary",
      "Quick Finder: typo-tolerant search across folders, files, apps and Windows settings",
      "Glass Notes and Pulse: desktop stickies with habit streaks, and live CPU, RAM, disk and network",
    ],
    stack: ["C#", ".NET Framework", "WPF", "Windows Forms", "Win32 API", "Windows OCR"],
    year: "2026",
    apps: [
      {
        name: "Linguix",
        summary: "Translator and English-learning helper",
        repo: "https://github.com/MohAsef-Qayumi/linguix",
        image: "/projects/pc-helper-pack/linguix.jpg",
      },
      {
        name: "Quick Finder",
        summary: "Spotlight-style search for Windows",
        repo: "https://github.com/MohAsef-Qayumi/quick-finder",
        image: "/projects/pc-helper-pack/quick-finder.jpg",
      },
      {
        name: "Glass Notes",
        summary: "Sticky notes and daily goals",
        repo: "https://github.com/MohAsef-Qayumi/glass-notes",
        image: "/projects/pc-helper-pack/glass-notes.jpg",
      },
      {
        name: "Pulse",
        summary: "Always-on-top system monitor",
        repo: "https://github.com/MohAsef-Qayumi/pulse",
        image: "/projects/pc-helper-pack/pulse.jpg",
      },
    ],
  },
  {
    title: "Bookstore Commerce",
    kind: "E-commerce",
    categories: ["Full-stack"],
    repo: "https://github.com/MohAsef-Qayumi/Book-Store-Full-stack-app",
    summary: "Full-stack e-commerce platform for an online bookstore.",
    problem:
      "Small sellers need a storefront and a back office that don't require two separate tools.",
    highlights: [
      "JWT auth with separate customer and admin roles",
      "Admin dashboard for catalogue, users, orders and inventory",
      "Cart, checkout and order tracking over a REST API",
      "Search and filtering with responsive, mobile-first UI",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    year: "2025",
  },
  {
    title: "Ledger",
    kind: "Personal finance",
    categories: ["Full-stack"],
    repo: "https://github.com/MohAsef-Qayumi/Personal-finance-web-app",
    summary: "Track income, expenses and savings, and see where money actually goes.",
    problem:
      "Spreadsheets make it easy to log transactions but hard to see trends over time.",
    highlights: [
      "Categorised transactions with full CRUD and validation",
      "Dashboards and charts for monthly trends and savings rate",
      "Responsive layout for quick logging on mobile",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    year: "2025",
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: "AI & ML", items: ["Python", "scikit-learn", "pandas", "Streamlit", "LLM APIs", "n8n"] },
  { group: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "Java", "Spring", "REST APIs", "Stripe"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Supabase", "Firestore", "IndexedDB"] },
  { group: "Mobile & desktop", items: ["Flutter", "Dart", "Android", "iOS", "Electron", "C#", "WPF"] },
  { group: "Delivery & testing", items: ["GitHub Actions", "Vercel", "AWS", "Playwright", "Vitest"] },
]
