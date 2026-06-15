const projects = [
  {
    id: "pharmatrack",
    title: "PharmaTrack",
    icon: "local_pharmacy",
    description: "Full-stack pharmacy management system with a Spring Boot REST API backend and a React frontend. Handles inventory, prescriptions, and pharmacy operations.",
    tags: ["java", "springboot", "react"],
    cols: 8,
    link: "https://github.com/loftyyyy/PharmaTrack",
    demoLink: null,
    role: "Full-Stack Developer",
    status: "Completed",
    highlights: [
      "Designed multi-role RBAC (pharmacist, admin, manager) with Spring Security",
      "Built inventory tracking with low-stock alerting and audit trail logging",
      "JWT auth with Redis-backed token blocklisting and refresh token rotation",
      "REST API consumed by a React frontend with protected route guards",
    ],
    metric: null,
    longDesc: "A pharmacy management system built with Spring Boot and React. Implements role-based access control, real-time inventory tracking with alert thresholds, and a full audit trail for controlled substance dispensing. Designed with a service-layer architecture separating domain logic from persistence.",
  },
  {
    id: "lsrs",
    title: "LSRS",
    icon: "storefront",
    description: "Full-stack gown and suit rental management system with deposit/rental invoice workflows, status transitions, and late fee reconciliation.",
    tags: ["laravel", "php", "tailwind"],
    cols: 4,
    link: "https://lsrs-2a3261dcc58d.herokuapp.com/",
    demoLink: "https://lsrs-2a3261dcc58d.herokuapp.com/",
    role: "Full-Stack Developer",
    status: "Completed",
    highlights: [
      "Engineered reservation lifecycle state machine: Pending \u2192 Confirmed \u2192 Active \u2192 Completed \u2192 Returned",
      "Separated deposit and invoice flows with inventory variant pricing as single source of truth",
      "Wrote PHPUnit feature tests covering reservation, return, and conflict detection flows",
    ],
    metric: null,
    longDesc: "A Laravel-based rental management system for a gown and suit shop. Built a full reservation lifecycle with conflict detection, variant-based pricing (size, color, package), deposit vs. invoice separation, and a Blade/Tailwind admin dashboard. Covered with PHPUnit feature tests.",
  },
  {
    id: "malvote",
    title: "MalVote",
    icon: "security",
    description: "Android APK malware classifier using a soft voting ensemble (Random Forest, Extra Trees, XGBoost, LightGBM) achieving 96.05% accuracy across 5 threat classes. Features a FastAPI backend with real-time SSE log streaming and a React dashboard for drag-and-drop APK analysis.",
    tags: ["python", "fastapi", "react", "ml"],
    cols: 4,
    link: "https://github.com/loftyyyy/MalwareClassification.streamlit",
    demoLink: "https://malwareclassification-streamlit.onrender.com/",
    role: "ML Engineer & Backend Developer",
    status: "Completed",
    highlights: [
      "Corrected data leakage in baseline (ROA before split \u2192 after split), improving result validity from ~99.8% to honest ~95.7%",
      "Ensemble: LightGBM feature selection \u2192 Optuna-tuned LightGBM + XGBoost stacking",
      "Replaced Streamlit prototype with a FastAPI + React dashboard for model inference",
    ],
    metric: "96.05% accuracy",
    longDesc: "Research-grade Android malware classifier trained on the CICMalDroid2020 dataset, benchmarked against Ansori et al. (94.57% baseline). Identified and corrected data leakage in the baseline pipeline. Final model uses LightGBM split-gain feature selection, Optuna hyperparameter tuning, and XGBoost stacking. Served via a FastAPI inference API with a React dashboard.",
  },
  {
    id: "19wpm",
    title: "19wpm",
    icon: "keyboard",
    description: "Full-stack typing test application with a Spring Boot backend featuring JWT authentication, OAuth2 social login, Redis-based token blocklisting, and Bucket4j rate limiting. React frontend with TypeScript.",
    tags: ["java", "springboot", "react", "typescript"],
    cols: 8,
    link: "https://github.com/loftyyyy/19wpm",
    demoLink: "https://19wpm.vercel.app/",
    role: "Full-Stack Developer",
    status: "Active",
    highlights: [
      "JWT auth with Redis-backed token blocklisting and refresh token rotation",
      "OAuth2 via GitHub and Google; rate limiting with Bucket4j and Caffeine",
      "Word difficulty tiers generated via wordfreq pipeline (Easy / Medium / Hard / Expert, ~14K words)",
    ],
    metric: "< 100ms on all typed endpoints",
    longDesc: "A Monkeytype-inspired typing test built with Spring Boot and React/TypeScript. Implements stateless JWT auth with Redis token blocklisting, OAuth2 via GitHub/Google, per-user rate limiting, and a word difficulty pipeline using Python's wordfreq library. Features WPM burst charting, typing replay, and a results dashboard backed by PostgreSQL with Flyway migrations.",
  },
];

