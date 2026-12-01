import type { Metadata } from "next";
import { Albert_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"]
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yoga-valentino.vercel.app"),
  title: `${profileData.name} | Software Engineering, Mobile & Data Portfolio`,
  description: `${profileData.heroProofLine}. ${profileData.aboutSummary}`,
  keywords: [
    "Yoga Valentino Samputra",
    "Software Engineering Intern",
    "Game Development Intern",
    "Machine Learning Intern",
    "Mobile Developer Intern",
    "Informatics Intern",
    "Universitas Multimedia Nusantara",
    "Kotlin",
    "Jetpack Compose",
    "Supabase",
    "Python",
    "HCIA-AI",
    "HCIA-openGauss"
  ],
  authors: [{ name: profileData.name, url: profileData.githubUrl }],
  openGraph: {
    url: "https://yoga-valentino.vercel.app",
    title: `${profileData.name} | ${profileData.tagline}`,
    description: profileData.heroProofLine,
    type: "website",
    locale: "en_US",
    siteName: `${profileData.name} Portfolio`,
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: `${profileData.name} - ${profileData.tagline}`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} | ${profileData.tagline}`,
    description: profileData.heroProofLine,
    images: ["/og-card.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
