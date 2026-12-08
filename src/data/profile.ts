export type SkillTier = "experience" | "familiar" | "learning";

export interface SkillItem {
  id: string;
  name: string;
  category: "Languages" | "Frontend & App" | "Tooling" | "AI & ML";
  tier: SkillTier;
  summary: string;
}

export interface ProfessionalSkill {
  id: string;
  name: string;
  domain: "Finance & Admin" | "Communication" | "Operations";
  summary: string;
}

export type ProjectDomain = "all" | "ai-agents" | "web-commerce" | "mobile-systems";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  domain: Exclude<ProjectDomain, "all">;
  featured?: boolean;
  status: "Built" | "Live Deployment" | "Active Research" | "Concept Draft";
  category: string;
  tagline: string;
  overview: string;
  role: string;
  timeline: string;
  stack: string[];
  highlights: string[];
  repoUrl: string;
  liveUrl: string;
}

export interface ExperiencePillar {
  code: string;
  title: string;
  summary: string;
}

export const PROFILE = {
  personal: {
    firstName: "Siddhant",
    lastName: "Shrivastava",
    fullName: "Siddhant Shrivastava",
    headline: "B.Tech CSE (AI & ML) Student · AI Systems & Business Operations",
    heroLead:
      "Pursuing Computer Science & Artificial Intelligence at Mirai School of Technology—building multi-agent systems, cross-platform Flutter apps, and Next.js products, backed by two years of real accountancy and business administration experience.",
    heroSubline:
      "Built for teams that value both hands-on technical execution and dependable commercial accountability.",
    location: "India",
    isLocationPlaceholder: false,
    availabilityBadge: "Open to Technical & Non-Technical Roles",
    /**
     * Drop your signed PDF into `/public/Siddhant-Shrivastava-Resume.pdf`
     * and set `resumePdfUrl: "/Siddhant-Shrivastava-Resume.pdf"` for direct download.
     * While empty, the Resume button opens the built-in Printable A4 CV view.
     */
    resumePdfUrl: "",
  },

  contact: {
    email: "siddhant9514@gmail.com",
    emailPlaceholder: "siddhant9514@gmail.com",
    githubUrl: "https://github.com/siddhant-dev10",
    githubHandle: "github.com/siddhant-dev10",
    linkedinUrl: "https://www.linkedin.com/in/siddhant-shrivastava-720153304",
    linkedinHandle: "linkedin.com/in/siddhant-shrivastava-720153304",
    instagramUrl: "https://www.instagram.com/sidh.shrvss/",
    instagramHandle: "@sidh.shrvss",
    preferredRoles: [
      "AI & Software Engineering",
      "Frontend / Full-Stack & Flutter",
      "Business & Operations",
      "Product / Generalist Roles",
    ],
  },

  about: {
    eyebrow: "01 / Perspective",
    title: "Dual fluency across software systems and commercial operations.",
    narrative: [
      "I am a B.Tech CSE (AI & ML) student at Mirai School of Technology combining active engineering builds—across multi-agent orchestration, visual privacy intelligence, multilingual RAG, and full-stack web and Flutter apps—with two years of practical accountancy and business administration experience.",
      "Handling real-world bills, invoices, quotations, documentation, and financial coordination built habits of precision, calm communication, and ownership under deadlines—strengths that directly elevate how I engineer software and collaborate across technical and non-technical teams.",
    ],
    rolePerspectives: {
      technical: {
        label: "For Technical Roles",
        summary:
          "Ships end-to-end prototypes and system architectures across Python AI backends, Next.js/TypeScript interfaces, and cross-platform Flutter applications.",
        focusPoints: [
          "AI systems & agent engineering across Gemini Vision, FastEmbed RAG, and multi-agent orchestration",
          "Modern web & mobile delivery using React, Next.js, TypeScript, Flutter, Dart, and SQLite/Supabase",
          "Foundational CS grounding in C++, Python, Git/GitHub workflows, and containerized runners",
        ],
      },
      nonTechnical: {
        label: "For Business & Operations Roles",
        summary:
          "Immediate commercial readiness backed by two years managing real financial documentation, billing cycles, and cross-party coordination.",
        focusPoints: [
          "Hands-on execution across bills, client invoices, quotations, and structured audit-ready records",
          "Clear written and verbal communication bridging technical builders, vendors, and stakeholders",
          "Operational adaptability—comfortable translating complex requirements into orderly workflows",
        ],
      },
    },
    strengths: [
      {
        title: "Business Experience",
        detail:
          "Two years managing commercial workflows—bills, invoices, quotations, and day-to-day administrative accuracy.",
      },
      {
        title: "Communication",
        detail:
          "Translates clearly between engineering teams, non-technical stakeholders, and structured documentation.",
      },
      {
        title: "Adaptability",
        detail:
          "Moves fluidly across Python AI agents, Flutter apps, web storefronts, and financial administration.",
      },
      {
        title: "Problem-Solving",
        detail:
          "Decomposes ambiguous system bugs, architectural trade-offs, and ledger discrepancies into clear steps.",
      },
    ],
  },

  experience: {
    eyebrow: "02 / Commercial Experience",
    yearsLabel: "2 Years",
    role: "Accountancy & Business Administration",
    organization: "[Employer / Organization Name — Placeholder]",
    isOrganizationPlaceholder: true,
    period: "[Start Date – End Date — Placeholder]",
    isPeriodPlaceholder: true,
    location: "[Location / Mode — Placeholder]",
    isLocationPlaceholder: true,
    intro:
      "Two years of direct responsibility across commercial documentation, financial records, and administrative coordination—establishing high precision under real operational timelines.",
    pillars: [
      {
        code: "FIN-01",
        title: "Bills & Payables Handling",
        summary:
          "Reviewing, verifying, and organizing operational bills and supporting entries with consistent attention to accuracy and record completeness.",
      },
      {
        code: "FIN-02",
        title: "Invoices & Quotations",
        summary:
          "Drafting and maintaining structured client quotations and invoices aligned with business specifications and documentation timelines.",
      },
      {
        code: "DOC-03",
        title: "Documentation & Records",
        summary:
          "Structuring financial and administrative files so correspondence, approvals, and reference histories remain clear and easy to retrieve.",
      },
      {
        code: "OPS-04",
        title: "Financial Coordination",
        summary:
          "Coordinating routine financial follow-ups, clarifications, and administrative alignment across internal stakeholders and external parties.",
      },
    ] as ExperiencePillar[],
  },

  education: {
    eyebrow: "03 / Education",
    institution: "Mirai School of Technology",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    specialization: "Artificial Intelligence & Machine Learning (AI & ML)",
    timeline: "[Batch / Expected Graduation Year — Placeholder]",
    isTimelinePlaceholder: true,
    location: "[Campus Location — Placeholder]",
    isLocationPlaceholder: true,
    gradeNote: "[Optional GPA / Academic Note — Placeholder]",
    isGradePlaceholder: true,
    focusAreas: [
      "Artificial Intelligence, Multi-Agent Systems & Machine Learning Foundations",
      "Data Structures, Algorithms & Problem-Solving (C++ / Python)",
      "Full-Stack Web & Cross-Platform Mobile Engineering",
    ],
  },

  skills: {
    eyebrow: "04 / Capabilities & Stack",
    title: "Honest distinction between hands-on builds, working familiarity, and active learning.",
    tierNote:
      "Categorized from verified GitHub project builds alongside ongoing B.Tech CSE (AI & ML) study; tiers remain configurable in src/data/profile.ts.",
    tierDefinitions: {
      experience: {
        label: "Applied Experience",
        description: "Used directly across multi-file shipped and open-source project builds.",
      },
      familiar: {
        label: "Working Familiarity",
        description: "Used confidently in coursework, integrations, and specialized product layers.",
      },
      learning: {
        label: "Active Learning",
        description: "Actively deepening core theory and advanced workflows through AI/ML coursework & research.",
      },
    },
    technicalStack: [
      {
        id: "python",
        name: "Python",
        category: "Languages",
        tier: "experience",
        summary: "Backend APIs (FastAPI), multi-agent orchestration (MindHive), and RAG pipelines (Timbre).",
      },
      {
        id: "html",
        name: "HTML",
        category: "Frontend & App",
        tier: "experience",
        summary: "Semantic document structure, accessible landmarks, and foundational web pages (Aether Storefront).",
      },
      {
        id: "css",
        name: "CSS",
        category: "Frontend & App",
        tier: "experience",
        summary: "Responsive layout architecture, Tailwind CSS v4, custom properties, and motion styling.",
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "Languages",
        tier: "experience",
        summary: "Interactive client state, DOM workflows, and modern TypeScript/React web ecosystems.",
      },
      {
        id: "react",
        name: "React",
        category: "Frontend & App",
        tier: "experience",
        summary: "Component systems, context engines, and interactive dashboards across Rove, AURAÉ, and Study Sync.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        category: "Frontend & App",
        tier: "experience",
        summary: "App Router applications, dynamic routes, and API checkout integrations (Rove, AURAÉ).",
      },
      {
        id: "flutter",
        name: "Flutter",
        category: "Frontend & App",
        tier: "experience",
        summary: "Cross-platform mobile, desktop, and web builds with Riverpod and Drift/SQLite (Zenith, ShivamOS).",
      },
      {
        id: "git",
        name: "Git",
        category: "Tooling",
        tier: "experience",
        summary: "Branching, iterative commits, and multi-project version tracking across active repositories.",
      },
      {
        id: "github",
        name: "GitHub",
        category: "Tooling",
        tier: "experience",
        summary: "Repository management, documentation workflows, and automated GitHub Pages deployment (Zenith).",
      },
      {
        id: "cpp",
        name: "C++",
        category: "Languages",
        tier: "familiar",
        summary: "Core computer science fundamentals, data structures, algorithms, and systems problem-solving.",
      },
      {
        id: "aiml-applied",
        name: "AI / ML Tools & Agents",
        category: "AI & ML",
        tier: "familiar",
        summary: "Applied Gemini Vision, FastEmbed RAG, and multi-agent workflows across Zenith, Timbre, and MindHive.",
      },
      {
        id: "aiml-core",
        name: "Core ML & Deep Learning",
        category: "AI & ML",
        tier: "learning",
        summary: "Deepening mathematical ML foundations, neural architectures, and Project Jiya research in B.Tech CSE (AI & ML).",
      },
    ] as SkillItem[],
    professionalSkills: [
      {
        id: "accountancy",
        name: "Accountancy Fundamentals",
        domain: "Finance & Admin",
        summary: "Two years maintaining orderly financial records, ledgers, and verification routines.",
      },
      {
        id: "billing",
        name: "Bills, Invoices & Quotations",
        domain: "Finance & Admin",
        summary: "Preparing, checking, and organizing commercial billing documents accurately.",
      },
      {
        id: "documentation",
        name: "Business Documentation",
        domain: "Operations",
        summary: "Structured writing, architectural specs, and clear administrative documentation trails.",
      },
      {
        id: "coordination",
        name: "Financial Coordination",
        domain: "Operations",
        summary: "Aligning stakeholders on payment schedules, clarifications, and documentation status.",
      },
      {
        id: "communication",
        name: "Stakeholder Communication",
        domain: "Communication",
        summary: "Clear, concise updates tailored for both technical contributors and non-technical teams.",
      },
      {
        id: "problem-solving",
        name: "Analytical Problem-Solving",
        domain: "Operations",
        summary: "Structured root-cause thinking applied equally to software systems and business workflows.",
      },
    ] as ProfessionalSkill[],
  },

  projects: {
    eyebrow: "05 / Selected Work",
    title: "Projects & Applied Systems",
    subtitle:
      "Curated directly from my GitHub repositories and active research—highlighting AI systems, cross-platform apps, and web interfaces while omitting coursework and fork exercises.",
    items: [
      {
        id: "zenith",
        index: "01",
        title: "Zenith",
        subtitle: "Visual OPSEC Engine",
        domain: "ai-agents",
        featured: true,
        status: "Live Deployment",
        category: "Visual OPSEC & AI Security",
        tagline:
          "Two-tier adversarial privacy analyzer pairing Gemini Vision with deterministic mathematical risk calculus and spatial IoU deduplication.",
        overview:
          "Zenith identifies, explains, and mitigates operational security (OPSEC) privacy leaks before photographs are shared online. It pairs a cross-platform Flutter client (Web live deployment & Android APK build) with a standalone Dart REST API server for multimodal vision analysis and structured risk scoring.",
        role: "Creator & Systems Developer",
        timeline: "Oct 2026",
        stack: ["Flutter", "Dart", "Gemini Vision", "Dart REST API", "Docker", "GitHub Pages"],
        highlights: [
          "Live Flutter Web application published via GitHub Actions alongside a downloadable Android release APK",
          "Standalone Dart backend service (bin/zenith_server.dart) with Docker & Render deployment support",
          "Includes structured evaluation dataset (data/test_cases.json) and spatial IoU deduplication logic",
        ],
        repoUrl: "https://github.com/siddhant-dev10/Zenith",
        liveUrl: "https://siddhant-dev10.github.io/Zenith/",
      },
      {
        id: "mindhive",
        index: "02",
        title: "MindHive",
        subtitle: "AgentHive V2 Command Centre",
        domain: "ai-agents",
        featured: true,
        status: "Built",
        category: "Multi-Agent Systems",
        tagline:
          "Discord-first engineering command centre orchestrating multi-agent collaboration over Switch SSE with SHA-256 owner approval gates and isolated execution.",
        overview:
          "MindHive transforms project briefs into traceable runtime records, Switch-room multi-agent discussions, owner-reviewed task proposals, and isolated non-root container execution. Designed around strict provenance and human-in-the-loop cryptographic approval.",
        role: "Systems & Backend Developer",
        timeline: "Nov 2026",
        stack: ["Python", "FastAPI", "discord.py", "google-genai", "Switch SSE", "Docker", "pytest"],
        highlights: [
          "Nine Discord slash commands (/newproject, /project, /analyse, /discuss, /assign, /approve, /reject, /status, /report)",
          "SHA-256 task approval locks ensuring post-approval tampering invalidates execution",
          "Hardened non-root container task runner (--network=none, --read-only, --cap-drop=ALL) and pytest suite",
        ],
        repoUrl: "https://github.com/siddhant-dev10/Mindhive",
        liveUrl: "",
      },
      {
        id: "timbre",
        index: "03",
        title: "Timbre",
        subtitle: "Multilingual Civic AI",
        domain: "ai-agents",
        featured: true,
        status: "Built",
        category: "Civic AI & Retrieval",
        tagline:
          "WhatsApp-first AI civic assistance platform helping Indian citizens navigate government welfare schemes, eligibility, and documents in Hindi, Hinglish, and English.",
        overview:
          "Timbre lowers barriers to public welfare discovery via natural conversational guidance over WhatsApp. It combines multilingual retrieval-augmented grounding with strict webhook security and privacy-conscious SQLite session handling.",
        role: "Architect & Full-Stack Builder",
        timeline: "Oct 2026",
        stack: ["Python", "FastAPI", "FastEmbed RAG", "SQLite", "WhatsApp Cloud API"],
        highlights: [
          "Supports natural Hindi, Hinglish, and English queries with statutory portal citations and clarifying prompts",
          "HMAC-SHA256 webhook signature validation, replay deduplication, and phone-number privacy masking",
          "Modular messaging provider abstraction separating Meta Cloud API and OpenWA gateways",
        ],
        repoUrl: "https://github.com/siddhant-dev10/Timbre",
        liveUrl: "",
      },
      {
        id: "rove",
        index: "04",
        title: "Rove",
        subtitle: "AI Travel Operating System",
        domain: "web-commerce",
        featured: true,
        status: "Live Deployment",
        category: "Full-Stack Product & Travel OS",
        tagline:
          "Interactive travel planning workspace unifying Trip DNA profiling, anchor-locked itinerary optimization, spatial mapping, and What-If budget simulation.",
        overview:
          "Rove replaces fragmented booking tabs and spreadsheets with a unified travel operating system. Travelers can lock key anchors (flights, stays, reservations) while dynamically re-optimizing unlocked itinerary segments and tracking every rupee transparently.",
        role: "Frontend & Product Architect",
        timeline: "Oct 2026",
        stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "MongoDB"],
        highlights: [
          "Anchor Locks & Dynamic Re-Optimization preserving confirmed bookings when schedules or budgets shift",
          "Centralized RoveContext state engine coordinating itinerary, interactive map, budget intelligence, wallet, and chat",
          "Built across 25+ interactive React components with strict TypeScript domain models",
        ],
        repoUrl: "https://github.com/siddhant-dev10/rove",
        liveUrl: "https://siddhant-dev10.github.io/rove/",
      },
      {
        id: "jiya",
        index: "05",
        title: "Project Jiya",
        subtitle: "Active AI Companion Research",
        domain: "ai-agents",
        status: "Active Research",
        category: "Multimodal AI Research",
        tagline:
          "Ongoing systems research exploring a multimodal AI companion architecture focused on persistent context, natural interaction, and tool-grounded reasoning.",
        overview:
          "Featured as my active flagship research focus—investigating how conversational AI systems maintain coherent long-horizon memory, grounded tool usage, and natural multimodal interaction patterns without losing reliability.",
        role: "Lead Researcher & Builder",
        timeline: "Ongoing",
        stack: ["Python", "AI Agents", "Persistent Context", "Multimodal Tooling"],
        highlights: [
          "Investigating context retention and tool-grounded reasoning loops for companion workflows",
          "Active development & architecture iteration (public repository pending release)",
        ],
        repoUrl: "",
        liveUrl: "",
      },
      {
        id: "shivamos",
        index: "06",
        title: "ShivamOS",
        subtitle: "Hotel Management & Billing System",
        domain: "mobile-systems",
        status: "Built",
        category: "Business Operations & Flutter",
        tagline:
          "Offline-first hospitality operations and billing platform built for Hotel New Shivam Inn with local SQLite persistence, Supabase sync, and PDF printing.",
        overview:
          "A practical business operations system bridging my accountancy background with cross-platform engineering—combining local offline reliability via Drift (SQLite), cloud synchronization through Supabase, and built-in PDF invoice/document generation.",
        role: "Full-Stack Mobile & Systems Developer",
        timeline: "Oct 2026",
        stack: ["Flutter", "Dart", "Riverpod", "GoRouter", "Drift (SQLite)", "Supabase", "PDF Printing"],
        highlights: [
          "Offline-first local SQLite database architecture backed by Drift and Supabase cloud sync",
          "Integrated PDF generation and receipt/document printing alongside encrypted local key storage",
          "Multi-platform Flutter target configuration across Android, desktop, and web",
        ],
        repoUrl: "https://github.com/siddhant-dev10/ShivamOS",
        liveUrl: "",
      },
      {
        id: "aurae",
        index: "07",
        title: "AURAÉ",
        subtitle: "Cosmetics Storefront",
        domain: "web-commerce",
        status: "Live Deployment",
        category: "E-Commerce & Interactive 3D Web",
        tagline:
          "Dark-mode single-brand cosmetics storefront pairing a React Three Fiber 3D particle scene, GSAP scroll reveals, and Stripe/UPI/COD checkout.",
        overview:
          "A luxury digital storefront built with Next.js 15 App Router and React 19, emphasizing atmospheric 3D visuals, tactile micro-interactions, INR commerce flows, and full SEO/accessibility polish.",
        role: "Design & Full-Stack Developer",
        timeline: "Oct 2026",
        stack: ["Next.js 15", "React 19", "TypeScript", "Three.js / R3F", "GSAP", "Lenis", "Stripe"],
        highlights: [
          "Interactive 3D hero orb and particle scene powered by React Three Fiber and Three.js",
          "Filterable product catalog, dynamic /product/[slug] pages, and persisted wishlist & shopping bag",
          "INR pricing, COD support, and Stripe Checkout API route (/api/checkout)",
        ],
        repoUrl: "https://github.com/siddhant-dev10/female-cosmetics",
        liveUrl: "https://siddhant-dev10.github.io/female-cosmetics/",
      },
      {
        id: "study-sync",
        index: "08",
        title: "Study Sync",
        subtitle: "Academic Collaboration Platform",
        domain: "web-commerce",
        status: "Built",
        category: "EdTech Web Application",
        tagline:
          "Multi-role academic workspace connecting students, parents, and teachers with lecture tracking, notes, AI study explanations, and analytics.",
        overview:
          "Study Sync structures academic workflows across three distinct stakeholder portals—helping students organize lectures and notes, parents follow summaries and progress, and teachers manage lecture records and assignments.",
        role: "Frontend & Platform Developer",
        timeline: "Sep 2026",
        stack: ["TypeScript", "React 19", "TanStack Start & Router", "Supabase", "Tailwind CSS v4", "Recharts"],
        highlights: [
          "Dedicated functional flows for Student, Parent, and Teacher portals with progress analytics",
          "Built with TanStack Router/Start, React Query, Radix UI primitives, and Zod schema validation",
        ],
        repoUrl: "https://github.com/siddhant-dev10/study-sync-platform",
        liveUrl: "",
      },
      {
        id: "aether-storefront",
        index: "09",
        title: "Aether Storefront",
        subtitle: "Vanilla Web E-Commerce UI",
        domain: "web-commerce",
        status: "Live Deployment",
        category: "Foundational Web Engineering",
        tagline:
          "Responsive futuristic e-commerce storefront crafted purely with semantic HTML, modern CSS layouts, and vanilla JavaScript.",
        overview:
          "An early zero-framework storefront project built directly on core browser standards—demonstrating responsive CSS grid architecture, clean visual hierarchy, and DOM interactivity without external UI libraries.",
        role: "Frontend Developer",
        timeline: "Aug 2026",
        stack: ["HTML", "CSS", "JavaScript"],
        highlights: [
          "Pure browser-native implementation (HTML, CSS, JavaScript) with zero framework overhead",
        ],
        repoUrl: "https://github.com/siddhant-dev10/aether-storefront",
        liveUrl: "https://siddhant-dev10.github.io/aether-storefront/",
      },
      {
        id: "bugtrace",
        index: "10",
        title: "BugTrace",
        subtitle: "AI Debugging Agent Concept",
        domain: "ai-agents",
        status: "Concept Draft",
        category: "Developer Tooling Concept",
        tagline:
          "Concept specification for an AI debugging agent designed to turn vague bug reports into reproducible investigations and automated regression tests.",
        overview:
          "Early-stage concept repository outlining an automated debugging investigation workflow that bridges the gap between incomplete bug reports, browser behavior inspection, and reproducible test generation. Currently documented as a README vision draft.",
        role: "Concept Author",
        timeline: "Nov 2026",
        stack: ["AI Agents", "Automated Testing", "Concept Spec"],
        highlights: [
          "Repository currently contains the initial problem statement and vision README (pre-implementation)",
        ],
        repoUrl: "https://github.com/siddhant-dev10/BugTrace",
        liveUrl: "",
      },
    ] as ProjectItem[],
  },
} as const;
