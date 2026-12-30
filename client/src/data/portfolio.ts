export type Profile = {
  name: string;
  title: string;
  bio: string;
  imageUrl?: string | null;
  email: string;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  resumeUrl?: string | null;
};

export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Internship"
  /** A role that started part-time and converted. Shown as a progression so the
   *  hours are honest for both halves rather than flattened to whichever is
   *  more flattering. */
  | "Part-time → Full-time";

export type Experience = {
  id: number | string;
  company: string;
  role: string;
  /**
   * Rendered as a badge beside the role. Several of these roles overlap in time,
   * so the type is what makes the timeline read honestly. Leave undefined rather
   * than guessing — the badge is simply omitted.
   */
  employmentType?: EmploymentType;
  subtitle?: string;
  startDate: string;
  endDate?: string | null;
  description: string;
};

/** Degrees only. Certificates and short programs belong in `certifications`. */
export type Education = {
  id: number | string;
  school: string;
  degree: string;
  field: string;
  startDate?: string | null;
  endDate?: string | null;
};

/**
 * Credentials awarded by a body other than a degree-granting program. Kept
 * separate from `education` so a vendor certification is never rendered as
 * though a university conferred it.
 */
export type Certification = {
  id: number | string;
  name: string;
  issuer: string;
  year: string;
};

export type Project = {
  id: number | string;
  /** URL segment for the eventual /projects/<slug> case-study page. */
  slug: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  link?: string | null;
  githubLink?: string | null;
  appStoreLink?: string | null;
  /**
   * Currently a Google Drive PDF, which search engines cannot index and which
   * breaks if sharing settings change. Slated to become an on-domain
   * /projects/<slug> page.
   */
  caseStudyUrl?: string | null;
  tags?: string[] | null;
  stack?: string[];
};

export type Skill = {
  id: number | string;
  name: string;
  category: string;
  proficiency?: number | null;
};

export const contactEmail = "zmuwwakil@gmail.com";

export const profile: Profile = {
  name: "Zubair Muwwakil",
  title: "Software Engineer & Founder",
  bio: "I build reliable backend systems, SaaS products, and software for real-world operations.",
  email: "zmuwwakil@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/zubairmuwwakil/",
  githubUrl: "https://github.com/zubairmuwwakil",
  resumeUrl: null,
};

/**
 * "https://github.com/zubairmuwwakil" -> "github.com/zubairmuwwakil"
 *
 * Printed next to the profile links so the handle exists as *text*, not only
 * as an href. Google parses href attributes, but the retrieval pipelines
 * behind AI answer engines index rendered text and drop attributes — a link
 * labelled only "GitHub" leaves no record of which account it points at, so
 * assistants asked for the handle report that the site never states it.
 * Derived from the URL rather than typed out so the two cannot drift apart.
 */
export const profileHandle = (url?: string | null): string =>
  url ? url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/+$/, "") : "";

