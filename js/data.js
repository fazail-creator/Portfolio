/**
 * Portfolio Data & Interactive Architecture Specifications
 * Single source of truth for Osuman Fazail's portfolio.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Osuman Fazail",
    role: "Full-Stack & Cross-Platform Developer",
    architecturePhilosophy:
      "FastAPI + Python as a single shared backend; TypeScript + React shipping to browsers with Vite and to iOS/Android with React Native + Expo.",
    degree: "BSc Business Information Systems",
    university: "University for Development Studies, Ghana",
    email: "fazailosuman@outlook.com",
    phone: "+233 505544047",
    location: "Ghana · Available Worldwide (Remote)",
    github: "https://github.com/fazail-creator",
    linkedin: "https://www.linkedin.com/in/fazail-osuman-03a546299"
  },

  caseStudies: {
    code6: {
      id: "code6",
      badge: "1st Place Winner · Team Code6",
      period: "Oct – Nov 2026",
      category: "Full-Stack & Backend Architecture",
      title: "Live Consultant Budget Tracker",
      subtitle:
        "A production-ready full-stack web platform tracking consultant hours, billable days, and euro budgets in real time—protected by server-side Role-Based Access Control and packaged for one-command Docker deployment.",
      metrics: [
        { label: "Award", value: "1st Place" },
        { label: "Security", value: "Server RBAC" },
        { label: "Packaging", value: "1-Cmd Docker" },
        { label: "Verification", value: "Auto Tests" }
      ],
      stack: [
        "Python",
        "FastAPI",
        "REST APIs",
        "MySQL",
        "RBAC",
        "Docker",
        "Automated Testing",
        "HTML5 / CSS / JS"
      ],
      problem:
        "Consulting engagements frequently suffer from silent budget overruns across billable hours, daily rates, and euro caps—while exposing sensitive client billing rates to every contributor creates confidentiality risks.",
      solution:
        "Engineered a live tracking and forecasting application where teams log activity across hours, days, and euros, receive automated early-warning threshold alerts, and run what-if scenario forecasts—all enforced through role-scoped API middleware.",
      links: {
        github: "https://github.com/fazail-creator",
        githubLabel: "View on GitHub"
      },
      architecture: {
        viewBox: "0 0 780 320",
        caption: "Click any component in the diagram to inspect its engineering role and security boundary.",
        edges: [
          { from: "ui", to: "api", label: "HTTPS / JSON" },
          { from: "api", to: "rbac", label: "Auth Claims" },
          { from: "rbac", to: "engine", label: "Scoped Access" },
          { from: "engine", to: "db", label: "SQL Queries" },
          { from: "ops", to: "api", label: "CI / Container" },
          { from: "ops", to: "db", label: "Schema Seed" }
        ],
        nodes: [
          {
            id: "ui",
            x: 20,
            y: 40,
            w: 196,
            h: 76,
            tag: "CLIENT",
            title: "Multi-Language UI",
            sub: "HTML5 · CSS · JS · i18n",
            role: "Presentation & Scenario Controls",
            detail:
              "Responsive interface supporting multi-language switching, real-time budget burn indicators, and interactive what-if forecasting sliders so managers can model scope adjustments before budgets breach.",
            highlights: [
              "Multi-language UI strings for cross-border consulting teams",
              "Role-aware rendering hiding sensitive rate fields for non-privileged users",
              "Visual early-warning indicators when projected burn crosses thresholds"
            ]
          },
          {
            id: "api",
            x: 292,
            y: 40,
            w: 196,
            h: 76,
            tag: "BACKEND",
            title: "FastAPI REST Layer",
            sub: "Python · OpenAPI",
            role: "Typed API Contract & Routing",
            detail:
              "Clean REST endpoints built with FastAPI providing strict request/response schema validation, predictable HTTP status codes, and clear separation between routing, domain logic, and persistence.",
            highlights: [
              "Strict schema validation preventing malformed hour/day/EUR payloads",
              "Clean RESTful boundaries for projects, time logs, and forecasts",
              "Self-documenting OpenAPI specification for rapid team integration"
            ]
          },
          {
            id: "rbac",
            x: 564,
            y: 40,
            w: 196,
            h: 76,
            tag: "SECURITY",
            title: "RBAC Policy Guard",
            sub: "Rate Protection · Roles",
            role: "Server-Side Access Enforcement",
            detail:
              "Role-Based Access Control enforced directly at the API layer—not merely hidden in the UI—guaranteeing that confidential client billing rates and financial margins are stripped or denied for unauthorized roles.",
            highlights: [
              "Protects sensitive client hourly/daily rates at response serialization time",
              "Prevents privilege escalation via direct API requests",
              "Clean separation between consultant logging and manager financial views"
            ]
          },
          {
            id: "engine",
            x: 564,
            y: 202,
            w: 196,
            h: 76,
            tag: "DOMAIN LOGIC",
            title: "Forecast & Alerts",
            sub: "Hrs · Days · EUR · What-If",
            role: "Burn Calculation & Early Warnings",
            detail:
              "Computes real-time consumption across hours, consultant days, and euro totals, triggers early-warning alerts before overruns occur, and evaluates what-if staffing or timeline scenarios without mutating live records.",
            highlights: [
              "Synchronized conversion across hours, billable days, and EUR budgets",
              "Proactive threshold warning states before cap exhaustion",
              "Stateless what-if projections for rapid managerial decisions"
            ]
          },
          {
            id: "db",
            x: 292,
            y: 202,
            w: 196,
            h: 76,
            tag: "PERSISTENCE",
            title: "MySQL Database",
            sub: "Relational Schema · SQL",
            role: "Transactional Financial Storage",
            detail:
              "Normalized relational schema storing projects, role assignments, consultant rates, and time entries with referential integrity to keep financial rollups auditable and consistent.",
            highlights: [
              "Relational integrity linking consultants, projects, rates, and logs",
              "Indexed SQL queries for fast live budget aggregation",
              "Reproducible container-initialized database schema"
            ]
          },
          {
            id: "ops",
            x: 20,
            y: 202,
            w: 196,
            h: 76,
            tag: "DEVOPS & QA",
            title: "Docker & Tests",
            sub: "1-Cmd Docker · Auto QA",
            role: "Reproducibility & Verification",
            detail:
              "Packaged with a single-command Docker setup orchestrating the application and database consistently across environments, backed by an automated test suite verifying core budget math and RBAC access rules.",
            highlights: [
              "Zero-friction onboarding via one-command Docker startup",
              "Automated tests covering RBAC boundaries and forecast calculations",
              "Eliminated environment drift during live hackathon evaluation"
            ]
          }
        ]
      },
      decisions: [
        {
          title: "Server-Side RBAC Over UI Hiding",
          body: "Client billing rates are protected inside backend authorization guards and response serializers—so raw API inspection can never leak confidential rates."
        },
        {
          title: "One-Command Docker Packaging",
          body: "Containerizing app + MySQL with automated initialization let judges and teammates boot the entire stack reliably in seconds."
        },
        {
          title: "Deterministic Forecast Math + Tests",
          body: "Decoupling hours/days/EUR conversions and overrun alerts into isolated units made automated test coverage fast and dependable."
        }
      ]
    },

    carevia: {
      id: "carevia",
      badge: "2nd Runner-Up · Northern Ghana Innovation",
      period: "Nov – Dec 2026",
      category: "Inclusive FinTech & Accessibility Engineering",
      title: "CAREVIA — Digital Finance & Inclusive Markets",
      subtitle:
        "An inclusive digital finance platform built in Tamale to empower entrepreneurs with disabilities to document business activity and build verifiable financial track records—engineered to WCAG AAA standards.",
      metrics: [
        { label: "Award", value: "2nd Runner-Up" },
        { label: "Standard", value: "WCAG AAA" },
        { label: "Languages", value: "EN / Dagbani" },
        { label: "Scaling", value: "Up to 200%" }
      ],
      stack: [
        "HTML5 / CSS / JS",
        "WCAG AAA",
        "English / Dagbani",
        "Click-to-Voice",
        "Deaf & GSL SMS",
        "Easy Read UI",
        "Responsive Design"
      ],
      problem:
        "Entrepreneurs with disabilities across Northern Ghana are frequently excluded from formal credit and microfinance—not because their businesses lack viability, but because mainstream financial tools ignore local languages, Deaf communication preferences, low-vision contrast needs, and cognitive clarity.",
      solution:
        "Designed and built CAREVIA around radical accessibility from day one: instant English/Dagbani switching, a dedicated Deaf & Ghanaian Sign Language (GSL) mode with SMS-first flows, Click-to-Voice audio guidance, WCAG AAA contrast, Easy Read layouts, and resilient 200% text scaling.",
      links: {
        live: "https://carevia-azure.vercel.app/",
        liveLabel: "Launch Live App",
        github: "https://github.com/fazail-creator/CAREVIA",
        githubLabel: "View on GitHub"
      },
      architecture: {
        viewBox: "0 0 780 320",
        caption: "Click any layer to inspect how CAREVIA bridges accessibility engineering with inclusive digital finance.",
        edges: [
          { from: "a11y", to: "lang", label: "Locale State" },
          { from: "lang", to: "assist", label: "Voice & Clarity" },
          { from: "assist", to: "core", label: "Guided Entry" },
          { from: "a11y", to: "gsl", label: "Deaf / GSL" },
          { from: "gsl", to: "core", label: "SMS Records" }
        ],
        nodes: [
          {
            id: "a11y",
            x: 20,
            y: 120,
            w: 196,
            h: 80,
            tag: "INCLUSIVE UI",
            title: "WCAG AAA Shell",
            sub: "7:1+ Contrast · 200%",
            role: "Perceivable & Resilient Interface",
            detail:
              "Engineered with strict WCAG AAA color contrast, generous touch targets, semantic HTML landmarks, and fluid layout breakpoints that preserve full readability even at 200% text scaling without horizontal overflow.",
            highlights: [
              "WCAG AAA contrast ratios across text, buttons, and status states",
              "Reflow-safe layout verified up to 200% text scaling",
              "Easy Read mode simplifying copy into clear, scannable steps"
            ]
          },
          {
            id: "lang",
            x: 292,
            y: 36,
            w: 196,
            h: 76,
            tag: "LOCALIZATION",
            title: "English / Dagbani",
            sub: "Instant Language Swap",
            role: "Cultural & Linguistic Inclusion",
            detail:
              "One-tap bilingual switching between English and Dagbani tailored for Tamale and Northern Ghana markets, allowing entrepreneurs to record transactions in the language they think and trade in daily.",
            highlights: [
              "Localized navigation, financial prompts, and confirmation cues",
              "Zero-reload language toggle preserving in-progress form state",
              "Informed by real rural community field research experience"
            ]
          },
          {
            id: "assist",
            x: 564,
            y: 36,
            w: 196,
            h: 76,
            tag: "ASSISTIVE TECH",
            title: "Click-to-Voice",
            sub: "Audio Guide · Easy Read",
            role: "Multi-Sensory Guidance",
            detail:
              "Integrated Click-to-Voice audio guidance paired with an Easy Read presentation layer so low-vision or emerging-literacy users can hear clear spoken prompts for every action before confirming a transaction.",
            highlights: [
              "On-demand Click-to-Voice audio playback for interface guidance",
              "Plain-language Easy Read phrasing reducing financial jargon",
              "Clear visual hierarchy pairing icons with direct labels"
            ]
          },
          {
            id: "gsl",
            x: 292,
            y: 204,
            w: 196,
            h: 76,
            tag: "DEAF & GSL",
            title: "Deaf & GSL Mode",
            sub: "Visual-First · SMS Flow",
            role: "Non-Audio Communication Channel",
            detail:
              "Dedicated Deaf and Ghanaian Sign Language (GSL) mode shifting all alerts, confirmations, and support flows to visual cues and SMS-based interactions—never forcing phone calls or audio-only verification.",
            highlights: [
              "Replaces voice-dependent customer steps with structured SMS flows",
              "Visual confirmation states designed around Deaf/GSL usability",
              "Works seamlessly alongside low-bandwidth mobile connectivity"
            ]
          },
          {
            id: "core",
            x: 564,
            y: 204,
            w: 196,
            h: 76,
            tag: "FINTECH CORE",
            title: "Track-Record Core",
            sub: "Sales · Credit History",
            role: "Verifiable Entrepreneur History",
            detail:
              "Captures daily sales, expenses, and cashflow consistency from web or SMS inputs to assemble structured financial track records that help entrepreneurs qualify for inclusive markets and credit.",
            highlights: [
              "Turns informal daily transactions into verifiable financial history",
              "Unified record model across web UI and SMS interaction paths",
              "Designed for micro-entrepreneurs building creditworthiness over time"
            ]
          }
        ]
      },
      decisions: [
        {
          title: "Accessibility as Architecture",
          body: "Instead of bolting on an overlay at the end, WCAG AAA contrast, Easy Read copy, and 200% text scaling shaped every layout grid and component token."
        },
        {
          title: "SMS-First Flows for Deaf & GSL Users",
          body: "Voice calls and IVR trees exclude Deaf entrepreneurs. Building visual + SMS workflows eliminated audio bottlenecks completely."
        },
        {
          title: "Field-Research Empathy in UX",
          body: "Two cohorts conducting rural community interviews and surveys directly informed how we simplified flows and honored local Dagbani context."
        }
      ]
    },

    ict: {
      id: "ict",
      badge: "Enterprise ICT Operations · UG Korle-Bu",
      period: "May – Jul 2026",
      category: "ICT Systems, IAM & CBT Infrastructure",
      title: "Academic ICT, IAM & Sakai CBT Readiness",
      subtitle:
        "Delivered Tier-1 technical support, Identity & Access Management administration, secure endpoint networking, and Sakai LMS Computer-Based Test (CBT) readiness across an 8-week attachment at the University of Ghana College of Health Sciences (IAC, Korle-Bu).",
      metrics: [
        { label: "Duration", value: "8 Weeks" },
        { label: "Security", value: "IAM & Wi-Fi" },
        { label: "Exam Ops", value: "Sakai CBT" },
        { label: "Support", value: "Tier-1 Triage" }
      ],
      stack: [
        "Identity & Access Management",
        "Network & Wi-Fi Diagnostics",
        "Sakai LMS",
        "CBT Infrastructure",
        "Cybersecurity Fundamentals",
        "Tier-1 Triage"
      ],
      problem:
        "Academic health-sciences environments run mission-critical Computer-Based Tests (CBTs) and daily institutional email/network workflows where endpoint misconfiguration or credential lockouts directly disrupt students and faculty.",
      solution:
        "Applied structured Tier-1 incident triage, endpoint wireless security configuration, institutional IAM provisioning/resets, and proactive Sakai LMS workstation verification ahead of high-stakes CBT sessions.",
      links: {
        github: "https://github.com/fazail-creator",
        githubLabel: "Explore GitHub Profile"
      },
      architecture: {
        viewBox: "0 0 780 320",
        caption: "Click each operational pillar to inspect the enterprise ICT workflow.",
        edges: [
          { from: "triage", to: "iam", label: "Account Tickets" },
          { from: "triage", to: "endpoints", label: "Connectivity" },
          { from: "endpoints", to: "lms", label: "Secure Network" },
          { from: "iam", to: "lms", label: "Verified Access" }
        ],
        nodes: [
          {
            id: "triage",
            x: 20,
            y: 120,
            w: 196,
            h: 80,
            tag: "SUPPORT OPS",
            title: "Tier-1 Incident Triage",
            sub: "Diagnosis · Escalation",
            role: "First-Line Technical Response",
            detail:
              "Structured intake, symptom isolation, and fast resolution of faculty, staff, and student incidents across hardware, institutional email, authentication, and network access.",
            highlights: [
              "Systematic root-cause isolation minimizing downtime",
              "Clear communication with non-technical academic stakeholders",
              "Clean handoff & documentation when escalating complex faults"
            ]
          },
          {
            id: "iam",
            x: 292,
            y: 36,
            w: 196,
            h: 76,
            tag: "SECURITY & IAM",
            title: "Identity & Access",
            sub: "Provisioning · Resets",
            role: "Institutional Account Lifecycle",
            detail:
              "Administered Identity & Access Management tasks including new account provisioning, institutional email troubleshooting, and verified credential resets following security hygiene practices.",
            highlights: [
              "Verified identity checks prior to credential resets",
              "Resolved institutional email authentication and sync issues",
              "Direct bridge between operational IAM and backend RBAC thinking"
            ]
          },
          {
            id: "endpoints",
            x: 292,
            y: 204,
            w: 196,
            h: 76,
            tag: "NETWORKING",
            title: "Secure Endpoints",
            sub: "Wi-Fi · Fault Diagnosis",
            role: "Client Connectivity & Hygiene",
            detail:
              "Configured client endpoints for secure institutional wireless networking and diagnosed Layer-1 to Layer-3 connectivity faults across campus workstations and personal devices.",
            highlights: [
              "Enforced secure wireless authentication settings on endpoints",
              "Diagnosed DNS, IP, and local adapter connectivity faults",
              "Improved reliability of student and faculty campus access"
            ]
          },
          {
            id: "lms",
            x: 564,
            y: 120,
            w: 196,
            h: 80,
            tag: "EXAM READINESS",
            title: "Sakai LMS & CBT",
            sub: "Lab Readiness · Uptime",
            role: "Zero-Disruption Exam Infrastructure",
            detail:
              "Prepared, audited, and maintained lab workstations running Sakai LMS for scheduled Computer-Based Tests (CBTs), verifying network stability, browser state, and login readiness before exams began.",
            highlights: [
              "Pre-exam hardware, network, and Sakai access verification",
              "Rapid on-floor intervention during live CBT exam sessions",
              "Zero-tolerance focus on fairness and uptime under pressure"
            ]
          }
        ]
      },
      decisions: [
        {
          title: "Preventive CBT Pre-Flight Checks",
          body: "Verifying Sakai LMS connectivity and workstation readiness ahead of exam hours prevented cascading disruptions during live assessments."
        },
        {
          title: "Security-First IAM Operations",
          body: "Pairing IBM Cybersecurity fundamentals with hands-on institutional IAM reinforced strict verification habits during credential resets and provisioning."
        },
        {
          title: "Infrastructure Empathy for Developers",
          body: "Experiencing real campus networks and Tier-1 friction makes me a sharper backend engineer who designs clearer errors and resilient systems."
        }
      ]
    }
  }
};
