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
  title: `${profileData.name} | Software Engineering, Mobile & Data Portfolio`,
  description: `${profileData.heroProofLine}. ${profileData.aboutSummary}`,
  keywords: [
    "Yoga Valentino Samputra",
    "Software Engineering Intern",
    "Mobile Developer Intern",
    "Informatics Intern",
    "Data Intern",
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
    title: `${profileData.name} | ${profileData.tagline}`,
    description: profileData.heroProofLine,
    type: "website",
    locale: "en_US",
    siteName: `${profileData.name} Portfolio`
  },
  twitter: {
    card: "summary",
    title: `${profileData.name} | ${profileData.tagline}`,
    description: profileData.heroProofLine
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