export const experiences: Experience[] = [
  {
    id: 1,
    company: "G2i Inc.",
    role: "Software Engineer",
    employmentType: "Contract",
    subtitle: "Django · PostgreSQL · SQL Server · Docker · CI/CD",
    startDate: "Aug 2025",
    endDate: "Present",
    description: [
      "Build and maintain Django backend services (REST APIs, background jobs, data processing) in a PR-driven code review environment.",
      "Own PostgreSQL/SQL Server changes — schema updates, indexing and query tuning, integrity checks — and ship them through Dockerized CI gates.",
      "Deliver releases safely with unit and integration tests plus data integrity validation, preventing regressions and keeping deployments repeatable."
    ].join("\n"),
  },
  {
    id: "elevation-swe",
    company: "Elevation Athletics",
    role: "Software Engineer, Multi Regional",
    employmentType: "Part-time",
    subtitle: "Next.js · React Native · Prisma · PostgreSQL · DUPR SSO",
    startDate: "Feb 2026",
    endDate: "Present",
    description: [
      "Migrated DUPR account linking from manual lookup to SSO-only authentication to meet the provider's requirements; designed partner/user token flows, encrypted credential storage, refresh and revocation handling, entitlements, and rating webhooks.",
      "Led the DUPR provider integration review through direct technical correspondence, testing instructions, and recorded demonstrations; secured production credentials in July 2026.",
      "Led partner-club demonstrations and onboarding with organizational leaders, offering proof-of-concept trials to address adoption concerns — including a three-month pilot that converted to a signed agreement.",
      "Promoted from Regional Program Coordinator after leadership adopted the platform org-wide."
    ].join("\n"),
  },
  {
    id: "telus-apprentice",
    company: "TELUS",
    role: "Software Developer Apprentice",
    subtitle: "SAP · B2B/EDI · SEEBURGER BIS · Cloud migration",
    startDate: "Apr 2026",
    endDate: "Oct 2026",
    description: [
      "Supported SAP-integrated B2B/EDI integrations on SEEBURGER BIS, maintaining partner data flows and mappings.",
      "Migrated integration services and code from on-premises environments to the cloud in a company-wide program."
    ].join("\n"),
  },
  {
    id: "elevation-regional-ops",
    company: "Elevation Athletics",
    role: "Regional Program Coordinator",
    employmentType: "Part-time",
    subtitle: "Next.js · TypeScript · PostgreSQL · Ratings",
    startDate: "Sep 2024",
    endDate: "Feb 2026",
    description: [
      "Built and deployed pbsocial.ca, a multi-tenant Next.js/TypeScript/PostgreSQL platform for session scheduling, registrations, attendance, and reporting, with about 850 accounts.",
      "Engineered the core match systems: automatic group and match generation, atomic match finalization, and ratings with standings history for reliable competitive play.",
      "Implemented role-based ops workflows and retention analytics — roster/waitlist automation, check-in tooling — and tracked repeat sign-ups: 16 of 18 players in one group registered again."
    ].join("\n"),
  },
  {
    id: "elevation-district-ops",
    company: "Elevation Athletics",
    role: "District Operations Manager",
    employmentType: "Part-time",
    subtitle: "TeamSnap API · Excel automation · Multi-site program ops",
    startDate: "Sep 2023",
    endDate: "Sep 2024",
    description: [
      "Built a participant tracking system on the TeamSnap API, increasing onboarding throughput by ~40% via cleaner workflows and automation.",
      "Ran a structured support + triage workflow for 1,000+ users across 8 cities, keeping stakeholders unblocked with clear updates.",
      "Developed Excel automation utilities that reduced game-day data entry/reporting time by ~60%; led tooling/process enablement for staff/coaches.",
      "Coordinated multi-site programs across 8 cities — scheduling, budgeting, and staffing — and led a team of 16 coaches.",
      "Promoted from Sports Instructor (Mar 2023 – Sep 2023)."
    ].join("\n"),
  },
  {
    id: 2,
    company: "The Senac Group",
    role: "Software Developer, Automation & Analytics",
    employmentType: "Part-time → Full-time",
    subtitle: "C# · .NET · SQL Server (T-SQL) · Excel VBA · Reporting pipelines",
    startDate: "Jun 2023",
    endDate: "May 2025",
    description: [
      "Built internal automation and reporting logic in C#/.NET and SQL Server (T-SQL) to improve FP&A data accuracy, repeatability, and close-cycle reliability.",
      "Automated recurring reporting workflows with SQL and Excel VBA, saving 10+ hours/week across weekly and monthly deliverables.",
      "Built pipelines to ingest and normalize exports from CRM, ERP, HR, and accounting systems, and shipped validation dashboards that surfaced discrepancies earlier — reducing rework during close.",
      "Created budgeting/variance dashboards with validation checks and guardrails, cutting formula defects by ~30% and improving forecast reliability.",
      "Produced scenario + cost/benefit models surfacing $25K+ in annual efficiency gains; owned finance tooling ops and wrote repeatable runbooks.",
      "Promoted Assistant Financial Analyst (intern) → Junior Software Engineer → Software Developer."
    ].join("\n"),
  },
  {
    id: 4,
    company: "Neighbourhood Developing Careers (NDC Trades)",
    role: "Finance Solutions Architect Intern",
    employmentType: "Internship",
    subtitle: "Revenue ops · Automation · Dashboards",
    startDate: "Sep 2022",
    endDate: "Jun 2023",
    description: [
      "Tech: QuickBooks, Humanity, workflow automation, reporting dashboards, implementation playbooks.",
      "Automated invoicing + pricing workflows across QuickBooks/Humanity, increasing recurring revenue by ~20% while reducing operational errors.",
      "Streamlined payroll via data cleanup and automated checks, cutting processing time by ~35% and improving correctness.",
      "Built compliance/performance dashboards so risks surfaced earlier; wrote reusable implementation templates to standardize customer setups.",
      "Monitored grant spending against budget for youth-focused programs, keeping fund allocation compliant and surfacing variances to leadership.",
      "Reconciled accounts in QuickBooks and maintained audit-ready records for CRA and donor compliance."
    ].join("\n"),
  },
];


