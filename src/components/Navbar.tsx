"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { downloadCvPdf } from "@/lib/generateCvPdf";

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { href: "#about", label: "Perspective" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Capabilities" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.getAttribute("data-theme") === "dark";
}

function getServerThemeSnapshot() {
  return false;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    if (nextDark) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("siddhant-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("siddhant-theme", "light");
    }
  };

  const handleResumeClick = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCvPdf();
    } catch {
      onOpenResume();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-40">
      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full bg-[var(--accent-primary)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ${
            scrolled
              ? "glass-surface shadow-[var(--shadow-card)]"
              : "bg-transparent border border-transparent"
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink-primary)]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated-solid)] font-mono-tabular text-xs font-medium">
              SS
            </span>
            <span className="hidden sm:inline tracking-[0.04em] uppercase text-xs font-semibold">
              {PROFILE.personal.fullName}
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.09em] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={handleResumeClick}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--bg-primary)] hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-70"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloading ? "Generating..." : "Download CV"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 rounded-3xl glass-surface p-5 shadow-[var(--shadow-soft)]">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--accent-soft)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