const skills = {
  categories: [
    {
      name: "Languages",
      items: ["Java", "PHP", "Python", "Go"],
    },
    {
      name: "Tools &amp; Frameworks",
      items: ["Vim", "PostgreSQL", "Redis", "Git", "GitHub", "SpringBoot", "Laravel", "Tailwind" ],
    },
    {
      name: "Concepts",
      items: ["Dist Systems", "Sys Design", "Concurrency", "Algorithms", "Authentication and Authorization", "Caching"],
    },
  ],
};

const certifications = [
  {
    title: "IT Specialist - Cybersecurity",
    issuer: "Certiport, a Pearson VUE business",
    year: 2025,
    link: "https://www.credly.com/badges/d3b6d6ce-0b85-49cf-bd5e-19d04fddbaaf"
  },
  {
    title: "IT Specialist - Databases",
    issuer: "Certiport, a Pearson VUE business",
    year: 2025,
    link: "https://www.credly.com/badges/3f14ab8f-b869-40cf-b693-2f3dba86d821"
  },
  {
    title: "GitHub Foundations",
    issuer: "GitHub",
    year: 2025,
    link: "https://www.credly.com/badges/ddf5cbea-5832-42af-8e2c-2e1d428f6de2"
  },
  {
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    year: 2025,
    link: "https://www.credly.com/badges/769ae05b-6638-4e56-b58b-1b73a42e7c10"
  },
  {
    title: "Cloud Computing Fundamentals",
    issuer: "IBM SkillsBuild",
    year: 2026,
    link: "https://www.credly.com/badges/19b4ab69-3aa1-4b18-b487-e4c7161adef5"
  },
  {
    title: "AI Fundamentals: Language and Vision in AI",
    issuer: "IBM SkillsBuild",
    year: 2026,
    link: "https://www.credly.com/badges/86e0b3a1-0ea4-4112-8c1a-3637403b68e1"
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    year: 2025,
    link: "https://www.credly.com/badges/49584a9b-0b00-4a98-bf19-f29a35532507",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    const statusClass = (s) => s.toLowerCase().replace(/\s+/g, "-");
    projectsGrid.innerHTML = projects
      .map(
        (p) => `
      <div class="md:col-span-${p.cols} group bg-surface-container-high${p.cols === 8 ? " border-l-4 border-primary" : ""} hover:border-secondary transition-all duration-300 rounded-lg${p.cols === 8 ? " overflow-hidden" : ""}">
        <div class="p-8">
          <div class="flex justify-between items-start mb-2">
            <h3 class="font-h2 text-h2 text-on-background">${p.title}</h3>
            <div class="flex items-center gap-3 flex-shrink-0">
              <span class="status-pill status-pill--${statusClass(p.status)}">${p.status}</span>
              <a target="_blank" href="${p.link}" class="material-symbols-outlined text-outline group-hover:text-primary transition-colors" data-icon="${p.icon}">${p.icon}</a>
            </div>
          </div>
          <p class="role-label mb-6">${p.role}</p>
          <p class="font-code text-body-md text-on-surface-variant mb-4">${p.description}</p>
          <ul class="highlight-list">
            ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
          ${p.metric ? `<div class="mt-4 mb-4"><span class="metric-pill">${p.metric}</span></div>` : ""}
          <div class="flex flex-wrap gap-2">
            ${p.tags.map((t) => `<span class="px-2 py-1 bg-surface text-tertiary font-code text-[11px] border border-tertiary/20">&lt;${t} /&gt;</span>`).join("")}
          </div>
          <hr class="card-divider" />
          <div class="flex flex-wrap gap-6">
            <a target="_blank" href="${p.link}" class="card-link">
              ↗ VIEW PROJECT
            </a>
            ${p.demoLink ? `<a target="_blank" href="${p.demoLink}" class="card-link">↗ LIVE DEMO</a>` : ""}
          </div>
        </div>
      </div>`
      )
      .join("");
  }

  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = skills.categories
      .map(
        (c) => `
      <div class="space-y-6">
        <h4 class="font-code text-primary uppercase text-sm font-bold border-b border-outline-variant pb-2">${c.name}</h4>
        <div class="flex flex-wrap gap-3">
          ${c.items.map((s) => `<span class="font-code text-body-md border border-primary/40 px-3 py-1">${s}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  const certsGrid = document.getElementById("certifications-grid");
  if (certsGrid) {
    certsGrid.innerHTML = certifications
      .map(
        (c) => `
      <div class="group bg-surface-container-high border-l-4 border-primary hover:border-secondary transition-all duration-300 rounded-lg p-8">
        <div class="flex justify-between items-start">
          <div class="space-y-2">
            <h3 class="font-h2 text-2xl text-on-background">${c.title}</h3>
            <p class="font-code text-sm text-on-surface-variant">${c.issuer} &mdash; ${c.year}</p>
          </div>
          <a class="text-secondary hover:scale-110 transition-transform" target="_blank" href="${c.link}">
            <span class="material-symbols-outlined" data-icon="verified">verified</span>
          </a>
        </div>
      </div>`
      )
      .join("");
  }
});
