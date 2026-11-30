export interface ProjectEvidenceFile {
  label: string;
  path: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  visualKind:
    | "senorita-android"
    | "perpus3-web"
    | "wonderful-game"
    | "phishing-ml"
    | "cimb-mobile";
  surface: "dark" | "light";
  problem: string;
  approach: string;
  result: string;
  techStack: string[];
  evidenceFiles?: ProjectEvidenceFile[];
  previewImage?: {
    src: string;
    alt: string;
    captionLeft?: string;
    captionRight?: string;
  };
  liveUrl?: string | null;
  repoUrl: string | null;
  commitsUrl?: string | null;
  commitsLabel?: string;
  certificateUrl?: string | null;
  certificateLabel?: string;
  actionLabel: string;
}

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "senorita-android-supabase",
    title: "SENORITA: Android Food Ordering & Loyalty App",
    subtitle:
      "Cloud-backed Android application with Jetpack Compose, reactive state management, Supabase authentication, and synchronized reward points.",
    meta: "Kotlin · Jetpack Compose · Supabase · Team Project (UMN Mobile Programming)",
    visualKind: "senorita-android",
    surface: "dark",
    problem:
      "Food and beverage ordering apps require reliable user authentication, persistent cloud order storage, synchronized loyalty points across screens, and frictionless navigation between Dine-In QR, Take Away, tracking, and receipts.",
    approach:
      "Integrated Supabase database (PostgREST) and Auth in Kotlin (SupabaseManager.kt), implemented remote user, menu, and order repository operations (SenoritaRepository.kt), built email/phone/password registration validation and OTP flows (AuthViewModel.kt), and synchronized loyalty point history and active-order navigation across Home, Profile, Rewards, and BottomBar.",
    result:
      "Shipped a 15+ screen Material 3 Jetpack Compose Android application (~415 KB Kotlin) backed by live Supabase cloud tables, consistent cross-screen state, and complete order tracking.",
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM & StateFlow",
      "Supabase (Database & Auth)",
      "Material 3"
    ],
    evidenceFiles: [
      {
        label: "SupabaseManager.kt",
        path: "app/src/main/java/com/senorita/app/data/remote/SupabaseManager.kt"
      },
      {
        label: "SenoritaRepository.kt",
        path: "app/src/main/java/com/senorita/app/data/repository/SenoritaRepository.kt"
      },
      {
        label: "AuthViewModel.kt",
        path: "app/src/main/java/com/senorita/app/ui/viewmodel/AuthViewModel.kt"
      },
      {
        label: "ProfileViewModel.kt",
        path: "app/src/main/java/com/senorita/app/ui/viewmodel/ProfileViewModel.kt"
      },
      {
        label: "NavGraph.kt",
        path: "app/src/main/java/com/senorita/app/ui/navigation/NavGraph.kt"
      },
      {
        label: "BottomBar.kt",
        path: "app/src/main/java/com/senorita/app/ui/navigation/BottomBar.kt"
      }
    ],
    previewImage: {
      src: "/projects/senorita-screens.webp",
      alt: "SENORITA Android app screens showing Home menu, live order tracking, and Rewards loyalty catalog",
      captionLeft: "Home & Dine-In QR · Live Order Tracking · Rewards Loyalty",
      captionRight: "15+ Jetpack Compose Screens"
    },
    liveUrl: null,
    repoUrl:
      "https://github.com/CryGord00/UTS-UAS-MAP-Mobile-Application-Programming-",
    commitsUrl:
      "https://github.com/CryGord00/UTS-UAS-MAP-Mobile-Application-Programming-/commits/main?author=Yogantengbanget",
    commitsLabel: "My 6 Commits",
    actionLabel: "View Source on GitHub"
  },
  {
    id: "perpus-3-web-library",
    title: "Perpus-3: Digital Library System",
    subtitle:
      "Full-stack school library portal for book catalog, borrowing, returns, and passkey login.",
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
      { label: "perpustakaan_sekolah.sql", path: "perpustakaan_sekolah.sql" },
      { label: "server.js", path: "server.js" },
      { label: "api/index.js", path: "api/index.js" },
      { label: "scripts/seed-tidb.js", path: "scripts/seed-tidb.js" }
    ],
    previewImage: {
      src: "/projects/perpus-3.webp",
      alt: "Perpus-3 live web portal login screen deployed on Vercel"
    },
    liveUrl: "https://perpus-3-theta.vercel.app/",
    repoUrl: "https://github.com/Yogantengbanget/perpus-3",
    actionLabel: "Source"
  },
  {
    id: "wonderful-indonesia-game",
    title: "Wonderful Indonesia: 2D Adventure Game",
    subtitle:
      "Playable pixel-art browser RPG exploring five Indonesian islands with mini-games and life stats.",
    meta: "React · JavaScript · 2D Game Systems · Live on Vercel",
    visualKind: "wonderful-game",
    surface: "light",
    problem:
      "Cultural geography education often feels passive; turning Indonesian islands into an interactive life-simulation adventure makes regional exploration engaging in the browser.",
    approach:
      "Built a client-side React 2D exploration game featuring custom avatar selection with unique stat trade-offs (Menu.js), keyboard tile movement across five Indonesian regions (Java, Bali, Sumatra, Kalimantan, NTT), real-time hunger/sleep/hygiene/happiness loops, collectible artifacts, and region-specific mini-games (Game.js).",
    result:
      "Deployed a zero-install playable web game on Vercel with animated pixel-art sprites, contextual island locations, and interactive progression.",
    techStack: [
      "React",
      "JavaScript",
      "2D Game Loop & State",
      "Pixel-Art Assets",
      "Vercel"
    ],
    evidenceFiles: [
      { label: "src/App.js", path: "src/App.js" },
      { label: "Menu.js", path: "src/components/Menu/Menu.js" },
      { label: "Game.js", path: "src/components/Game/Game.js" }
    ],
    previewImage: {
      src: "/projects/wonderful-indonesia.webp",
      alt: "Wonderful Indonesia 2D pixel-art React adventure game live on Vercel"
    },
    liveUrl: "https://wonderful-indonesia-chi.vercel.app/",
    repoUrl: "https://github.com/Yogantengbanget/wonderful_indonesia",
    actionLabel: "Source"
  },
  {
    id: "url-phishing-detection",
    title: "URL Phishing Detection System",
    subtitle:
      "Real-time web security scanner analyzing suspicious URLs with Python ML risk scoring.",
    meta: "Python · Machine Learning · Computer Security · Live on Vercel",
    visualKind: "phishing-ml",
    surface: "light",
    problem:
      "Everyday internet users struggle to distinguish deceptive phishing links from legitimate sites before entering credentials.",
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
    evidenceFiles: [
      { label: "api/predict.py", path: "api/predict.py" },
      { label: "backend/app.py", path: "backend/app.py" },
      { label: "frontend/js/script.js", path: "frontend/js/script.js" }
    ],
    previewImage: {
      src: "/projects/url-phishing.webp",
      alt: "PhishGuard URL Phishing Detection System live landing page on Vercel"
    },
    liveUrl: "https://computer-securty.vercel.app/index.html",
    repoUrl: "https://github.com/CryGord00/Computer-Securty",
    actionLabel: "Source"
  },
  {
    id: "cimb-niaga-ekyc-app",
    title: "CIMB Niaga: Digital Banking & AI e-KYC App",
    subtitle:
      "2nd Place Pitching Day mobile banking app with guided selfie verification, FraudScore risk scoring, live video interview, and account dashboard.",
    meta: "React Native · Expo · TypeScript · 2nd Place CIMB Niaga × UMN (2025)",
    visualKind: "cimb-mobile",
    surface: "dark",
    problem:
      "Digital bank account opening often suffers from high user drop-off and identity fraud risks when e-KTP upload, selfie liveness capture, risk scoring, and video interviews are disconnected.",
    approach:
      "Co-built a 15-screen React Native and Expo digital banking application with a 7-step e-KYC onboarding flow. Implemented the guided Selfie Verification camera screen with real-time alignment feedback (SelfieVerification.tsx) and the live video Interview screen (InterviewScreen.tsx), integrated with FraudScore risk breakdown and the CIMB mobile home dashboard.",
    result:
      "Awarded 2nd Place at CIMB Niaga × UMN Pitching Day 2025 ('From Classroom to Boardroom: Solving Real World Problems') by a joint industry and faculty jury.",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "e-KYC & FraudScore UI"
    ],
    evidenceFiles: [
      {
        label: "SelfieVerification.tsx",
        path: "app/screens/SelfieVerification.tsx"
      },
      {
        label: "InterviewScreen.tsx",
        path: "app/screens/InterviewScreen.tsx"
      },
      { label: "FraudScore.tsx", path: "app/screens/FraudScore.tsx" },
      { label: "FaceTrustScore.tsx", path: "app/screens/FaceTrustScore.tsx" },
      { label: "HomeScreen.tsx", path: "app/screens/HomeScreen.tsx" }
    ],
    previewImage: {
      src: "/projects/cimb-screens.webp",
      alt: "CIMB Niaga Digital Banking app screens showing Selfie Verification, FraudScore risk analysis, and Mobile Home dashboard",
      captionLeft: "Selfie Verification · FraudScore™ Risk Engine · Mobile Banking Home",
      captionRight: "15 React Native Screens · 2nd Place Winner"
    },
    liveUrl: null,
    repoUrl: "https://github.com/codezeros18/cimbniaga",
    certificateUrl: "/certificates/cimb-niaga-2nd-place-2025.pdf",
    certificateLabel: "2nd Place Certificate",
    actionLabel: "View Source on GitHub"
  }
];
