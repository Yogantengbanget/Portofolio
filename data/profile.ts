export interface CourseworkGroup {
  category: string;
  courses: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
  note: string;
}

export interface CredentialDetail {
  problem: string;
  approach: string;
  outcome: string;
  pillars: { label: string; detail: string }[];
  inquiryLabel: string;
}

export interface CredentialItem {
  id: string;
  year: string;
  title: string;
  issuer: string;
  category: string;
  summary: string;
  details?: CredentialDetail;
  credentialUrl: string | null;
  credentialLabel?: string;
  secondaryUrl?: string | null;
  secondaryLabel?: string;
}

export interface ExperiencePhoto {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  track: "Work" | "Leadership";
  summary: string;
  photo?: ExperiencePhoto;
}

export interface ProfileData {
  name: string;
  shortName: string;
  tagline: string;
  roleLine: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string | null;
  // TODO: Setelah CV PDF dibersihkan (hapus nomor HP publik & teks placeholder), simpan di public/ lalu isi path-nya di sini
  resumeUrl: string | null;
  heroProofLine: string;
  aboutHeading: string;
  aboutSummary: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    semester: string;
    gpa: string;
  };
  courseworkGroups: CourseworkGroup[];
  skillGroups: SkillGroup[];
  credentials: CredentialItem[];
  experience: ExperienceItem[];
}