export const education: Education[] = [
  {
    id: 5,
    school: "Ontario Tech University",
    degree: "B.Sc. (in progress)",
    field: "Computer Science",
    startDate: "In progress",
    endDate: "Expected April 2028",
  },
  {
    id: 6,
    school: "University of Toronto",
    degree: "Undergraduate coursework (degree not completed)",
    field: "Computer Science and Mathematics",
    startDate: "2020",
    endDate: "2025",
  },
];

export const certifications: Certification[] = [
  {
    id: 1,
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    year: "2024",
  },
  {
    id: 2,
    name: "Advanced Digital and Professional Training",
    issuer: "Ted Rogers School of Management — Toronto Metropolitan University",
    year: "2025",
  },
  {
    id: 3,
    name: "French Language Studies",
    issuer: "York University",
    year: "2025",
  },
];

// Order here is the order they appear on /projects: strongest evidence first.
export const projects: Project[] = [
  {
    id: 1,
    slug: "pickleops",
    title: "The Pickleball Social",
    description: "I turned manual league operations into a live web and iOS platform. Used across partner clubs, with automated scheduling, payments, ratings and an AI assistant.",
    link: "https://www.pbsocial.ca",
    appStoreLink: "https://apps.apple.com/us/app/the-pickleball-social/id6759585852",
    // Public architecture overview (production application source remains private).
    githubLink: "https://github.com/zubairmuwwakil/pickleops",
    caseStudyUrl: "https://drive.google.com/file/d/1GaO37v1o1Nnkl51TF8M-C8YZZ3TpPfJg/view?usp=sharing",
    tags: ["React Native", "TypeScript", "Prisma", "Postgres", "iOS"],
  },
  {
    id: 6,
    slug: "pickme",
    title: "Pick Me! — Card Copilot",
    description: "Offline-first iOS app that picks the best credit card at checkout from a deterministic rules engine — earn rates, category caps, FX fees and network acceptance. Live on the App Store, currently v2.3.",
    appStoreLink: "https://apps.apple.com/ca/app/pick-me/id6801966373",
    // The app itself stays private; its ranking engine is public as a package.
    githubLink: "https://github.com/zubairmuwwakil/pickme-engine",
    caseStudyUrl: null,
    tags: ["Swift 6", "SwiftUI", "SwiftData", "iOS", "Algorithms"],
  },
  {
    id: 4,
    slug: "looply",
    title: "Looply",
    description: "Finance assistant that auto-tracks subscriptions, bills, purchases, and return/refund deadlines from inbox data.",
    link: "https://looply.zubairmuwwakil.com",
    githubLink: "https://github.com/zubairmuwwakil/return-saas",
    caseStudyUrl: "https://drive.google.com/file/d/1PPKatAvsSpp5oTtotDeMg7-0nRwLCxCZ/view?usp=sharing",
    tags: ["Next.js", "TypeScript", "Prisma", "Neon Postgres"],
  },
  {
    id: 2,
    slug: "marketlens",
    title: "MarketLens",
    description: "Backend pipeline that ingests, normalizes, and serves financial indicators via REST APIs.",
    link: "https://marketdata.zubairmuwwakil.com",
    githubLink: "https://github.com/zubairmuwwakil/marketdata",
    caseStudyUrl: "https://drive.google.com/file/d/10SKFD0k5hVxm7qH6rpWVVNmZubGuktZO/view?usp=sharing",
    tags: ["Java", "Spring Boot", "SQL", "Caching", "APIs"],
  },
  {
    id: 3,
    slug: "mindsky",
    title: "MindSky",
    description: "Visual thought-mapping app: an infinite canvas of linked ideas with snapshot-based undo/redo and debounced autosave, persisted as a graph in Postgres.",
    link: "https://mindsky.zubairmuwwakil.com",
    githubLink: "https://github.com/zubairmuwwakil/mindmap",
    caseStudyUrl: "https://drive.google.com/file/d/1ageDjVn4WWSrZaNDd2xDDkv0M5nwmbCR/view?usp=sharing",
    tags: ["React", "TypeScript", "React Flow", "Node.js", "PostgreSQL (JSONB)"],
  },
  {
    id: 5,
    slug: "command-quest",
    title: "Command Quest",
    description:
      "A command-line teaching game whose framework-free domain core drives both a terminal app and a browser app — one engine, two callers, 122 tests.",
    link: "https://commandquest.zubairmuwwakil.com",
    githubLink: "https://github.com/zubairmuwwakil/command-quest",
    // On-domain from the start, rather than a Drive PDF to migrate later.
    caseStudyUrl: null,
    tags: ["Java", "Spring Boot", "Architecture", "Testing"],
  },
];

