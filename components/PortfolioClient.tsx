"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProfileData } from "@/data/profile";
import type { ProjectCaseStudy } from "@/data/projects";

interface PortfolioClientProps {
  profile: ProfileData;
  projects: ProjectCaseStudy[];
}

type ExperienceFilter = "All" | "Work" | "Leadership";

const NAV_ITEMS = [
  { id: "about", label: "About", href: "#about" },
  { id: "work", label: "Work", href: "#work" },
  { id: "credentials", label: "Credentials", href: "#credentials" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" }
];

function ExternalArrowIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 11L11 5" />
      <path d="M6 5H11V10" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M4 6L8 10L12 6" />
    </svg>
  );
}

function PerpusWebVisual() {
  return (
    <div
      className="w-full rounded-2xl bg-[#161617] p-5 sm:p-6 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 156"
        width="420"
        height="156"
        className="w-full h-auto"
        fill="none"
      >
        <rect x="8" y="24" width="112" height="108" rx="14" fill="#1d1d1f" stroke="#424245" strokeWidth="1.2" />
        <text x="64" y="54" textAnchor="middle" fill="#2997ff" fontSize="9.5" fontWeight="700">VERCEL WEB</text>
        <text x="64" y="76" textAnchor="middle" fill="#f5f5f7" fontSize="11.5" fontWeight="700">Admin &amp; User</text>
        <text x="64" y="96" textAnchor="middle" fill="#a1a1a6" fontSize="9.5">Login · Passkey</text>
        <text x="64" y="112" textAnchor="middle" fill="#a1a1a6" fontSize="9.5">Loans · Returns</text>

        <path d="M120 78H150" stroke="#2997ff" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M146 73L152 78L146 83" stroke="#2997ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="154" y="34" width="112" height="88" rx="14" fill="#0d1b2a" stroke="#2997ff" strokeWidth="1.4" />
        <text x="210" y="64" textAnchor="middle" fill="#2997ff" fontSize="9.5" fontWeight="700">EXPRESS API</text>
        <text x="210" y="84" textAnchor="middle" fill="#f5f5f7" fontSize="11.5" fontWeight="700">/api/books</text>
        <text x="210" y="102" textAnchor="middle" fill="#a1a1a6" fontSize="9.5">Node.js · mysql2</text>

        <path d="M266 78H296" stroke="#2997ff" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M292 73L298 78L292 83" stroke="#2997ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="300" y="24" width="112" height="108" rx="14" fill="#1d1d1f" stroke="#424245" strokeWidth="1.2" />
        <text x="356" y="54" textAnchor="middle" fill="#2997ff" fontSize="9.5" fontWeight="700">TIDB CLOUD</text>
        <text x="356" y="76" textAnchor="middle" fill="#f5f5f7" fontSize="11.5" fontWeight="700">32 Books</text>
        <text x="356" y="96" textAnchor="middle" fill="#a1a1a6" fontSize="9.5">MySQL Schema</text>
        <text x="356" y="112" textAnchor="middle" fill="#a1a1a6" fontSize="9.5">TLS Serverless</text>
      </svg>
    </div>
  );
}

