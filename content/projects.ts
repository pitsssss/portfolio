export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectLayout = "feature" | "split" | "confidential" | "backend" | "product" | "technical";

export type EngineeringContribution = {
  number: string;
  title: string;
  description: string;
};

export type Project = {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  projectType: string;
  role: string;
  description: string;
  featuredStatement: string;
  overview?: string[];
  challenge?: string;
  contributions?: EngineeringContribution[];
  contextNote?: string;
  engineeringHighlights: string[];
  technologies: string[];
  visibility: string;
  confidential: boolean;
  links: ProjectLink[];
  layout: ProjectLayout;
};

export const WORK = {
  eyebrow: "02 / Selected Work",
  headline: "Real systems. Real engineering decisions.",
  lead: "A selection of products and platforms I've helped design, build, and deliver — from complex backend workflows to user-facing digital experiences.",
  note: "Different projects. Different responsibilities. The same focus on thoughtful engineering.",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "syrtak",
    slug: "syrtak",
    number: "01",
    title: "SYRTAK",
    subtitle: "Digital Government & Driving License Management Platform",
    category: "Featured Project · End-to-End Software Engineering",
    projectType: "End-to-end software engineering graduation project",
    role: "End-to-End Software Engineering · Business Analysis · Requirements Engineering · System Analysis · Software Architecture · Database Design · Backend Engineering · Full-Stack Development · AI Agent Engineering · Quality Engineering · Deployment",
    featuredStatement:
      "From complex regulatory requirements to an integrated, secure, and AI-enabled digital licensing ecosystem.",
    description:
      "SYRTAK is a comprehensive digital government simulation engineered to transform complex driving-license procedures into a unified, intelligent, and digitally governed ecosystem.",
    overview: [
      "The platform manages the complete licensing lifecycle, connecting citizen services, administrative operations, document verification, electronic payments, examination scheduling, license issuance, renewals, replacements, fines, regulatory controls, and public license verification within a cohesive software architecture.",
      "I led the project's end-to-end engineering lifecycle, taking ownership of business analysis, requirements engineering, system architecture, database modeling, backend development, administrative dashboard engineering, AI agent development, quality assurance, system integration, and deployment.",
      "Beyond developing features, my responsibility was to translate complex regulatory procedures into enforceable business rules, controlled state transitions, secure transactional workflows, and maintainable software systems — ensuring consistency across users, services, permissions, and external integrations.",
    ],
    contributions: [
      {
        number: "01",
        title: "Business Analysis & Requirements Engineering",
        description:
          "Transformed complex administrative procedures into structured software requirements, business rules, use cases, UML models, system specifications, and technical implementation contracts.",
      },
      {
        number: "02",
        title: "Software Architecture & System Design",
        description:
          "Designed a modular, domain-oriented architecture with clearly defined business responsibilities, relational data models, controlled application states, reusable services, and integration boundaries.",
      },
      {
        number: "03",
        title: "Backend & API Engineering",
        description:
          "Engineered a comprehensive Laravel backend with RESTful APIs, domain services, business-rule enforcement, transaction-safe operations, asynchronous processing, secure document management, and Arabic/English localization.",
      },
      {
        number: "04",
        title: "Full-Stack Dashboard Engineering",
        description:
          "Designed and developed a complete Next.js administrative platform, enabling employees and administrators to manage applications, verify documents, record examinations, process licensing operations, and monitor operational reports through permission-aware interfaces.",
      },
      {
        number: "05",
        title: "Applied AI & Agentic Engineering",
        description:
          "Built a domain-specific transactional AI agent powered by Google Gemini, capable of understanding natural-language requests and Arabic dialects, maintaining conversational context, and orchestrating real business operations through controlled backend execution — with human-in-the-loop workflows, action proposals, eligibility verification, authorization checks, and secure execution.",
      },
      {
        number: "06",
        title: "Security, Reliability & Data Integrity",
        description:
          "Implemented secure authentication, role-based access control, resource ownership enforcement, audit trails, rate limiting, database transactions, concurrency control, and idempotent processing to protect sensitive operations and preserve system integrity.",
      },
      {
        number: "07",
        title: "System Integration & Delivery",
        description:
          "Integrated Stripe payments, Firebase push notifications, asynchronous jobs, and external AI services. Delivered API contracts, Postman collections, and backend integration support for the independently developed Flutter citizen application.",
      },
      {
        number: "08",
        title: "Quality Engineering & Deployment",
        description:
          "Validated the platform through extensive automated feature, integration, security, and authorization testing, alongside controlled performance benchmarking, query optimization, Docker packaging, and cloud deployment.",
      },
    ],
    contextNote:
      "An end-to-end software engineering graduation project designed to simulate complex digital government operations. Independently engineered as an academic platform, not an officially commissioned government system. The Flutter citizen application was developed by separate team members using the backend services and integration contracts I delivered.",
    engineeringHighlights: [
      "Business analysis, requirements engineering, and UML modeling",
      "Modular domain-oriented architecture and relational data design",
      "Laravel REST APIs with transaction-safe business-rule enforcement",
      "Next.js administrative dashboard with permission-aware workflows",
      "Gemini transactional AI agent with human-in-the-loop confirmation",
      "Sanctum authentication, RBAC, ownership checks, and audit trails",
      "Stripe, Firebase, async jobs, and Flutter integration contracts",
      "Automated testing, performance benchmarking, Docker, and cloud delivery",
    ],
    technologies: [
      "Laravel 12",
      "PHP",
      "MySQL",
      "Next.js",
      "React",
      "TypeScript",
      "REST APIs",
      "Laravel Sanctum",
      "RBAC",
      "Stripe",
      "Firebase",
      "Google Gemini",
      "PHPUnit",
      "Postman",
      "Docker",
      "CI/CD",
      "Railway",
      "Vercel",
      "UML",
    ],
    visibility: "Public engineering case study",
    confidential: false,
    links: [
      {
        label: "Explore the Engineering Case Study",
        href: "https://syrtak-engineering-case-study.vercel.app/en",
      },
    ],
    layout: "feature",
  },
  {
    id: "qasioun",
    slug: "qasioun-journey",
    number: "02",
    title: "Qasioun Journey",
    subtitle: "Tourism and investment platform",
    category: "Professional Frontend Engineering",
    projectType: "Professional team project",
    role: "Frontend Software Engineer",
    featuredStatement: "Building digital experiences for tourism and investment.",
    description:
      "Contributed to Qasioun Journey, a large digital platform for tourism and investment experiences. I developed and improved responsive interfaces, integrated backend services, and implemented user-facing workflows in React and Next.js. The work focused on usability, maintainable components, cross-device behavior, and clear interaction patterns inside a broader engineering team. I did not found the platform or own its backend.",
    engineeringHighlights: [
      "Responsive web interface development",
      "API-driven frontend workflows",
      "Reusable React component architecture",
      "User journeys and interactive features",
      "Arabic RTL improvements",
      "Performance and rendering considerations",
      "Collaboration with backend and product teams",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs"],
    visibility: "Public website",
    confidential: false,
    links: [{ label: "Visit Website", href: "https://qasiounjourney.com" }],
    layout: "split",
  },
  {
    id: "pms",
    slug: "procurement-management",
    number: "03",
    title: "Procurement Management System",
    subtitle: "Internal purchasing workflows",
    category: "Enterprise Software · Confidential Project",
    projectType: "Confidential client work",
    role: "System Analysis · UX Design · Frontend Engineering · API Integration",
    featuredStatement: "Turning procurement complexity into structured workflows.",
    description:
      "Worked on an internal procurement platform for organizing purchasing processes and improving operational visibility. I analyzed the business requirements and workflows, designed the user experience, built the Next.js frontend, and integrated it with backend services. The Laravel backend was implemented by another engineer.",
    engineeringHighlights: [
      "Business and system requirements analysis",
      "Workflow and user journey design",
      "UX architecture and interface design",
      "Next.js frontend development",
      "REST API integration",
      "Complex forms and administrative interfaces",
      "Coordination with backend development",
    ],
    technologies: ["Next.js", "React", "TypeScript", "REST APIs"],
    visibility: "Confidential client work",
    confidential: true,
    links: [],
    layout: "confidential",
  },
  {
    id: "fatleh",
    slug: "fatleh",
    number: "04",
    title: "FATLEH",
    subtitle: "Smart Tourism Application",
    category: "Backend Engineering · Integrations",
    projectType: "Application backend",
    role: "Backend Software Engineer",
    featuredStatement: "Connecting travel workflows through one backend.",
    description:
      "Engineered the backend for a tourism application covering travel operations, booking workflows, payments, and notifications. I built Laravel REST APIs and database structures for a Flutter client, and connected application logic with third-party travel and payment services. The work included authentication, validation, API design, administrative operations, and external-service integration.",
    engineeringHighlights: [
      "Laravel backend architecture",
      "REST APIs for Flutter integration",
      "Relational database design",
      "Authentication and authorization",
      "Amadeus travel API integration",
      "Stripe payment integration",
      "Firebase notifications",
      "Query and data-access optimization",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "REST APIs", "Amadeus API", "Stripe", "Firebase"],
    visibility: "No public link",
    confidential: false,
    links: [],
    layout: "backend",
  },
  {
    id: "syria-explorer",
    slug: "syria-explorer",
    number: "05",
    title: "Syria Explorer",
    subtitle: "A public tourism prototype",
    category: "Founder-Led Digital Product",
    projectType: "Founder-led prototype",
    role: "Founder · Frontend & Product Development",
    featuredStatement: "Making Syria's destinations easier to discover.",
    description:
      "Created a digital tourism prototype for Syrian destinations, cultural heritage, and travel information. I worked on the product direction, frontend, content structure, search visibility, and performance-oriented implementation. It is a founder-led prototype, not a large travel business.",
    engineeringHighlights: [
      "Product concept and planning",
      "Next.js frontend development",
      "Structured content architecture",
      "Responsive interface design",
      "SEO fundamentals",
      "Rendering and performance improvements",
      "Deployment of a public prototype",
    ],
    technologies: ["Next.js", "React", "TypeScript", "SEO", "Web Performance"],
    visibility: "Prototype described; public domain did not resolve",
    confidential: false,
    links: [],
    layout: "product",
  },
  {
    id: "facebook-posts-api",
    slug: "facebook-posts-api",
    number: "06",
    title: "Facebook Posts API",
    subtitle: "Public source · not a hosted service",
    category: "Backend APIs · Data Integration",
    projectType: "API engineering project",
    role: "API Engineering · Integration & Testing",
    featuredStatement: "Making external content accessible through a reliable API.",
    description:
      "Developed a REST API for retrieving and serving recent public Facebook Page posts. The same codebase also normalizes Instagram profile posts. It includes request validation, API-key controls, caching with fallback behavior, error handling, and a Postman workflow for expected responses, failures, and resilience. There is no claim of public hosting, uptime, or production traffic.",
    engineeringHighlights: [
      "REST API design",
      "External data integration",
      "API-key based access",
      "Input validation and error responses",
      "Cache behavior and fallback handling",
      "Postman collection and environment",
      "Automated API verification",
    ],
    technologies: ["Next.js", "Node.js", "TypeScript", "JavaScript", "Docker", "REST APIs"],
    visibility: "Public source code",
    confidential: false,
    links: [
      {
        label: "View Source Code",
        href: "https://github.com/pitsssss/FB_-_IG_Scrapper_Tool",
      },
    ],
    layout: "technical",
  },
];

export const ADDITIONAL_WORK = [
  {
    id: "internal-operations",
    title: "Internal Operations Platform",
    category: "Confidential Professional Work",
    role: "Frontend Engineering · Requirements Analysis · UX",
    description:
      "Designed and developed the frontend of a private internal platform, from early requirements exploration and user-experience planning through interface implementation and backend integration. The work turned operational needs into useful workflows and a coherent, maintainable product experience.",
  },
  {
    id: "inventory-performance",
    title: "Distributed Inventory & Performance Engineering",
    category: "University Team Engineering Project",
    role: "Performance environment · Benchmarks · Data",
    description:
      "Contributed to a team e-commerce engineering project involving service integration and performance work. My focus was preparing the performance environment, managing datasets, running benchmarks, and reading how the application and database behaved under load. I did not build every part of the system, and the work was not production-scale validation.",
    technologies: ["Laravel", "Java", "Spring gRPC", "MySQL", "PostgreSQL", "Docker", "k6"],
  },
] as const;