/**
 * Nothing here is aspirational — every entry appears on the résumé, in a case
 * study, or in a verifiably deployed service. `proficiency` is legacy and is not
 * rendered anywhere; self-rated percentages read as padding, so the UI shows
 * names only.
 */
export const skills: Skill[] = [
  { id: 1, name: "Java (Spring Boot)", category: "core", proficiency: 95 },
  { id: 2, name: "TypeScript / JavaScript", category: "core", proficiency: 95 },
  { id: 17, name: "Python (Django)", category: "core", proficiency: 85 },
  { id: 18, name: "C# / .NET", category: "core", proficiency: 82 },
  { id: 3, name: "React", category: "core", proficiency: 92 },
  { id: 19, name: "Next.js", category: "core", proficiency: 88 },
  { id: 4, name: "SQL", category: "core", proficiency: 90 },

  { id: 5, name: "Node.js", category: "also", proficiency: 85 },
  { id: 8, name: "PostgreSQL", category: "also", proficiency: 85 },
  { id: 20, name: "SQL Server (T-SQL)", category: "also", proficiency: 82 },
  { id: 9, name: "Prisma", category: "also", proficiency: 82 },
  { id: 21, name: "Flyway", category: "also", proficiency: 80 },
  { id: 10, name: "REST APIs", category: "also", proficiency: 88 },
  { id: 22, name: "OpenAPI / Swagger", category: "also", proficiency: 82 },
  { id: 7, name: "Docker", category: "also", proficiency: 85 },
  { id: 11, name: "Testing (JUnit / Jest)", category: "also", proficiency: 82 },
  { id: 12, name: "CI/CD", category: "also", proficiency: 82 },

  // Verified from the response headers of his own deployments.
  { id: 23, name: "GitHub Actions", category: "cloud", proficiency: 85 },
  { id: 24, name: "Vercel", category: "cloud", proficiency: 85 },
  { id: 25, name: "Render", category: "cloud", proficiency: 82 },
  { id: 26, name: "Cloudflare", category: "cloud", proficiency: 78 },
  { id: 27, name: "Azure Fundamentals (AZ-900)", category: "cloud", proficiency: 75 },

  { id: 13, name: "Clean Architecture", category: "practices", proficiency: 95 },
  { id: 14, name: "API Design", category: "practices", proficiency: 92 },
  { id: 15, name: "Schema Migrations", category: "practices", proficiency: 85 },
  { id: 28, name: "Idempotent Reprocessing", category: "practices", proficiency: 88 },
  { id: 29, name: "Rate Limiting & Quotas", category: "practices", proficiency: 82 },
  // Was "Observability Basics". The résumé and the live MarketLens service show
  // Prometheus metrics, OTLP tracing and correlation IDs — "basics" undersold it.
  { id: 16, name: "Observability (Prometheus, OTLP)", category: "practices", proficiency: 82 },
];
