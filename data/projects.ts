export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  visualKind:
    | "senorita-android"
    | "perpus3-web"
    | "phishing-ml"
    | "kotlin-pipeline"
    | "library-mobile"
    | "cimb-architecture";
  surface: "dark" | "light";
  problem: string;
  approach: string;
  result: string;
  techStack: string[];
  evidenceFiles?: string[];
  liveUrl?: string | null;
  repoUrl: string | null;
  actionLabel: string;
}

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "senorita-android-supabase",
    title: "SENORITA: Android Food Ordering & Loyalty App",
    subtitle:
      "Cloud-backed Android application with Jetpack Compose, MVVM, Supabase authentication, and synchronized reward points.",
    meta: "Kotlin · Jetpack Compose · Supabase · Team Project (UMN MAP)",
    visualKind: "senorita-android",
    surface: "dark",
    problem:
      "Food and beverage ordering apps require reliable user authentication, persistent cloud order storage, synchronized loyalty points across screens, and frictionless navigation between Dine-In QR, Take Away, tracking, and receipts.",
    approach:
      "Integrated Supabase PostgREST and Auth in Kotlin (SupabaseManager.kt), implemented remote user, menu, and order repository operations (SenoritaRepository.kt), built email/phone/password registration validation and OTP flows (AuthViewModel.kt), and synchronized loyalty point history and active-order navigation across Home, Profile, Rewards, and BottomBar.",
    result:
      "Shipped a 15+ screen Material 3 Jetpack Compose Android application (~415 KB Kotlin) backed by live Supabase cloud tables, consistent cross-screen state, and complete order tracking.",
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM & StateFlow",
      "Supabase (PostgREST & Auth)",
      "Material 3"
    ],
    evidenceFiles: [
      "data/remote/SupabaseManager.kt",
      "data/repository/SenoritaRepository.kt",
      "ui/viewmodel/AuthViewModel.kt",
      "ui/viewmodel/ProfileViewModel.kt",
      "ui/navigation/NavGraph.kt",
      "ui/navigation/BottomBar.kt"
    ],
    liveUrl: null,
    repoUrl:
      "https://github.com/CryGord00/UTS-UAS-MAP-Mobile-Application-Programming-",
    actionLabel: "View Source on GitHub"
  },
  {
    id: "perpus-3-web-library",
    title: "Perpus-3: Digital Library System",
    subtitle:
      "Full-stack school library portal with book catalog, borrowing workflows, returns, and user passkey management.",
    meta: "Node.js · Express · MySQL / TiDB Cloud · Live on Vercel",
    visualKind: "perpus3-web",
    surface: "dark",
    problem:
      "School libraries relying on manual spreadsheets struggle to track book inventory, active loans, return statuses, and role-based user access across admin and student views.",
    approach:
      "Co-built a full-stack Express.js and MySQL web application, authored the relational database schema (perpustakaan_sekolah.sql), reworked backend persistence to MySQL (mysql2), added user passkey management, and deployed a live cloud instance on Vercel backed by TiDB Cloud Serverless.",
    result:
      "Deployed a live production web app serving 32 seeded books, user/admin dashboards, and REST endpoints (/api/books, loans, returns) over TLS-secured TiDB Cloud.",
    techStack: [
      "Node.js",
      "Express.js",
      "MySQL / TiDB Cloud",
      "HTML / CSS / JS",
      "Vercel Serverless"
    ],
    evidenceFiles: [
      "perpustakaan_sekolah.sql",
      "server.js",
      "api/index.js",
      "scripts/seed-tidb.js"
    ],
    liveUrl: "https://perpus-3-theta.vercel.app/",
    repoUrl: "https://github.com/Yogantengbanget/perpus-3",
    actionLabel: "Source"
  },
  {
    id: "url-phishing-detection",
    title: "URL Phishing Detection System",
    subtitle:
      "Real-time security web app analyzing suspicious URLs with Python feature extraction and ML risk scoring.",
    meta: "Python · Machine Learning · Computer Security · Live on Vercel",
    visualKind: "phishing-ml",
    surface: "light",
    problem:
      "Everyday internet users struggle to distinguish deceptive phishing links from legitimate sites before clicking credentials away.",
    approach:
      "Built a team cybersecurity web app with a Python serverless prediction endpoint (/api/predict) that extracts 8 structural URL features (url_length, path_length, num_dots, num_digits, num_hyphens, num_at, has_https, has_ip), checks suspicious keywords and TLDs, and returns real-time risk classification.",
    result:
      "Shipped a live hosted phishing scanner on Vercel pairing an interactive browser detection UI with a zero-friction Python JSON API.",
    techStack: [
      "Python",
      "Machine Learning (Scikit-learn)",
      "Vercel Python API",
      "HTML / CSS / JS"
    ],
    evidenceFiles: ["backend/app.py", "api/predict.py", "frontend/js/script.js"],
    liveUrl: "https://computer-securty.vercel.app/index.html",
    repoUrl: "https://github.com/CryGord00/Computer-Securty",
    actionLabel: "Source"
  },
  {
    id: "if433-kotlin-data-oop",
    title: "Fault-Tolerant Data Pipelines & SOLID Systems",
    subtitle:
      "Defensive CSV parsing, functional ROE ranking, and SOLID refactoring in Kotlin.",
    meta: "Kotlin · Java · 14 Weekly Modules · Verified Public Repo",
    visualKind: "kotlin-pipeline",
    surface: "light",
    problem:
      "Transaction logs and external API payloads often contain malformed rows or tightly coupled I/O logic that crash naive data aggregation scripts.",
    approach:
      "Built 14 modular Kotlin lab packages featuring corrupt-row CSV filtering and net PnL calculation (CryptoTradeLogger.kt), functional ROE ranking (TradingDashboard.kt), null-safe API payload parsing (ApiParser.kt), and Strategy/Repository SOLID refactoring (EcommerceTask.kt).",
    result:
      "Delivered 14 complete Kotlin/Java modules with defensive error isolation and clean dependency inversion.",
    techStack: [
      "Kotlin",
      "Java",
      "CSV Data Parsing",
      "Functional Pipelines",
      "SOLID Principles"
    ],
    evidenceFiles: [
      "Week13/CryptoTradeLogger.kt",
      "week09/TradingDashboard.kt",
      "Week08/ApiParser.kt",
      "Week14/EcommerceTask.kt",
      "week12/SmartFeeder.kt"
    ],
    liveUrl: null,
    repoUrl: "https://github.com/Yogantengbanget/IF433_Lab_Works",
    actionLabel: "View Repository"
  },
  {
    id: "library-db-mobile",
    title: "Library-DB Mobile Check-In",
    subtitle:
      "QR check-in pass and book catalog home screen in TypeScript and React Native.",
    meta: "TypeScript · React Native · Expo · Verified Public Repo",
    visualKind: "library-mobile",
    surface: "dark",
    problem:
      "Campus library visitors need a single mobile view to present their QR check-in pass, check alerts, and browse popular books without desk queues.",
    approach:
      "Implemented a strongly typed React Native HomeScreen module in TypeScript with Expo Vector Icons, a central QR pass frame, profile controls, and a Top Buku catalog shelf.",
    result:
      "Shipped a clean, typed React Native UI entry point ready for relational database integration.",
    techStack: ["TypeScript", "React Native", "Expo Vector Icons"],
    evidenceFiles: ["App.tsx", "src/screens/HomeScreen.tsx", "package.json"],
    liveUrl: null,
    repoUrl: "https://github.com/Yogantengbanget/Library-DB",
    actionLabel: "View Repository"
  },
  {
    id: "cimb-niaga-pitch-2025",
    title: "CIMB Niaga Software Engineering Pitch (2nd Place)",
    subtitle:
      "National software engineering competition award evaluated on architecture and feasibility.",
    meta: "Software Engineering · System Design · National Award (2025)",
    visualKind: "cimb-architecture",
    surface: "light",
    problem:
      "National banking case challenge requiring an end-to-end software engineering architecture balancing technical feasibility with real customer needs.",
    approach:
      "Designed and presented a structured software engineering solution, covering core system workflow, architectural trade-offs, and practical delivery roadmap before a professional jury.",
    result:
      "Awarded 2nd Place at the CIMB Niaga Software Engineering Pitching Competition 2025.",
    techStack: ["Software Architecture", "System Design", "Technical Pitching"],
    liveUrl: null,
    repoUrl: null,
    actionLabel: "Request Pitch Summary"
  }
];
