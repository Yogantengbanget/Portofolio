export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  visualKind:
    | "senorita-android"
    | "perpus3-web"
    | "wonderful-game"
    | "cimb-mobile"
    | "phishing-ml"
    | "stroke-ml";
  surface: "dark" | "light";
  problem: string;
  approach: string;
  result: string;
  techStack: string[];
  previewImage?: {
    src: string;
    alt: string;
    captionLeft?: string;
    captionRight?: string;
  };
  liveUrl?: string | null;
  repoUrl: string | null;
  paperUrl?: string | null;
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
    previewImage: {
      src: "/projects/senorita-screens.webp",
      alt: "SENORITA Android app screens showing Home menu, live order tracking, and Rewards loyalty catalog",
      captionLeft: "Home & Dine-In QR · Live Order Tracking · Rewards Loyalty",
      captionRight: "15+ Jetpack Compose Screens"
    },
    liveUrl: null,
    repoUrl:
      "https://github.com/CryGord00/UTS-UAS-MAP-Mobile-Application-Programming-",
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
    previewImage: {
      src: "/projects/wonderful-indonesia.webp",
      alt: "Wonderful Indonesia 2D pixel-art React adventure game live on Vercel"
    },
    liveUrl: "https://wonderful-indonesia-chi.vercel.app/",
    repoUrl: "https://github.com/Yogantengbanget/wonderful_indonesia",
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
      "Shipped a live hosted phishing scanner on Vercel backed by an accompanying Random Forest study achieving 88.09% accuracy (0.88 F1) across 65,040 balanced benign and phishing URLs.",
    techStack: [
      "Python",
      "Machine Learning (Scikit-learn)",
      "Vercel Python API",
      "HTML / CSS / JS"
    ],
    previewImage: {
      src: "/projects/url-phishing.webp",
      alt: "PhishGuard URL Phishing Detection System live landing page on Vercel"
    },
    liveUrl: "https://computer-securty.vercel.app/index.html",
    repoUrl: "https://github.com/CryGord00/Computer-Securty",
    paperUrl: "/papers/url-phishing-detection-paper.pdf",
    actionLabel: "Source"
  },
  {
    id: "stroke-risk-prediction-ml",
    title: "Stroke Risk Prediction (Clinical ML)",
    subtitle:
      "Comparative study of five ML algorithms predicting clinical stroke risk across 5,110 patient records.",
    meta: "Python · XGBoost · SMOTE · Academic Research Paper (UMN)",
    visualKind: "stroke-ml",
    surface: "dark",
    problem:
      "Clinical stroke datasets are heavily imbalanced and contain missing BMI records, causing naive accuracy-driven classifiers to miss high-risk stroke patients.",
    approach:
      "Co-authored an IEEE-format Machine Learning study evaluating Logistic Regression, KNN, SVM, Random Forest, and XGBoost with median BMI imputation, one-hot encoding, train-only StandardScaler and SMOTE to prevent data leakage, plus engineered cardiovascular and metabolic risk indicators.",
    result:
      "XGBoost reached the highest overall accuracy (93.84%, 0.22 precision) with age as the top predictor, while Logistic Regression achieved 0.80 recall on minority stroke cases, highlighting the precision-recall trade-off on imbalanced clinical data.",
    techStack: [
      "Python",
      "Scikit-learn & XGBoost",
      "SMOTE & Feature Engineering",
      "Jupyter Notebook"
    ],
    previewImage: {
      src: "/projects/stroke-risk-ml.png",
      alt: "Model performance comparison chart across Logistic Regression, KNN, SVM, Random Forest, and XGBoost for Stroke Risk Prediction"
    },
    liveUrl: null,
    repoUrl:
      "https://github.com/vanessavlnn/Comparative-Analysis-of-Machine-Learning-Algorithms-for-Stroke-Risk-Prediction-Using-Clinical-Data",
    paperUrl: "/papers/stroke-risk-prediction-ml-paper.pdf",
    actionLabel: "Source"
  }
];
