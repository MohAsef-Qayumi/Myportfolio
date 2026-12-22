// Content for the CV at /resume. Run `npm run resume` after editing to update public/resume.pdf.
export const resume = {
  summary:
    "AI/ML engineer and full-stack developer who takes products from database design to launch on web, Android and iOS. Building for clients since 2020, with recent work in language model tools, model evaluation, and apps that work offline and in several languages.",
  experience: [
    {
      role: "Full-Stack Developer",
      company: "Freelance, remote",
      period: "Jun 2025 to present",
      points: [
        "Built AsanBazar for a client: a web and mobile marketplace for Afghanistan in English, Dari and Pashto.",
        "Level 1 seller on Fiverr, rated 4.7 from 15 reviews.",
      ],
    },
    {
      role: "Java Developer",
      company: "CodeAlpha, remote",
      period: "Feb 2025 to Jun 2025",
      points: ["Maintained backend services with Java, Spring and Hibernate, fixed production bugs and reviewed code with a distributed Agile team."],
    },
    {
      role: "Frontend Developer",
      company: "Cognifyz Technologies, remote",
      period: "Dec 2024 to Feb 2025",
      points: ["Built responsive interfaces with React, Next.js and Tailwind CSS and improved rendering performance."],
    },
    {
      role: "Flutter Developer",
      company: "Freelance, remote",
      period: "Sep 2023 to Jun 2024",
      points: ["Delivered Android and iOS apps for healthcare and productivity clients, with Firebase Authentication, Firestore and push notifications."],
    },
    {
      role: "Web Developer",
      company: "Freelance, Herat, Afghanistan",
      period: "Feb 2020 to Jun 2022",
      points: ["Designed and built websites for local businesses, from requirements through deployment, hosting and maintenance."],
    },
  ],
  projects: [
    {
      name: "Tarjuman",
      kind: "AI translation for classical Arabic",
      link: "https://tarjuman-xi.vercel.app",
      text: "Web app, browser extension and Electron app that translate into six languages. A glossary guides the language model, a schema validates each response, and requests switch providers when one hits a rate limit.",
      stack: "TypeScript, Next.js, LLM APIs, Electron",
    },
    {
      name: "CardioSense",
      kind: "Machine learning evaluation",
      link: "https://github.com/MohAsef-Qayumi/Cardiosense",
      text: "Compared five heart disease classifiers on 13,722 records. At about 72% precision, soft voting missed 60 fewer positive cases than XGBoost, with 23 more false positives.",
      stack: "Python, XGBoost, LightGBM, FastAPI, React",
    },
    {
      name: "AsanBazar",
      kind: "Client marketplace, web and mobile",
      link: "https://asanbazar.net",
      text: "Search across 14 categories by province and district, saved listings, push notifications, and right-to-left layouts for Dari and Pashto.",
      stack: "React, Supabase, Vite, Cloudflare",
    },
    {
      name: "Sehat",
      kind: "Offline-first clinic records",
      link: "https://github.com/MohAsef-Qayumi/Sehat",
      text: "Staff register patients and record visits without a connection. Devices sync IndexedDB with PostgreSQL and merge edits field by field.",
      stack: "Next.js, PostgreSQL, IndexedDB, Vitest",
    },
  ],
  skills: [
    { group: "AI and machine learning", items: "Python, scikit-learn, XGBoost, LightGBM, pandas, Streamlit, LLM APIs, model evaluation, n8n" },
    { group: "Web", items: "TypeScript, JavaScript, React, Next.js, Tailwind CSS, Node.js, Express, FastAPI, Java, Spring, REST APIs, Stripe" },
    { group: "Mobile and desktop", items: "Flutter, Dart, Firebase, Android, iOS, Electron, C#, WPF" },
    { group: "Data and delivery", items: "PostgreSQL, MongoDB, Supabase, Firestore, Git, GitHub Actions, Playwright, Vitest, Vercel, AWS" },
  ],
  education: [
    { degree: "BS Artificial Intelligence", school: "National University of Sciences and Technology (NUST), Islamabad", period: "Sep 2024 to Sep 2028" },
  ],
  languages: "English, Persian (Dari)",
}