function PhishingMlVisual() {
  return (
    <div
      className="w-full rounded-2xl bg-[#f5f5f7] p-5 sm:p-6 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 156"
        width="420"
        height="156"
        className="w-full h-auto"
        fill="none"
      >
        <rect x="8" y="38" width="96" height="80" rx="14" fill="#ffffff" stroke="#d2d2d7" strokeWidth="1.2" />
        <text x="56" y="68" textAnchor="middle" fill="#1d1d1f" fontSize="11" fontWeight="700">Input URL</text>
        <text x="56" y="88" textAnchor="middle" fill="#515154" fontSize="9.5">HTTPS · Domain</text>
        <text x="56" y="102" textAnchor="middle" fill="#515154" fontSize="9.5">Path &amp; TLD</text>

        <path d="M104 78H132" stroke="#0066cc" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M128 73L134 78L128 83" stroke="#0066cc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="136" y="24" width="148" height="108" rx="16" fill="#ffffff" stroke="#0066cc" strokeWidth="1.5" />
        <text x="210" y="54" textAnchor="middle" fill="#0066cc" fontSize="9.5" fontWeight="700">PYTHON ML ENGINE</text>
        <text x="210" y="76" textAnchor="middle" fill="#1d1d1f" fontSize="12" fontWeight="700">8 URL Features</text>
        <text x="210" y="96" textAnchor="middle" fill="#515154" fontSize="9.5">Length · Dots · Digits</text>
        <text x="210" y="112" textAnchor="middle" fill="#515154" fontSize="9.5">IP Check · Risk Score</text>

        <path d="M284 78H312" stroke="#0066cc" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M308 73L314 78L308 83" stroke="#0066cc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="316" y="38" width="96" height="80" rx="14" fill="#1d1d1f" />
        <text x="364" y="68" textAnchor="middle" fill="#f5f5f7" fontSize="11" fontWeight="700">Threat Result</text>
        <text x="364" y="88" textAnchor="middle" fill="#a1a1a6" fontSize="9.5">Safe / Phishing</text>
        <text x="364" y="102" textAnchor="middle" fill="#2997ff" fontSize="9.5">/api/predict</text>
      </svg>
    </div>
  );
}

function KotlinPipelineVisual() {
  return (
    <div
      className="w-full rounded-2xl bg-[#f5f5f7] p-5 sm:p-6 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 156"
        width="420"
        height="156"
        className="w-full h-auto"
        fill="none"
      >
        <rect x="8" y="42" width="88" height="72" rx="14" fill="#ffffff" stroke="#d2d2d7" strokeWidth="1.2" />
        <text x="52" y="72" textAnchor="middle" fill="#1d1d1f" fontSize="11" fontWeight="600">CSV &amp; API</text>
        <text x="52" y="90" textAnchor="middle" fill="#515154" fontSize="9.5">Raw Payloads</text>

        <path d="M96 78H126" stroke="#0066cc" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M122 73L128 78L122 83" stroke="#0066cc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="130" y="26" width="156" height="104" rx="16" fill="#ffffff" stroke="#0066cc" strokeWidth="1.5" />
        <text x="208" y="60" textAnchor="middle" fill="#0066cc" fontSize="10" fontWeight="700">DEFENSIVE KOTLIN</text>
        <text x="208" y="81" textAnchor="middle" fill="#1d1d1f" fontSize="12" fontWeight="700">Parse · Filter · Rank</text>
        <text x="208" y="102" textAnchor="middle" fill="#515154" fontSize="9.5">Null Safety · SOLID · PnL</text>

        <path d="M286 78H316" stroke="#0066cc" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M312 73L318 78L312 83" stroke="#0066cc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="320" y="42" width="92" height="72" rx="14" fill="#1d1d1f" />
        <text x="366" y="72" textAnchor="middle" fill="#f5f5f7" fontSize="11" fontWeight="700">14 Modules</text>
        <text x="366" y="90" textAnchor="middle" fill="#a1a1a6" fontSize="9.5">IF433 Verified</text>
      </svg>
    </div>
  );
}

function ArchitectureDiagramVisual() {
  return (
    <div
      className="w-full rounded-2xl bg-[#f5f5f7] p-4 sm:p-5 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 120"
        width="420"
        height="120"
        className="w-full h-auto"
        fill="none"
      >
        <rect x="8" y="26" width="88" height="68" rx="14" fill="#ffffff" stroke="#d2d2d7" strokeWidth="1.2" />
        <text x="52" y="56" textAnchor="middle" fill="#1d1d1f" fontSize="11" fontWeight="600">Case Study</text>
        <text x="52" y="74" textAnchor="middle" fill="#515154" fontSize="9.5">Banking Flow</text>

        <path d="M96 60H126" stroke="#0066cc" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M122 55L128 60L122 65" stroke="#0066cc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="130" y="16" width="156" height="88" rx="16" fill="#ffffff" stroke="#0066cc" strokeWidth="1.5" />
        <text x="208" y="46" textAnchor="middle" fill="#0066cc" fontSize="9.5" fontWeight="700">SYSTEM ARCHITECTURE</text>
        <text x="208" y="66" textAnchor="middle" fill="#1d1d1f" fontSize="12" fontWeight="700">End-to-End Pitch</text>
        <text x="208" y="84" textAnchor="middle" fill="#515154" fontSize="9.5">Feasibility · Trade-offs</text>

        <path d="M286 60H316" stroke="#0066cc" strokeWidth="1.6" strokeDasharray="3 3" />
        <path d="M312 55L318 60L312 65" stroke="#0066cc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="320" y="26" width="92" height="68" rx="14" fill="#1d1d1f" />
        <text x="366" y="56" textAnchor="middle" fill="#f5f5f7" fontSize="11" fontWeight="700">2nd Place</text>
        <text x="366" y="74" textAnchor="middle" fill="#a1a1a6" fontSize="9.5">CIMB Niaga 2025</text>
      </svg>
    </div>
  );
}

