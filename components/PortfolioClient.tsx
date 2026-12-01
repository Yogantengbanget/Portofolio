"use client";

import React, { useState, useEffect, useRef } from "react";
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

function MailIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="3.5" width="12" height="9" rx="1.75" />
      <path d="M2.5 4.5L8 8.75L13.5 4.5" />
    </svg>
  );
}

function CheckIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
    </svg>
  );
}

function GitHubIcon({ className = "w-[18px] h-[18px]" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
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

function MobileScreensShowcase({
  src,
  alt,
  captionLeft,
  captionRight
}: {
  src: string;
  alt: string;
  captionLeft?: string;
  captionRight?: string;
}) {
  return (
    <figure className="w-full space-y-2.5">
      <img
        src={src}
        alt={alt}
        width={1200}
        height={600}
        loading="lazy"
        className="w-full aspect-[2/1] object-cover rounded-2xl border border-[#2c2c2e] block"
      />
      {(captionLeft || captionRight) && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#a1a1a6]">
          <span>{captionLeft}</span>
          <span>{captionRight}</span>
        </figcaption>
      )}
    </figure>
  );
}

function SpotlightProjectCard({
  project,
  isOpen,
  onToggle,
  expandTransition
}: {
  project: ProjectCaseStudy;
  isOpen: boolean;
  onToggle: () => void;
  expandTransition: { duration: number; ease?: readonly [number, number, number, number] };
}) {
  return (
    <article className="rounded-3xl bg-[#161617] text-[#f5f5f7] p-6 sm:p-10 lg:p-12 space-y-7">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-medium text-[#a1a1a6]">{project.meta}</p>
          <h3 className="apple-display-tile text-[#f5f5f7]">{project.title}</h3>
          <p className="text-base sm:text-lg text-[#a1a1a6]">
            {project.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-end">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors"
            >
              <span>{project.actionLabel}</span>
              <ExternalArrowIcon />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          )}
          {project.commitsUrl && (
            <a
              href={project.commitsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full border border-[#86868b] text-[#f5f5f7] hover:border-[#2997ff] hover:text-[#2997ff] text-sm font-medium transition-colors"
            >
              <span>{project.commitsLabel ?? "My Commits"}</span>
              <ExternalArrowIcon />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          )}
          {project.certificateUrl && (
            <a
              href={project.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full border border-[#86868b] text-[#f5f5f7] hover:border-[#2997ff] hover:text-[#2997ff] text-sm font-medium transition-colors"
            >
              <span>{project.certificateLabel ?? "Certificate"}</span>
              <ExternalArrowIcon />
              <span className="sr-only"> (opens PDF in new tab)</span>
            </a>
          )}
        </div>
      </div>

      {project.previewImage && (
        <MobileScreensShowcase
          src={project.previewImage.src}
          alt={project.previewImage.alt}
          captionLeft={project.previewImage.captionLeft}
          captionRight={project.previewImage.captionRight}
        />
      )}

      {/* Typographic 3-Column Spec Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-6 border-t border-[#2c2c2e]">
        <div className="space-y-1.5">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-[#a1a1a6]">
            Problem
          </h4>
          <p className="text-sm text-[#f5f5f7] leading-relaxed max-w-[65ch]">
            {project.problem}
          </p>
        </div>
        <div className="space-y-1.5 md:border-l md:border-[#2c2c2e] md:pl-8">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-[#a1a1a6]">
            Approach
          </h4>
          <p className="text-sm text-[#f5f5f7] leading-relaxed max-w-[65ch]">
            {project.approach}
          </p>
        </div>
        <div className="space-y-1.5 md:border-l md:border-[#2c2c2e] md:pl-8">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-[#a1a1a6]">
            Outcome
          </h4>
          <p className="text-sm text-[#f5f5f7] leading-relaxed max-w-[65ch]">
            {project.result}
          </p>
        </div>
      </div>

      <div className="pt-5 border-t border-[#2c2c2e] flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#a1a1a6]">{project.techStack.join(" · ")}</p>

        {project.evidenceFiles && (
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-medium text-[#2997ff] hover:underline active:scale-[0.98] transition-transform"
          >
            <span>
              {isOpen
                ? "Hide Source Files"
                : `Inspect ${project.evidenceFiles.length} Source Modules`}
            </span>
            <ChevronIcon open={isOpen} />
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {isOpen && project.evidenceFiles && (
          <motion.div
            key={`${project.id}-sources`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={expandTransition}
            className="overflow-hidden"
          >
            <ul className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono">
              {project.evidenceFiles.map((file) => (
                <li key={file.path}>
                  {project.repoUrl ? (
                    <a
                      href={`${project.repoUrl}/blob/main/${file.path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[36px] text-[#2997ff] hover:underline"
                    >
                      <span>{file.label}</span>
                      <ExternalArrowIcon className="w-3 h-3" />
                      <span className="sr-only">
                        {" "}
                        (opens source file on GitHub)
                      </span>
                    </a>
                  ) : (
                    <span className="text-[#a1a1a6]">{file.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

function LiveAppScreenshotVisual({
  src,
  alt,
  urlLabel,
  href,
  isDark
}: {
  src: string;
  alt: string;
  urlLabel: string;
  href: string;
  isDark: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block w-full rounded-2xl overflow-hidden border transition-colors ${
        isDark
          ? "bg-[#161617] border-[#2c2c2e] hover:border-[#2997ff]"
          : "bg-[#f5f5f7] border-[#d2d2d7] hover:border-[#0066cc]"
      }`}
    >
      <div
        className={`px-3.5 py-2 border-b flex items-center justify-between gap-2 text-xs font-mono ${
          isDark
            ? "border-[#2c2c2e] text-[#a1a1a6]"
            : "border-[#d2d2d7] text-[#515154]"
        }`}
      >
        <span className="truncate">{urlLabel}</span>
        <ExternalArrowIcon className="w-3 h-3 shrink-0 opacity-75 group-hover:opacity-100" />
      </div>
      <img
        src={src}
        alt={alt}
        width={960}
        height={600}
        loading="lazy"
        className="w-full aspect-[16/10] object-cover object-top block"
      />
      <span className="sr-only"> (opens live demo in new tab)</span>
    </a>
  );
}

function HeroShowcaseStrip() {
  return (
    <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5 text-left">
      <figure>
        <img
          src="/projects/perpus-3.webp"
          alt="Perpus-3 live school library portal on Vercel"
          width={960}
          height={600}
          className="w-full aspect-[16/10] object-cover object-top rounded-2xl border border-[#2c2c2e] block"
        />
        <figcaption className="mt-2 flex items-baseline justify-between gap-2 text-xs">
          <span className="font-semibold text-[#f5f5f7]">Perpus-3</span>
          <span className="text-[#a1a1a6]">Live Web · TiDB</span>
        </figcaption>
      </figure>

      <figure>
        <img
          src="/projects/wonderful-indonesia.webp"
          alt="Wonderful Indonesia 2D pixel-art React adventure game live on Vercel"
          width={960}
          height={600}
          className="w-full aspect-[16/10] object-cover object-top rounded-2xl border border-[#2c2c2e] block"
        />
        <figcaption className="mt-2 flex items-baseline justify-between gap-2 text-xs">
          <span className="font-semibold text-[#f5f5f7]">
            Wonderful Indonesia
          </span>
          <span className="text-[#a1a1a6]">Live 2D Game</span>
        </figcaption>
      </figure>

      <figure className="col-span-2 sm:col-span-1">
        <img
          src="/projects/senorita-hero.webp"
          alt="SENORITA Android app screens showing Home menu and Rewards loyalty catalog"
          width={960}
          height={600}
          className="w-full aspect-[16/10] object-cover object-top rounded-2xl border border-[#2c2c2e] block"
        />
        <figcaption className="mt-2 flex items-baseline justify-between gap-2 text-xs">
          <span className="font-semibold text-[#f5f5f7]">SENORITA</span>
          <span className="text-[#a1a1a6]">Android · Supabase</span>
        </figcaption>
      </figure>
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
  const [copyFailed, setCopyFailed] = useState(false);
  const [activePhoto, setActivePhoto] = useState<{
    src: string;
    alt: string;
    title: string;
    subtitle: string;
  } | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileDrawerRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);

  const toggleProject = (id: string) => {
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Body scroll lock + Escape close for photo lightbox
  useEffect(() => {
    if (!activePhoto) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActivePhoto(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhoto]);

  // Body scroll lock + keyboard focus trap for mobile navigation dialog
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const firstLink = mobileDrawerRef.current?.querySelector<HTMLElement>(
        "a[href], button:not(:disabled)"
      );
      firstLink?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && mobileDrawerRef.current) {
        const focusables = [
          ...(menuButtonRef.current ? [menuButtonRef.current] : []),
          ...Array.from(
            mobileDrawerRef.current.querySelectorAll<HTMLElement>(
              "a[href], button:not(:disabled)"
            )
          )
        ];
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  // Deterministic scroll-spy that tracks arbitrarily tall sections accurately
  useEffect(() => {
    const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollTop = Math.max(
        window.scrollY,
        document.documentElement.scrollTop
      );
      const nearBottom =
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 100;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const thresholdOffset = Math.min(260, Math.round(window.innerHeight * 0.32));
      let current = "hero";
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= thresholdOffset) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    const onScrollOrResize = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("scrollend", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("scrollend", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyFailed(false);
      setCopiedEmail(true);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 3000);
    } catch {
      setCopiedEmail(false);
      setCopyFailed(true);
    }
  };

  const featuredProject = projects[0];
  const gridProjects = projects.slice(1, 3);
  const editorialProject = projects[3];
  const secondarySpotlight = projects[4];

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
            className="inline-flex items-center gap-2 min-h-[44px] px-1 text-sm font-semibold tracking-tight text-[#f5f5f7] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-offset-[-2px]"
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
                  className={`inline-flex items-center min-h-[44px] px-3 text-xs font-medium transition-colors focus-visible:outline-offset-[-2px] ${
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
              aria-label="GitHub profile (opens in new tab)"
              title="GitHub"
              className="hidden md:inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full text-[#a1a1a6] hover:text-[#ffffff] transition-colors focus-visible:outline-offset-[-2px]"
            >
              <GitHubIcon className="w-[18px] h-[18px]" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-overlay"
              className="md:hidden inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-3 text-xs font-medium text-[#f5f5f7] hover:text-white focus-visible:outline-offset-[-2px]"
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

      {/* Mobile Overlay Navigation Dialog */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="md:hidden fixed inset-0 top-12 z-40"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: appleEase }
              }
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => {
                setMobileMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-hidden="true"
            />
            <motion.nav
              ref={mobileDrawerRef}
              id="mobile-nav-overlay"
              aria-label="Mobile Primary"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.26, ease: appleEase }
              }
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
                    className="flex items-center justify-between min-h-[48px] text-lg font-medium text-[#f5f5f7]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <GitHubIcon className="w-5 h-5" />
                      <span>GitHub</span>
                    </span>
                    <ExternalArrowIcon className="w-4 h-4 text-[#a1a1a6]" />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              </ul>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>

      <main id="main-content" className="flex-1">
        {/* BAND 1: FULL-BLEED OBSIDIAN HERO */}
        <section
          id="hero"
          className="bg-[#000000] text-[#f5f5f7] min-h-[540px] sm:min-h-[min(calc(100svh-3rem),760px)] flex items-center py-14 sm:py-16 overflow-hidden"
        >
          <motion.div
            {...heroMotion}
            className="mx-auto max-w-4xl w-full px-4 sm:px-6 text-center"
          >
            <h1 className="apple-display-hero text-[#f5f5f7]">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl sm:text-2xl font-medium text-[#a1a1a6] tracking-tight text-balance">
              {profile.tagline}
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#a1a1a6] tabular-nums max-w-2xl mx-auto text-balance">
              {profile.heroProofLine}
            </p>

            {/* Focused Hero Action Row (<= 3 primary choices) */}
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
              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full border border-[#86868b] text-[#f5f5f7] hover:border-[#f5f5f7] text-sm font-medium transition-colors"
                >
                  <span>Download CV</span>
                  <ExternalArrowIcon />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : (
                profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[44px] px-3 text-sm font-medium text-[#2997ff] hover:underline"
                  >
                    <span>LinkedIn</span>
                    <ExternalArrowIcon />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                )
              )}
            </div>

            <HeroShowcaseStrip />
          </motion.div>
        </section>

        {/* BAND 2: ABOUT, EDUCATION & CAPABILITIES (Crisp Porcelain #f5f5f7) */}
        <motion.section
          id="about"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#f5f5f7] text-[#1d1d1f] pt-14 sm:pt-24 pb-8 sm:pb-12"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10 sm:space-y-14">
            <div className="max-w-3xl mx-auto text-left sm:text-center space-y-4 sm:space-y-5">
              <h2 className="apple-display-section text-[#1d1d1f]">
                {profile.aboutHeading}
              </h2>
              <p className="text-base sm:text-xl text-[#515154] leading-relaxed max-w-[62ch] sm:mx-auto">
                {profile.aboutSummary}
              </p>
            </div>

            {/* 2-Column Borderless Pure-White Apple Spec Surfaces */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-stretch">
              {/* Left Surface: Education & Coursework */}
              <div className="rounded-3xl bg-[#ffffff] p-6 sm:p-10 flex flex-col gap-6">
                <div className="space-y-2.5 pb-6 border-b border-[#d2d2d7]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
                      {profile.education.institution}
                    </h3>
                    <span className="text-xs font-semibold text-[#1d1d1f] bg-[#f5f5f7] px-3 py-1 rounded-full tabular-nums">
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
                    <div
                      key={group.category}
                      className="py-5 first:pt-0 last:pb-0 space-y-2"
                    >
                      <h4 className="text-sm font-semibold text-[#1d1d1f]">
                        {group.category}
                      </h4>
                      <p className="text-sm text-[#515154] leading-relaxed max-w-[65ch]">
                        {group.courses.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Surface: Capabilities & Skills */}
              <div className="rounded-3xl bg-[#ffffff] p-6 sm:p-10 flex flex-col gap-6">
                <h3 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
                  Capabilities &amp; Skills
                </h3>

                <dl className="divide-y divide-[#d2d2d7]">
                  {profile.skillGroups.map((group) => (
                    <div
                      key={group.id}
                      className="py-4 first:pt-0 last:pb-0 space-y-1.5"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#515154]">
                        {group.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[#1d1d1f] max-w-[65ch]">
                        {group.items.join(" · ")}
                      </dd>
                      <dd className="text-sm text-[#515154] leading-relaxed max-w-[65ch]">
                        {group.note}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </motion.section>

        {/* BAND 3: SELECTED WORK (Flagship Spotlight + 2-Column Showcase Grid) */}
        <motion.section
          id="work"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#f5f5f7] text-[#1d1d1f] pt-10 sm:pt-14 pb-16 sm:pb-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8 sm:space-y-10">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <h2 className="apple-display-section text-[#1d1d1f]">
                Selected Work.
              </h2>
              <p className="text-base sm:text-lg text-[#515154]">
                Three live deployed web apps and two mobile applications
                (Android &amp; React Native).
              </p>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {/* Flagship Full-Width Dark Spotlight Card: SENORITA */}
              {featuredProject && (
                <SpotlightProjectCard
                  project={featuredProject}
                  isOpen={Boolean(expandedProjects[featuredProject.id])}
                  onToggle={() => toggleProject(featuredProject.id)}
                  expandTransition={expandTransition}
                />
              )}

              {/* 2-Column Monumental Apple.com Product Showcase Tiles */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-start">
                {gridProjects.map((project) => {
                  const isDark = project.surface === "dark";
                  const isOpen = Boolean(expandedProjects[project.id]);
                  return (
                    <article
                      key={project.id}
                      className={`rounded-3xl p-6 sm:p-9 flex flex-col gap-6 transition-shadow duration-300 ${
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

                        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors"
                            >
                              <span>Live Demo</span>
                              <ExternalArrowIcon />
                              <span className="sr-only">
                                {" "}
                                (opens in new tab)
                              </span>
                            </a>
                          ) : (
                            project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors"
                              >
                                <span>{project.actionLabel}</span>
                                <ExternalArrowIcon />
                                <span className="sr-only">
                                  {" "}
                                  (opens in new tab)
                                </span>
                              </a>
                            )
                          )}

                          {project.liveUrl && project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 min-h-[44px] px-2 text-sm font-medium hover:underline ${
                                isDark ? "text-[#2997ff]" : "text-[#0066cc]"
                              }`}
                            >
                              <span>{project.actionLabel}</span>
                              <ExternalArrowIcon />
                              <span className="sr-only">
                                {" "}
                                (opens in new tab)
                              </span>
                            </a>
                          )}

                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => toggleProject(project.id)}
                            className={`inline-flex items-center gap-1 min-h-[44px] px-2 text-sm font-medium hover:underline active:scale-[0.98] transition-transform ${
                              isDark ? "text-[#f5f5f7]" : "text-[#1d1d1f]"
                            }`}
                          >
                            <span>
                              {isOpen ? "Hide Details" : "Read Details"}
                            </span>
                            <ChevronIcon open={isOpen} />
                          </button>
                        </div>
                      </div>

                      <div>
                        {project.previewImage && project.liveUrl && (
                          <LiveAppScreenshotVisual
                            src={project.previewImage.src}
                            alt={project.previewImage.alt}
                            urlLabel={project.liveUrl
                              .replace(/^https?:\/\//, "")
                              .replace(/\/$/, "")}
                            href={project.liveUrl}
                            isDark={isDark}
                          />
                        )}
                      </div>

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
                              className={`pt-5 border-t space-y-3 text-sm leading-relaxed max-w-[65ch] ${
                                isDark
                                  ? "border-[#2c2c2e] text-[#f5f5f7]"
                                  : "border-[#d2d2d7] text-[#1d1d1f]"
                              }`}
                            >
                              <p>
                                <strong className="font-semibold">
                                  Problem:{" "}
                                </strong>
                                {project.problem}
                              </p>
                              <p>
                                <strong className="font-semibold">
                                  Approach:{" "}
                                </strong>
                                {project.approach}
                              </p>
                              <p>
                                <strong className="font-semibold">
                                  Outcome:{" "}
                                </strong>
                                {project.result}
                              </p>

                              {project.evidenceFiles && project.repoUrl && (
                                <div className="pt-2">
                                  <p
                                    className={`text-xs font-semibold uppercase tracking-wide mb-1.5 ${
                                      isDark
                                        ? "text-[#a1a1a6]"
                                        : "text-[#515154]"
                                    }`}
                                  >
                                    Key Source Files
                                  </p>
                                  <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-mono">
                                    {project.evidenceFiles.map((file) => (
                                      <li key={file.path}>
                                        <a
                                          href={`${project.repoUrl}/blob/main/${file.path}`}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className={`inline-flex items-center gap-1 min-h-[32px] hover:underline ${
                                            isDark
                                              ? "text-[#2997ff]"
                                              : "text-[#0066cc]"
                                          }`}
                                        >
                                          <span>{file.label}</span>
                                          <ExternalArrowIcon className="w-3 h-3" />
                                          <span className="sr-only">
                                            {" "}
                                            (opens source file on GitHub)
                                          </span>
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  );
                })}
              </div>

              {/* Apple Newsroom Full-Width Editorial Row: URL Phishing Detection */}
              {editorialProject && (
                <article className="rounded-3xl bg-[#ffffff] text-[#1d1d1f] p-6 sm:p-9 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                    <div className="lg:col-span-5 space-y-2.5">
                      <p className="text-xs font-medium text-[#515154]">
                        {editorialProject.meta}
                      </p>
                      <h3 className="apple-display-tile text-[#1d1d1f]">
                        {editorialProject.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#515154] leading-relaxed max-w-[48ch]">
                        {editorialProject.subtitle}
                      </p>
                      <div className="pt-2 flex flex-wrap items-center gap-3.5">
                        {editorialProject.liveUrl && (
                          <a
                            href={editorialProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors"
                          >
                            <span>Live Demo</span>
                            <ExternalArrowIcon />
                            <span className="sr-only"> (opens in new tab)</span>
                          </a>
                        )}

                        {editorialProject.repoUrl && (
                          <a
                            href={editorialProject.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 min-h-[44px] px-2 text-sm font-medium text-[#0066cc] hover:underline"
                          >
                            <span>{editorialProject.actionLabel}</span>
                            <ExternalArrowIcon />
                            <span className="sr-only"> (opens in new tab)</span>
                          </a>
                        )}

                        <button
                          type="button"
                          aria-expanded={Boolean(
                            expandedProjects[editorialProject.id]
                          )}
                          onClick={() => toggleProject(editorialProject.id)}
                          className="inline-flex items-center gap-1 min-h-[44px] px-2 text-sm font-medium text-[#1d1d1f] hover:underline active:scale-[0.98] transition-transform"
                        >
                          <span>
                            {expandedProjects[editorialProject.id]
                              ? "Hide Details"
                              : "Read Details"}
                          </span>
                          <ChevronIcon
                            open={Boolean(
                              expandedProjects[editorialProject.id]
                            )}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      {editorialProject.previewImage &&
                        editorialProject.liveUrl && (
                          <LiveAppScreenshotVisual
                            src={editorialProject.previewImage.src}
                            alt={editorialProject.previewImage.alt}
                            urlLabel={editorialProject.liveUrl
                              .replace(/^https?:\/\//, "")
                              .replace(/\/$/, "")}
                            href={editorialProject.liveUrl}
                            isDark={false}
                          />
                        )}
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {expandedProjects[editorialProject.id] && (
                      <motion.div
                        key={`${editorialProject.id}-details`}
                        initial={{ height: 0, opacity: 0, y: -6 }}
                        animate={{ height: "auto", opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -6 }}
                        transition={expandTransition}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 border-t border-[#d2d2d7] space-y-3 text-sm leading-relaxed max-w-[65ch] text-[#1d1d1f]">
                          <p>
                            <strong className="font-semibold">Problem: </strong>
                            {editorialProject.problem}
                          </p>
                          <p>
                            <strong className="font-semibold">Approach: </strong>
                            {editorialProject.approach}
                          </p>
                          <p>
                            <strong className="font-semibold">Outcome: </strong>
                            {editorialProject.result}
                          </p>

                          {editorialProject.evidenceFiles &&
                            editorialProject.repoUrl && (
                              <div className="pt-2">
                                <p className="text-xs font-semibold uppercase tracking-wide text-[#515154] mb-1.5">
                                  Key Source Files
                                </p>
                                <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-mono">
                                  {editorialProject.evidenceFiles.map(
                                    (file) => (
                                      <li key={file.path}>
                                        <a
                                          href={`${editorialProject.repoUrl}/blob/main/${file.path}`}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 min-h-[32px] text-[#0066cc] hover:underline"
                                        >
                                          <span>{file.label}</span>
                                          <ExternalArrowIcon className="w-3 h-3" />
                                          <span className="sr-only">
                                            {" "}
                                            (opens source file on GitHub)
                                          </span>
                                        </a>
                                      </li>
                                    )
                                  )}
                                </ul>
                              </div>
                            )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              )}

              {/* Second Mobile App Spotlight: CIMB Niaga 2nd Place e-KYC App */}
              {secondarySpotlight && (
                <SpotlightProjectCard
                  project={secondarySpotlight}
                  isOpen={Boolean(expandedProjects[secondarySpotlight.id])}
                  onToggle={() => toggleProject(secondarySpotlight.id)}
                  expandTransition={expandTransition}
                />
              )}
            </div>
          </div>
        </motion.section>

        {/* BAND 4: CREDENTIALS & RECOGNITION (Full-Bleed Pure Black Keynote Band) */}
        <motion.section
          id="credentials"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#000000] text-[#f5f5f7] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10 sm:space-y-12">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <h2 className="apple-display-section text-[#f5f5f7]">
                Credentials &amp; Recognition.
              </h2>
              <p className="text-base sm:text-lg text-[#a1a1a6]">
                National engineering competition honors and Huawei ICT Academy
                certificates.
              </p>
            </div>

            <ol className="divide-y divide-[#2c2c2e] border-t border-b border-[#2c2c2e]">
              {profile.credentials.map((cred) => {
                const isDetailOpen = Boolean(expandedProjects[cred.id]);
                const isImageCert = Boolean(
                  cred.credentialUrl &&
                    /\.(jpe?g|png|webp)$/i.test(cred.credentialUrl)
                );
                const openCertificatePreview = () => {
                  if (!cred.credentialUrl) return;
                  setActivePhoto({
                    src: cred.credentialUrl,
                    alt: `${cred.title} certificate issued by ${cred.issuer} (${cred.year})`,
                    title: cred.title,
                    subtitle: `${cred.issuer} · ${cred.year}`
                  });
                };

                return (
                  <li
                    key={cred.id}
                    className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                  >
                    <div className="md:col-span-3 space-y-1">
                      <p className="text-sm font-semibold text-[#f5f5f7] tabular-nums">
                        {cred.year} · {cred.issuer}
                      </p>
                      <p className="text-sm text-[#a1a1a6]">{cred.category}</p>
                    </div>

                    <div
                      className={`space-y-3 ${
                        isImageCert ? "md:col-span-6" : "md:col-span-9"
                      }`}
                    >
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f5f5f7]">
                        {cred.title}
                      </h3>
                      <p className="text-base text-[#a1a1a6] leading-relaxed max-w-[60ch]">
                        {cred.summary}
                      </p>

                      {(cred.details || cred.credentialUrl) && (
                        <div className="pt-1 flex flex-wrap items-center gap-4">
                          {cred.details && (
                            <button
                              type="button"
                              aria-expanded={isDetailOpen}
                              onClick={() => toggleProject(cred.id)}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full border border-[#86868b] text-[#f5f5f7] hover:border-[#2997ff] hover:text-[#2997ff] text-sm font-medium transition-colors"
                            >
                              <span>
                                {isDetailOpen
                                  ? "Hide Pitch Summary"
                                  : "Read Pitch Summary"}
                              </span>
                              <ChevronIcon open={isDetailOpen} />
                            </button>
                          )}

                          {cred.details && (
                            <a
                              href={`mailto:${profile.email}?subject=${encodeURIComponent(
                                `Pitch Deck Inquiry: ${cred.title}`
                              )}`}
                              className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-medium text-[#2997ff] hover:underline"
                            >
                              <MailIcon />
                              <span>{cred.details.inquiryLabel}</span>
                            </a>
                          )}

                          {cred.credentialUrl &&
                            (isImageCert ? (
                              <>
                                <button
                                  type="button"
                                  onClick={openCertificatePreview}
                                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-[#86868b] text-[#f5f5f7] hover:border-[#2997ff] hover:text-[#2997ff] text-sm font-medium transition-colors"
                                >
                                  <span>View Certificate</span>
                                </button>
                                <a
                                  href={cred.credentialUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 min-h-[44px] px-2 text-sm font-medium text-[#2997ff] hover:underline"
                                >
                                  <span>Open Image</span>
                                  <ExternalArrowIcon />
                                  <span className="sr-only">
                                    {" "}
                                    (opens full certificate in new tab)
                                  </span>
                                </a>
                              </>
                            ) : (
                              <a
                                href={cred.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-[#86868b] text-[#f5f5f7] hover:border-[#2997ff] hover:text-[#2997ff] text-sm font-medium transition-colors"
                              >
                                <span>
                                  {cred.credentialUrl.endsWith(".pdf")
                                    ? "View Certificate (PDF)"
                                    : "Verify Credential"}
                                </span>
                                <ExternalArrowIcon />
                                <span className="sr-only">
                                  {" "}
                                  (opens in new tab)
                                </span>
                              </a>
                            ))}
                        </div>
                      )}

                      <AnimatePresence initial={false}>
                        {isDetailOpen && cred.details && (
                          <motion.div
                            key={`${cred.id}-pitch-details`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={expandTransition}
                            className="overflow-hidden"
                          >
                            <div className="pt-5 mt-2 border-t border-[#2c2c2e] space-y-4 text-sm leading-relaxed max-w-[65ch]">
                              <p className="text-[#f5f5f7]">
                                <strong className="font-semibold">
                                  Problem:{" "}
                                </strong>
                                <span className="text-[#a1a1a6]">
                                  {cred.details.problem}
                                </span>
                              </p>
                              <p className="text-[#f5f5f7]">
                                <strong className="font-semibold">
                                  Approach:{" "}
                                </strong>
                                <span className="text-[#a1a1a6]">
                                  {cred.details.approach}
                                </span>
                              </p>
                              <p className="text-[#f5f5f7]">
                                <strong className="font-semibold">
                                  Outcome:{" "}
                                </strong>
                                <span className="text-[#a1a1a6]">
                                  {cred.details.outcome}
                                </span>
                              </p>
                              <ol className="pt-2 divide-y divide-[#2c2c2e] border-t border-[#2c2c2e] text-xs sm:text-sm">
                                {cred.details.pillars.map((pillar) => (
                                  <li
                                    key={pillar.label}
                                    className="py-2 flex items-baseline justify-between gap-4"
                                  >
                                    <span className="font-semibold text-[#f5f5f7]">
                                      {pillar.label}
                                    </span>
                                    <span className="text-[#a1a1a6]">
                                      {pillar.detail}
                                    </span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {isImageCert && cred.credentialUrl && (
                      <div className="md:col-span-3 md:justify-self-end">
                        <button
                          type="button"
                          onClick={openCertificatePreview}
                          aria-label={`View full certificate for ${cred.title}`}
                          className="group block w-36 sm:w-40 rounded-xl overflow-hidden bg-[#ffffff] text-left focus-visible:outline-offset-2"
                        >
                          <img
                            src={cred.credentialUrl}
                            alt={`${cred.title} certificate issued by ${cred.issuer}`}
                            width={724}
                            height={1024}
                            loading="lazy"
                            className="w-full aspect-[724/1024] object-cover object-top block transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </motion.section>

        {/* BAND 5: EXPERIENCE & LEADERSHIP */}
        <motion.section
          id="experience"
          {...sectionReveal}
          className="scroll-mt-12 bg-[#f5f5f7] text-[#1d1d1f] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8 sm:space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-2">
                <h2 className="apple-display-section text-[#1d1d1f]">
                  Experience &amp; Leadership.
                </h2>
                <p className="text-base text-[#515154]">
                  Quantitative tutoring, live media operations, and university
                  committees.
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
                    {
                      id: "Leadership",
                      label: `Leadership (${leadershipCount})`
                    }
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

            <div aria-live="polite" className="sr-only">
              Showing {visibleExperience.length} of {profile.experience.length}{" "}
              experience entries ({experienceFilter}).
            </div>

            <div className="rounded-3xl bg-[#ffffff] px-6 sm:px-10 divide-y divide-[#d2d2d7] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleExperience.map((item) => (
                  <motion.article
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: appleEase }
                    }
                    className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                  >
                    <div className="md:col-span-3 space-y-0.5">
                      <p className="text-sm font-semibold text-[#1d1d1f] tabular-nums">
                        {item.period}
                      </p>
                      <p className="text-xs text-[#515154]">
                        {item.track} · {item.location}
                      </p>
                    </div>

                    <div
                      className={`space-y-1.5 ${
                        item.photo ? "md:col-span-6" : "md:col-span-9"
                      }`}
                    >
                      <h3 className="text-lg font-bold tracking-tight text-[#1d1d1f]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#515154]">
                        {item.organization}
                      </p>
                      <p className="text-sm sm:text-base text-[#515154] leading-relaxed max-w-[60ch]">
                        {item.summary}
                      </p>
                    </div>

                    {item.photo && (
                      <div className="md:col-span-3">
                        <button
                          type="button"
                          onClick={() =>
                            setActivePhoto({
                              src: item.photo!.src,
                              alt: item.photo!.alt,
                              title: item.organization,
                              subtitle: `${item.role} · ${item.period}`
                            })
                          }
                          aria-label={`View full photo from ${item.organization}`}
                          className="group block w-full max-w-[260px] md:max-w-none rounded-2xl overflow-hidden bg-[#f5f5f7] text-left focus-visible:outline-offset-2"
                        >
                          <img
                            src={item.photo.src}
                            alt={item.photo.alt}
                            width={400}
                            height={300}
                            loading="lazy"
                            style={{
                              objectPosition:
                                item.photo.objectPosition ?? "50% 50%"
                            }}
                            className="w-full aspect-[4/3] object-cover block transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>
                    )}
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
          className="scroll-mt-12 bg-[#ffffff] text-[#1d1d1f] py-16 sm:py-24 border-t border-[#d2d2d7]"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
            <h2 className="apple-display-section text-[#1d1d1f]">
              {profile.roleLine}.
            </h2>
            <p className="text-base sm:text-lg text-[#515154] max-w-[54ch] mx-auto leading-relaxed">
              Based in {profile.location}. Feel free to reach out for internship
              opportunities or project collaboration.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0055aa] text-[#ffffff] text-sm font-medium transition-colors"
              >
                <MailIcon />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full border text-sm font-medium transition-colors ${
                  copiedEmail
                    ? "border-[#0066cc] bg-[#0066cc]/10 text-[#0066cc]"
                    : "border-[#6e6e73] text-[#1d1d1f] hover:border-[#0066cc] hover:text-[#0066cc]"
                }`}
              >
                {copiedEmail && <CheckIcon />}
                <span>{copiedEmail ? "Email Copied" : "Copy Email"}</span>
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

            <div className="space-y-1.5">
              <p
                className={`text-sm select-all ${
                  copyFailed
                    ? "font-semibold text-[#1d1d1f] underline underline-offset-4"
                    : "text-[#515154]"
                }`}
              >
                {profile.email}
              </p>
              {copyFailed && (
                <p role="status" className="text-xs text-[#515154]">
                  Clipboard unavailable. Select and copy the address above.
                </p>
              )}
            </div>

            <div aria-live="polite" className="sr-only">
              {copiedEmail
                ? `Copied ${profile.email} to clipboard.`
                : copyFailed
                  ? "Clipboard unavailable. Select and copy the email address shown."
                  : ""}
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
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <a
              href="#hero"
              className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center hover:text-[#1d1d1f]"
            >
              Top
            </a>
            <a
              href="#about"
              className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center hover:text-[#1d1d1f]"
            >
              About
            </a>
            <a
              href="#work"
              className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center hover:text-[#1d1d1f]"
            >
              Work
            </a>
            <a
              href="#credentials"
              className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center hover:text-[#1d1d1f]"
            >
              Credentials
            </a>
            <a
              href="#experience"
              className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center hover:text-[#1d1d1f]"
            >
              Experience
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center gap-1 hover:text-[#1d1d1f]"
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
                className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center gap-1 hover:text-[#1d1d1f]"
              >
                <span>LinkedIn</span>
                <ExternalArrowIcon className="w-3 h-3" />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            )}
          </div>
        </div>
      </footer>

      {/* Media Preview Lightbox (Certificates & Experience Photos) */}
      <AnimatePresence>
        {activePhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Preview: ${activePhoto.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: appleEase }
              }
              onClick={() => setActivePhoto(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: appleEase }
              }
              className="relative z-10 max-w-3xl w-full space-y-3"
            >
              <div className="flex items-center justify-between gap-4 text-[#f5f5f7]">
                <div>
                  <p className="text-sm sm:text-base font-semibold">
                    {activePhoto.title}
                  </p>
                  <p className="text-xs text-[#a1a1a6]">
                    {activePhoto.subtitle}
                  </p>
                </div>
                <button
                  ref={lightboxCloseRef}
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-4 rounded-full bg-[#161617] border border-[#86868b] text-xs font-medium text-[#f5f5f7] hover:border-[#ffffff] transition-colors"
                >
                  Close
                </button>
              </div>
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full max-h-[78vh] object-contain rounded-2xl bg-[#000000] block"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