export const profileData: ProfileData = {
  name: "Yoga Valentino Samputra",
  shortName: "Yoga Valentino",
  tagline: "Software Engineering, Mobile Systems, and Data.",
  roleLine:
    "Open for Software Engineering, Game Development, and Applied ML internships",
  location: "Depok, Indonesia",
  email: "yogavalentinosamputras@gmail.com",
  githubUrl: "https://github.com/Yogantengbanget",
  linkedinUrl: "https://www.linkedin.com/in/yoga-valentino-samputra-08309630b/",
  // TODO: Isi path file CV PDF final di public/ (misal "/CV-Yoga-Valentino.pdf")
  resumeUrl: null,
  heroProofLine:
    "S1 Informatics, UMN (GPA 3.72) · 2nd Place CIMB Niaga 2025 · Huawei HCIA-AI & openGauss",
  aboutHeading: "Building reliable software across mobile, web, and data.",
  aboutSummary:
    "I am a fifth-semester Informatics undergraduate at Universitas Multimedia Nusantara focused on software engineering, Android development, relational databases, and applied AI. I build full-stack web apps with Node.js and MySQL, cloud-backed Jetpack Compose apps with Supabase, and Python machine learning tools grounded in clean architecture.",
  education: {
    degree: "S1 Informatics (Computer Science)",
    institution: "Universitas Multimedia Nusantara",
    period: "2024 - Present",
    semester: "Semester 5",
    gpa: "3.72 / 4.00"
  },
  courseworkGroups: [
    {
      category: "Software Engineering, Mobile & Web",
      courses: [
        "Software Engineering & Project Management",
        "Object-Oriented Programming",
        "Mobile Application Programming",
        "Advanced Web Programming",
        "Computer Security",
        "Human-Computer Interaction"
      ]
    },
    {
      category: "Data, Databases & Artificial Intelligence",
      courses: [
        "Algorithms & Data Structures",
        "Database Systems",
        "Artificial Intelligence",
        "Machine Learning",
        "Deep Learning"
      ]
    }
  ],
  skillGroups: [
    {
      id: "languages",
      label: "Languages",
      items: ["Kotlin", "Python", "C#"],
      note: "Applied across Android apps, applied machine learning tools, and object-oriented systems."
    },
    {
      id: "mobile-backend",
      label: "Web, Mobile & Cloud",
      items: [
        "Jetpack Compose & MVVM",
        "Node.js & Express",
        "Supabase & Vercel",
        "React, React Native & Expo",
        "Git & GitHub"
      ],
      note: "Deployed live cloud web apps, Android Supabase integration, and REST endpoints."
    },
    {
      id: "data-ai",
      label: "Databases & AI",
      items: [
        "MySQL",
        "openGauss (HCIA V1.0)",
        "Huawei HCIA-AI V4.0",
        "Scikit-learn & Python API",
        "SOLID Design"
      ],
      note: "Relational schema design, ML URL feature extraction, and Huawei ICT Academy certificates."
    },
    {
      id: "communication",
      label: "Leadership & Delivery",
      items: [
        "Technical Pitching",
        "Math & Logic Tutoring",
        "Public Speaking",
        "Team Collaboration",
        "English Communication"
      ],
      note: "Proven at CIMB Niaga (2nd Place), freshmen mentorship, and classroom tutoring."
    }
  ],
  credentials: [
    {
      id: "cimb-niaga-2025",
      year: "2025",
      title: "2nd Place, Pitching Day: From Classroom to Boardroom",
      issuer: "CIMB Niaga × UMN",
      category: "Competition Award",
      summary:
        "Awarded 2nd Place ('Solving Real World Problems') with teammates Vanessa Valendhita Santoso, Nanda Valeri, and Lintang Balakosa Ardhana for our CIMB Niaga Digital Banking & AI e-KYC mobile app.",
      credentialUrl: "/certificates/cimb-niaga-2nd-place-2025.pdf"
    },
    {
      id: "hcia-opengauss-v1",
      year: "Oct 2025",
      title: "HCIA-openGauss V1.0 (Database Architecture & Operations)",
      issuer: "Huawei ICT Academy",
      category: "Certificate of Completion",
      summary:
        "Completed the Huawei ICT Academy course and exam covering relational database fundamentals, openGauss architecture, system deployment, SQL execution, and operational administration. Certificate Code: 20251029000171.",
      credentialUrl: "/certificates/hcia-opengauss-v1-2025.jpg"
    },
    {
      id: "hcia-ai-v4",
      year: "Oct 2025",
      title: "HCIA-AI V4.0 (Artificial Intelligence)",
      issuer: "Huawei ICT Academy",
      category: "Certificate of Completion",
      summary:
        "Completed the Huawei ICT Academy course and exam covering artificial intelligence fundamentals, machine learning algorithms, and neural network workflows. Certificate Code: ICT20251028003673.",
      credentialUrl: "/certificates/hcia-ai-v4-2025.jpg"
    },
    {
      id: "stroke-risk-ml-paper-2026",
      year: "2026",
      title:
        "Comparative Analysis of Machine Learning Algorithms for Stroke Risk Prediction Using Clinical Data",
      issuer: "Universitas Multimedia Nusantara",
      category: "Academic Research Paper",
      summary:
        "Co-authored a Machine Learning study comparing Logistic Regression, KNN, SVM, Random Forest, and XGBoost on 5,110 clinical records with median imputation, train-only StandardScaler and SMOTE, and engineered cardiovascular/metabolic risk features. XGBoost reached 93.84% accuracy (0.22 precision), while Logistic Regression achieved 0.80 recall on minority stroke cases.",
      credentialUrl: "/papers/stroke-risk-prediction-ml-paper.pdf",
      credentialLabel: "Read Paper (PDF)",
      secondaryUrl:
        "https://github.com/vanessavlnn/Comparative-Analysis-of-Machine-Learning-Algorithms-for-Stroke-Risk-Prediction-Using-Clinical-Data",
      secondaryLabel: "Source Code (Notebook)"
    }
  ],
  experience: [
    {
      id: "math-tutor-2026",
      role: "Mathematics & Logic Tutor",
      organization: "Miss Susan Learning Center",
      period: "2026 - Present",
      location: "Indonesia",
      track: "Work",
      summary:
        "Teach mathematics and logical reasoning by breaking complex calculations into structured steps while developing clear public speaking and interactive instruction."
    },
    {
      id: "media-team-2026",
      role: "Media Team Member",
      organization: "Al Bahjah Tangerang",
      period: "2026 - Present",
      location: "Tangerang",
      track: "Work",
      summary:
        "Operate live streaming broadcasts, capture documentary photography, edit publication videos, and design posters, flyers, and banners."
    },
    {
      id: "pic-informatika-2026",
      role: "Person in Charge (PIC)",
      organization: "Perkenalan Prodi Informatika UMN",
      period: "2026",
      location: "UMN",
      track: "Leadership",
      summary:
        "Mentored incoming Informatics freshmen, facilitated group communication, and guided students through orientation sessions.",
      photo: {
        src: "/experience/pic-informatika-2026.webp",
        alt: "Perkenalan Prodi Informatika UMN PIC committee team photo inside lecture theatre",
        objectPosition: "50% 66%"
      }
    },
    {
      id: "umn-festival-2025",
      role: "Equipment & Logistics Division",
      organization: "UMN Festival 2025",
      period: "2025",
      location: "UMN",
      track: "Leadership",
      summary:
        "Managed event logistics, inventory readiness, and cross-division coordination for large-scale campus festival operations.",
      photo: {
        src: "/experience/umn-festival-2025.webp",
        alt: "UMN Festival 2025 Equipment and Logistics committee crew photo at outdoor festival grounds",
        objectPosition: "50% 56%"
      }
    },
    {
      id: "fikom-night-2025",
      role: "Fresh Money (Fundraising & Sponsorship)",
      organization: "FIKOM NIGHT 2025",
      period: "2025",
      location: "UMN",
      track: "Leadership",
      summary:
        "Executed fundraising initiatives and contacted potential sponsors to finance faculty event operations.",
      photo: {
        src: "/experience/fikom-night-2025.webp",
        alt: "FIKOM NIGHT 2025 Fresh Money fundraising division team photo at UMN campus",
        objectPosition: "50% 34%"
      }
    }
  ]
};
