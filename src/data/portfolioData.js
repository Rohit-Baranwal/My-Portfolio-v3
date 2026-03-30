// src/data/portfolioData.js
// ─── All static content for the portfolio ────────────────────────────────────

export const NAV_SECTIONS = ["about", "skills", "experience", "projects", "contact"];

export const TYPEWRITER_PHRASES = [
  "Building high-performance backend systems",
  "Designing algorithmic trading engines",
  "Crafting real-time web applications",
  "Optimizing SQL Server performance",
  "Creating scalable REST APIs with C#",
];

export const METRICS = [
  { val: 2.5,  suf: "+", dec: 1, lbl: "Years Exp."  },
  { val: 60,   suf: "%", dec: 0, lbl: "Latency Cut" },
  { val: 40,   suf: "%", dec: 0, lbl: "SEO Boost"   },
  { val: 8.48, suf: "",  dec: 2, lbl: "CGPA"         },
];

export const CERTS = [
  { name: "C# — Basic",                            org: "HackerRank" },
  { name: "SQL — Intermediate",                    org: "HackerRank" },
  { name: "Java — Basic",                          org: "HackerRank" },
  { name: "ReactJS 18 Certified Developer",        org: "Codedamn"   },
  { name: "NISM Series VIII — Equity Derivatives", org: "NISM"       },
  { name: "NISM Series XVI — Commodity Derivatives", org: "NISM"     },
];

export const SKILLS = [
  {
    icon: "⚡",
    title: "Languages",
    chips: ["C#", "JavaScript", "Java", "SQL", "TypeScript"],
    bars: [
      { label: "C#",         pct: 90 },
      { label: "JavaScript", pct: 80 },
      { label: "Java",       pct: 65 },
    ],
  },
  {
    icon: "🔧",
    title: "Frameworks",
    chips: ["ASP.NET Core MVC", "Entity Framework", "ReactJS", "WinForms", "Socket.IO", "REST APIs"],
    bars: [
      { label: "ASP.NET Core", pct: 88 },
      { label: "ReactJS",      pct: 78 },
      { label: "Socket.IO",    pct: 70 },
    ],
  },
  {
    icon: "🗄️",
    title: "Data & DevOps",
    chips: ["MS SQL Server", "MongoDB", "Git / GitHub", "SVN", "EF Core Migrations"],
    bars: [
      { label: "MS SQL Server", pct: 85 },
      { label: "MongoDB",       pct: 72 },
      { label: "Git",           pct: 82 },
    ],
  },
  {
    icon: "🧠",
    title: "Principles",
    chips: ["SOLID", "Agile / Scrum", "Multi-threading", "Clean Code", "Code-First EF", "Concurrency"],
    bars: [
      { label: "SOLID",          pct: 83 },
      { label: "Multi-threading", pct: 76 },
      { label: "Agile",          pct: 80 },
    ],
  },
];

export const PROJECTS = [
  {
    num: "01 — ASP.NET Core",
    xl: true,
    title: "Database-Driven Blogging Platform",
    desc: "Full-featured blog using ASP.NET Core MVC (.NET 9) with EF Core and SQL Server. Microsoft Identity auth, role-based CRUD, AJAX comments, rich-text editing, category filtering, and image uploads.",
    tags: ["ASP.NET Core 9", "EF Core", "SQL Server", "Identity", "Bootstrap", "AJAX"],
    href: "https://github.com/Rohit-Baranwal/BlogFeed",
  },
  {
    num: "02 — .NET MVC",
    xl: false,
    title: "Supermarket Management System",
    desc: "Retail management system with role-based auth across admin, cashier, and manager levels, real-time dashboards, and dual-layer validation for pricing and inventory.",
    tags: ["ASP.NET MVC", "SQL Server", "Role Auth", "Bootstrap", "Reporting"],
    href: "https://github.com/Rohit-Baranwal/Supermarket-Management-System",
  },
  {
    num: "03 — MERN Stack",
    xl: false,
    title: "Real-Time Chat Application",
    desc: "Full-stack real-time chat with Socket.IO, typing indicators, read receipts, JWT auth, and MongoDB with Mongoose for high-performance schema-based data modeling.",
    tags: ["React", "Node.js", "MongoDB", "Socket.IO", "JWT", "Express"],
    href: "https://github.com/Rohit-Baranwal/Chit-Chat-Chew",
  },
];

export const CONTACT_LINKS = [
  { icon: "📧", lbl: "Email",    val: "rohit_baranwal@outlook.com",       href: "mailto:rohit_baranwal@outlook.com",        external: false },
  { icon: "📱", lbl: "Phone",    val: "+91 90762 65887",                  href: "tel:+919076265887",                        external: false },
  { icon: "💼", lbl: "LinkedIn", val: "linkedin.com/in/rohitbaranwal7",   href: "https://linkedin.com/in/rohitbaranwal7",   external: true  },
  { icon: "🐙", lbl: "GitHub",   val: "github.com/Rohit-Baranwal",        href: "https://github.com/Rohit-Baranwal",        external: true  },
];

export const EXP_TAGS = [
  "C#", "ASP.NET Core MVC", "Entity Framework", "REST APIs",
  "WinForms", "SQL Server", "Multi-threading", "SOLID", "Git", "SVN",
];