function LibraryMobileVisual() {
  return (
    <div
      className="w-full rounded-2xl bg-[#161617] p-5 sm:p-6 flex justify-center"
      aria-hidden="true"
    >
      <div className="w-[216px] rounded-[28px] bg-[#2c2c2e] p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
        <div className="rounded-[20px] bg-[#ffffff] px-3.5 py-3 text-[#1d1d1f]">
          <div className="w-12 h-1.5 rounded-full bg-[#1d1d1f] mx-auto mb-3" />
          <div className="flex items-center justify-between text-[10px] font-bold tracking-wide">
            <span className="w-4 h-4 rounded-full bg-[#f5f5f7] inline-flex items-center justify-center text-[#515154]">
              •
            </span>
            <span>LIBRARY</span>
            <span className="w-5 h-5 rounded-full bg-[#e8e8ed]" />
          </div>

          <div className="mt-3 flex flex-col items-center">
            <div className="w-24 h-24 rounded-2xl border-2 border-[#0066cc] p-2.5 flex items-center justify-center">
              <div className="w-full h-full rounded-lg bg-[#e8e8ed] grid grid-cols-3 gap-1 p-1.5">
                <span className="bg-[#1d1d1f] rounded-[2px]" />
                <span className="bg-transparent" />
                <span className="bg-[#1d1d1f] rounded-[2px]" />
                <span className="bg-transparent" />
                <span className="bg-[#1d1d1f] rounded-[2px]" />
                <span className="bg-[#1d1d1f] rounded-[2px]" />
                <span className="bg-[#1d1d1f] rounded-[2px]" />
                <span className="bg-[#1d1d1f] rounded-[2px]" />
                <span className="bg-transparent" />
              </div>
            </div>
            <span className="mt-1.5 text-[9px] font-semibold tracking-wider text-[#1d1d1f]">
              SHOW QR
            </span>
          </div>

          <div className="mt-3">
            <p className="text-[10px] font-bold text-[#1d1d1f]">Top Buku</p>
            <div className="mt-1.5 grid grid-cols-4 gap-1.5">
              <div className="h-10 rounded bg-[#f5f5f7] border border-[#d2d2d7]" />
              <div className="h-10 rounded bg-[#f5f5f7] border border-[#d2d2d7]" />
              <div className="h-10 rounded bg-[#f5f5f7] border border-[#d2d2d7]" />
              <div className="h-10 rounded bg-[#f5f5f7] border border-[#d2d2d7]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioClient({
  profile,
  projects
}: PortfolioClientProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [experienceFilter, setExperienceFilter] =
    useState<ExperienceFilter>("All");
  const [expandedProjects, setExpandedProjects] = useState<
    Record<string, boolean>
  >({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  const toggleProject = (id: string) => {
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const featuredProject = projects[0];
  const gridProjects = projects.slice(1, 5);
  const courseworkProject = projects[5];

  const visibleExperience =
    experienceFilter === "All"
      ? profile.experience
      : profile.experience.filter((item) => item.track === experienceFilter);

  const workCount = profile.experience.filter((e) => e.track === "Work").length;
  const leadershipCount = profile.experience.filter(
    (e) => e.track === "Leadership"
  ).length;

  const appleEase = [0.22, 1, 0.36, 1] as const;

  const heroMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0.96, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: appleEase }
      };

  const sectionReveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0.92, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: "some" as const },
        transition: { duration: 0.5, ease: appleEase }
      };

  const expandTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.32, ease: appleEase };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7] text-[#1d1d1f]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Slim Apple-style Translucent Global Navigation Bar */}
      <header className="sticky top-0 z-50 h-12 bg-[#161617]/92 backdrop-blur-md border-b border-white/10">
        <div className="mx-auto max-w-5xl h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 min-h-[44px] px-1 text-sm font-semibold tracking-tight text-[#f5f5f7] hover:text-white transition-colors whitespace-nowrap"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 64 64"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="64" height="64" rx="14" fill="#2c2c2e" />
              <path
                d="M13.5 18L23.5 34.5V46H28.5V34.5L38.5 18H32.8L26 29.6L19.2 18H13.5Z"
                fill="#f5f5f7"
              />
              <path
                d="M36.5 18L44 46H49L56.5 18H51.1L46.5 38.4L41.9 18H36.5Z"
                fill="#2997ff"
              />
            </svg>
            <span>{profile.shortName}</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex items-center min-h-[44px] px-3 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-[#ffffff]"
                      : "text-[#a1a1a6] hover:text-[#f5f5f7]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 min-h-[44px] px-2 text-xs font-medium text-[#66b8ff] hover:underline"
            >
              <span>GitHub</span>
              <ExternalArrowIcon />
              <span className="sr-only"> (opens in new tab)</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-overlay"
              className="md:hidden inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-3 text-xs font-medium text-[#f5f5f7] hover:text-white"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path d="M6 6L18 18M18 6L6 18" />
                ) : (
                  <path d="M4 8H20M4 16H20" />
                )}
              </svg>
              <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay Navigation Drawer (does not push hero content down) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-12 z-40">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22, ease: appleEase }}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-overlay"
              aria-label="Mobile Primary"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.26, ease: appleEase }}
              className="relative bg-[#161617] border-b border-[#2c2c2e] px-6 py-4"
            >
              <ul className="divide-y divide-[#2c2c2e]">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between min-h-[48px] text-lg font-medium transition-colors ${
                          isActive ? "text-[#2997ff]" : "text-[#f5f5f7]"
                        }`}
                      >
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between min-h-[48px] text-lg font-medium text-[#2997ff]"
                  >
                    <span>GitHub</span>
                    <ExternalArrowIcon className="w-4 h-4" />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              </ul>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>

      <main id="main-content" className="flex-1">
        {/* BAND 1: FULL-BLEED OBSIDIAN HERO (Apple.com Flagship Showcase) */}
        <section
          id="hero"
          className="bg-[#000000] text-[#f5f5f7] py-20 sm:py-28 lg:py-32 overflow-hidden"
        >
          <motion.div
            {...heroMotion}
            className="mx-auto max-w-4xl px-4 sm:px-6 text-center"
          >
            <h1 className="apple-display-hero text-[#f5f5f7]">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl sm:text-2xl font-medium text-[#a1a1a6] tracking-tight">
              {profile.tagline}
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#a1a1a6] tabular-nums max-w-2xl mx-auto">
              {profile.heroProofLine}
            </p>

            {/* Signature Apple Action Row */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#work"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors"
              >
                View Selected Work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-[#2997ff] text-[#2997ff] hover:bg-[#2997ff]/12 text-sm font-medium transition-colors"
              >
                Contact Me
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full border border-[#86868b] text-[#f5f5f7] hover:border-[#f5f5f7] text-sm font-medium transition-colors"
                >
                  <span>Download CV</span>
                  <ExternalArrowIcon />
                </a>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[#2997ff] hover:underline"
              >
                <span>GitHub</span>
                <ExternalArrowIcon />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1 min-h-[44px] text-[#2997ff] hover:underline"
              >
                <span>Send Email</span>
              </a>
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] text-[#2997ff] hover:underline"
                >
                  <span>LinkedIn</span>
                  <ExternalArrowIcon />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
            </div>
          </motion.div>
        </section>

        {/* BAND 2: ABOUT, EDUCATION & CAPABILITIES (Crisp Porcelain #f5f5f7) */}
        <motion.section
          id="about"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#f5f5f7] text-[#1d1d1f] pt-20 sm:pt-28 pb-10 sm:pb-14"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-14">
            <div className="max-w-3xl mx-auto text-center space-y-5">
              <h2 className="apple-display-section text-[#1d1d1f]">
                {profile.aboutHeading}
              </h2>
              <p className="text-lg sm:text-xl text-[#515154] leading-relaxed max-w-[62ch] mx-auto">
                {profile.aboutSummary}
              </p>
            </div>

            {/* 2-Column Borderless Pure-White Apple Spec Surfaces */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
              {/* Left Surface: Education & Coursework */}
              <div className="rounded-3xl bg-[#ffffff] p-7 sm:p-10 space-y-6">
                <div className="space-y-2.5 pb-6 border-b border-[#d2d2d7]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
                      {profile.education.institution}
                    </h3>
                    <span className="text-sm font-semibold text-[#0066cc] tabular-nums">
                      GPA {profile.education.gpa}
                    </span>
                  </div>
                  <p className="text-base text-[#515154] tabular-nums">
                    {profile.education.degree} · {profile.education.semester} ·{" "}
                    {profile.education.period}
                  </p>
                </div>

                <div className="divide-y divide-[#d2d2d7]">
                  {profile.courseworkGroups.map((group) => (
                    <div key={group.category} className="py-5 first:pt-0 last:pb-0 space-y-2">
                      <h4 className="text-sm font-semibold text-[#1d1d1f]">
                        {group.category}
                      </h4>
                      <p className="text-sm text-[#515154] leading-relaxed">
                        {group.courses.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Surface: Technical Capabilities (Hairline Spec Table, zero nested boxes) */}
              <div className="rounded-3xl bg-[#ffffff] p-7 sm:p-10 space-y-6">
                <h3 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
                  Technical Capabilities
                </h3>

                <dl className="divide-y divide-[#d2d2d7]">
                  {profile.skillGroups.map((group) => (
                    <div
                      key={group.id}
                      className="py-4 first:pt-0 last:pb-0 space-y-1.5"
                    >
                      <dt className="text-sm font-semibold text-[#1d1d1f]">
                        {group.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#0066cc]">
                        {group.items.join(" · ")}
                      </dd>
                      <dd className="text-sm text-[#515154] leading-relaxed">
                        {group.note}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </motion.section>

        {/* BAND 3: SELECTED WORK (Apple Newsroom Spotlight + Apple.com 2-Column Product Grid) */}
        <motion.section
          id="work"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#f5f5f7] text-[#1d1d1f] pt-12 sm:pt-16 pb-20 sm:pb-28"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <h2 className="apple-display-section text-[#1d1d1f]">
                Selected Work.
              </h2>
              <p className="text-base sm:text-lg text-[#515154]">
                Live full-stack web apps, Android systems, Kotlin pipelines, and competition architecture.
              </p>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {/* Flagship Full-Width Dark Spotlight Card */}
              {featuredProject && (
                <article className="rounded-3xl bg-[#161617] text-[#f5f5f7] p-7 sm:p-10 lg:p-12 space-y-8">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                    <div className="space-y-2.5 max-w-2xl">
                      <p className="text-xs font-medium text-[#a1a1a6]">
                        {featuredProject.meta}
                      </p>
                      <h3 className="apple-display-tile text-[#f5f5f7]">
                        {featuredProject.title}
                      </h3>
                      <p className="text-base sm:text-lg text-[#a1a1a6]">
                        {featuredProject.subtitle}
                      </p>
                    </div>

                    {featuredProject.repoUrl && (
                      <a
                        href={featuredProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors shrink-0 self-start lg:self-end"
                      >
                        <span>{featuredProject.actionLabel}</span>
                        <ExternalArrowIcon />
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    )}
                  </div>

                  {/* Typographic 3-Column Spec Breakdown (hairlines only, zero nested boxes) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-6 border-t border-[#2c2c2e]">
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-[#a1a1a6]">
                        Problem
                      </h4>
                      <p className="text-sm text-[#f5f5f7] leading-relaxed">
                        {featuredProject.problem}
                      </p>
                    </div>
                    <div className="space-y-1.5 md:border-l md:border-[#2c2c2e] md:pl-8">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-[#a1a1a6]">
                        Approach
                      </h4>
                      <p className="text-sm text-[#f5f5f7] leading-relaxed">
                        {featuredProject.approach}
                      </p>
                    </div>
                    <div className="space-y-1.5 md:border-l md:border-[#2c2c2e] md:pl-8">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-[#a1a1a6]">
                        Outcome
                      </h4>
                      <p className="text-sm text-[#f5f5f7] leading-relaxed">
                        {featuredProject.result}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#2c2c2e] flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-[#a1a1a6]">
                      {featuredProject.techStack.join(" · ")}
                    </p>

                    {featuredProject.evidenceFiles && (
                      <button
                        type="button"
                        aria-expanded={Boolean(expandedProjects[featuredProject.id])}
                        onClick={() => toggleProject(featuredProject.id)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-medium text-[#2997ff] hover:underline active:scale-[0.98] transition-transform"
                      >
                        <span>
                          {expandedProjects[featuredProject.id]
                            ? "Hide Source Files"
                            : `Inspect ${featuredProject.evidenceFiles.length} Source Modules`}
                        </span>
                        <ChevronIcon open={Boolean(expandedProjects[featuredProject.id])} />
                      </button>
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {expandedProjects[featuredProject.id] &&
                      featuredProject.evidenceFiles && (
                        <motion.div
                          key="featured-sources"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={expandTransition}
                          className="overflow-hidden"
                        >
                          <ul className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-[#a1a1a6]">
                            {featuredProject.evidenceFiles.map((file) => (
                              <li key={file}>{file}</li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                  </AnimatePresence>
                </article>
              )}

              {/* 2-Column Monumental Apple.com Product Showcase Tiles */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-start">
                {gridProjects.map((project) => {
                  const isDark = project.surface === "dark";
                  const isOpen = Boolean(expandedProjects[project.id]);
                  return (
                    <article
                      key={project.id}
                      className={`rounded-3xl p-7 sm:p-9 flex flex-col gap-6 transition-shadow duration-300 ${
                        isDark
                          ? "bg-[#000000] text-[#f5f5f7]"
                          : "bg-[#ffffff] text-[#1d1d1f]"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="space-y-2 text-center">
                          <p
                            className={`text-xs font-medium ${
                              isDark ? "text-[#a1a1a6]" : "text-[#515154]"
                            }`}
                          >
                            {project.meta}
                          </p>
                          <h3 className="apple-display-tile">
                            {project.title}
                          </h3>
                          <p
                            className={`text-base max-w-md mx-auto ${
                              isDark ? "text-[#a1a1a6]" : "text-[#515154]"
                            }`}
                          >
                            {project.subtitle}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors"
                            >
                              <span>Live Demo</span>
                              <ExternalArrowIcon />
                              <span className="sr-only"> (opens in new tab)</span>
                            </a>
                          )}

                          {project.repoUrl ? (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 min-h-[44px] text-sm font-medium hover:underline ${
                                isDark ? "text-[#2997ff]" : "text-[#0066cc]"
                              }`}
                            >
                              <span>{project.actionLabel}</span>
                              <ExternalArrowIcon />
                              <span className="sr-only"> (opens in new tab)</span>
                            </a>
                          ) : (
                            <a
                              href={`mailto:${profile.email}?subject=${encodeURIComponent(
                                `Requesting Summary: ${project.title}`
                              )}`}
                              className={`inline-flex items-center gap-1 min-h-[44px] text-sm font-medium hover:underline ${
                                isDark ? "text-[#2997ff]" : "text-[#0066cc]"
                              }`}
                            >
                              <span>{project.actionLabel}</span>
                            </a>
                          )}

                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => toggleProject(project.id)}
                            className={`inline-flex items-center gap-1 min-h-[44px] text-sm font-medium hover:underline active:scale-[0.98] transition-transform ${
                              isDark ? "text-[#f5f5f7]" : "text-[#1d1d1f]"
                            }`}
                          >
                            <span>{isOpen ? "Hide Details" : "Read Details"}</span>
                            <ChevronIcon open={isOpen} />
                          </button>
                        </div>
                      </div>

                      {project.visualKind === "perpus3-web" && (
                        <PerpusWebVisual />
                      )}
                      {project.visualKind === "phishing-ml" && (
                        <PhishingMlVisual />
                      )}
                      {project.visualKind === "kotlin-pipeline" && (
                        <KotlinPipelineVisual />
                      )}
                      {project.visualKind === "library-mobile" && (
                        <LibraryMobileVisual />
                      )}

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={`${project.id}-details`}
                            initial={{ height: 0, opacity: 0, y: -6 }}
                            animate={{ height: "auto", opacity: 1, y: 0 }}
                            exit={{ height: 0, opacity: 0, y: -6 }}
                            transition={expandTransition}
                            className="overflow-hidden"
                          >
                            <div
                              className={`pt-5 border-t space-y-3 text-sm leading-relaxed ${
                                isDark
                                  ? "border-[#2c2c2e] text-[#f5f5f7]"
                                  : "border-[#d2d2d7] text-[#1d1d1f]"
                              }`}
                            >
                              <p>
                                <strong className="font-semibold">Problem: </strong>
                                {project.problem}
                              </p>
                              <p>
                                <strong className="font-semibold">Approach: </strong>
                                {project.approach}
                              </p>
                              <p>
                                <strong className="font-semibold">Result: </strong>
                                {project.result}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  );
                })}
              </div>

              {/* Apple Newsroom Compact Editorial Row: CIMB Niaga Pitch */}
              {courseworkProject && (
                <article className="rounded-3xl bg-[#ffffff] text-[#1d1d1f] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-2.5">
                    <p className="text-xs font-medium text-[#515154]">
                      {courseworkProject.meta}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1d1d1f]">
                      {courseworkProject.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#515154] leading-relaxed max-w-[58ch]">
                      {courseworkProject.approach}
                    </p>
                    <div className="pt-2">
                      <a
                        href={`mailto:${profile.email}?subject=${encodeURIComponent(
                          `Requesting Summary: ${courseworkProject.title}`
                        )}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border border-[#6e6e73] text-[#1d1d1f] hover:border-[#0066cc] hover:text-[#0066cc] text-sm font-medium transition-colors"
                      >
                        {courseworkProject.actionLabel}
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <ArchitectureDiagramVisual />
                  </div>
                </article>
              )}
            </div>
          </div>
        </motion.section>

        {/* BAND 4: CREDENTIALS & RECOGNITION (Full-Bleed Pure Black Keynote Band) */}
        <motion.section
          id="credentials"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#000000] text-[#f5f5f7] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-12">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <h2 className="apple-display-section text-[#f5f5f7]">
                Credentials &amp; Recognition.
              </h2>
              <p className="text-base sm:text-lg text-[#a1a1a6]">
                National engineering competition honors and Huawei ICT Academy certifications.
              </p>
            </div>

            <ol className="divide-y divide-[#2c2c2e] border-t border-b border-[#2c2c2e]">
              {profile.credentials.map((cred) => (
                <li
                  key={cred.id}
                  className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <div className="md:col-span-4 space-y-1">
                    <p className="text-sm font-semibold text-[#2997ff] tabular-nums">
                      {cred.year} · {cred.issuer}
                    </p>
                    <p className="text-sm text-[#a1a1a6]">{cred.category}</p>
                  </div>

                  <div className="md:col-span-8 space-y-2.5">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f5f5f7]">
                      {cred.title}
                    </h3>
                    <p className="text-base text-[#a1a1a6] leading-relaxed max-w-[60ch]">
                      {cred.summary}
                    </p>
                    {cred.credentialUrl && (
                      <a
                        href={cred.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-[#2997ff] hover:underline"
                      >
                        <span>Verify Credential</span>
                        <ExternalArrowIcon />
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </motion.section>

        {/* BAND 5: EXPERIENCE & LEADERSHIP (Apple Newsroom "More from..." List with Segmented Control) */}
        <motion.section
          id="experience"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#f5f5f7] text-[#1d1d1f] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-2">
                <h2 className="apple-display-section text-[#1d1d1f]">
                  Experience &amp; Leadership.
                </h2>
                <p className="text-base text-[#515154]">
                  Quantitative tutoring, live media operations, and university committees.
                </p>
              </div>

              {/* Apple-style Segmented Control with Spring Pill */}
              <div
                role="group"
                aria-label="Filter experience by track"
                className="inline-flex items-center p-1 rounded-full bg-[#e8e8ed] self-start sm:self-auto"
              >
                {(
                  [
                    { id: "All", label: `All (${profile.experience.length})` },
                    { id: "Work", label: `Work (${workCount})` },
                    { id: "Leadership", label: `Leadership (${leadershipCount})` }
                  ] as const
                ).map((tab) => {
                  const active = experienceFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setExperienceFilter(tab.id)}
                      className={`relative min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-medium transition-colors tabular-nums ${
                        active
                          ? "text-[#1d1d1f]"
                          : "text-[#515154] hover:text-[#1d1d1f]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="experience-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                          className="absolute inset-0 rounded-full bg-[#ffffff] shadow-xs"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl bg-[#ffffff] px-6 sm:px-10 divide-y divide-[#d2d2d7] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleExperience.map((item) => (
                  <motion.article
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: appleEase }
                    }
                    className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
                  >
                    <div className="md:col-span-4 space-y-0.5">
                      <p className="text-sm font-semibold text-[#1d1d1f] tabular-nums">
                        {item.period}
                      </p>
                      <p className="text-xs text-[#515154]">
                        {item.track} · {item.location}
                      </p>
                    </div>

                    <div className="md:col-span-8 space-y-1.5">
                      <h3 className="text-lg font-bold tracking-tight text-[#1d1d1f]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-[#0066cc]">
                        {item.organization}
                      </p>
                      <p className="text-sm sm:text-base text-[#515154] leading-relaxed max-w-[60ch]">
                        {item.summary}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        {/* BAND 6: DIRECT CONTACT (Pure White Apple Callout) */}
        <motion.section
          id="contact"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#ffffff] text-[#1d1d1f] py-20 sm:py-28 border-t border-[#d2d2d7]"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
            <h2 className="apple-display-section text-[#1d1d1f]">
              Open for Software Engineering, Mobile, Data, and IT internships.
            </h2>
            <p className="text-base sm:text-lg text-[#515154] max-w-[54ch] mx-auto leading-relaxed">
              Based in {profile.location}. Reach out directly to discuss internship roles or request academic transcripts and Huawei certificates.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors"
              >
                Send Email
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-[#6e6e73] text-[#1d1d1f] hover:border-[#0066cc] hover:text-[#0066cc] text-sm font-medium transition-colors"
              >
                {copiedEmail ? "Email Copied" : "Copy Email"}
              </button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] px-4 text-sm font-medium text-[#0066cc] hover:underline"
              >
                <span>GitHub</span>
                <ExternalArrowIcon />
                <span className="sr-only"> (opens in new tab)</span>
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] px-4 text-sm font-medium text-[#0066cc] hover:underline"
                >
                  <span>LinkedIn</span>
                  <ExternalArrowIcon />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
            </div>

            <p className="text-sm text-[#515154] select-all">{profile.email}</p>

            <div aria-live="polite" className="sr-only">
              {copiedEmail ? `Copied ${profile.email} to clipboard.` : ""}
            </div>
          </div>
        </motion.section>
      </main>

      {/* Apple-Style Understated Footer */}
      <footer className="bg-[#f5f5f7] text-[#515154] border-t border-[#d2d2d7] py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <p className="text-[#515154]">
            {profile.name} · S1 Informatics, Universitas Multimedia Nusantara
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#hero" className="min-h-[44px] inline-flex items-center hover:text-[#1d1d1f]">
              Top
            </a>
            <a href="#about" className="min-h-[44px] inline-flex items-center hover:text-[#1d1d1f]">
              About
            </a>
            <a href="#work" className="min-h-[44px] inline-flex items-center hover:text-[#1d1d1f]">
              Work
            </a>
            <a href="#credentials" className="min-h-[44px] inline-flex items-center hover:text-[#1d1d1f]">
              Credentials
            </a>
            <a href="#experience" className="min-h-[44px] inline-flex items-center hover:text-[#1d1d1f]">
              Experience
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1 hover:text-[#1d1d1f]"
            >
              <span>GitHub</span>
              <ExternalArrowIcon className="w-3 h-3" />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1 hover:text-[#1d1d1f]"
              >
                <span>LinkedIn</span>
                <ExternalArrowIcon className="w-3 h-3" />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
