"use client";

import React, { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Download, FileText } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Ambient3DCanvas } from "@/components/Ambient3DCanvas";
import { downloadCvPdf } from "@/lib/generateCvPdf";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [downloading, setDownloading] = useState(false);

  const handleResumeDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCvPdf();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-14 overflow-hidden editorial-grain"
    >
      {/* Subtle architectural radial gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[420px] w-[420px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, var(--accent-warm-soft) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Primary Editorial Typography Column */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-7">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 backdrop-blur-md">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.1em] text-[var(--ink-secondary)]">
                {PROFILE.personal.availabilityBadge}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-[clamp(2.9rem,8.4vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[var(--ink-primary)]">
                <span className="block">{PROFILE.personal.firstName}</span>
                <span className="block font-serif-editorial italic font-normal text-[var(--accent-primary)] tracking-[-0.02em]">
                  {PROFILE.personal.lastName}
                </span>
              </h1>
              <p className="font-mono-tabular text-xs sm:text-sm uppercase tracking-[0.12em] text-[var(--ink-muted)] pt-2">
                {PROFILE.personal.headline}
              </p>
            </div>

            <p className="max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-[var(--ink-secondary)]">
              {PROFILE.personal.heroLead}{" "}
              <span className="text-[var(--ink-primary)] font-medium">
                {PROFILE.personal.heroSubline}
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={handleResumeDownload}
                disabled={downloading}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--ink-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-primary)] shadow-[var(--shadow-card)] hover:opacity-92 transition-all cursor-pointer disabled:opacity-70"
              >
                <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                <span>{downloading ? "Generating CV..." : "Download CV"}</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[var(--ink-muted)]" />
                <span>Preview CV Sheet</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
              >
                <span>Recruiter Contact</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono-tabular text-xs text-[var(--ink-muted)]">
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] transition-colors"
              >
                <span>{PROFILE.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Right Layered 3D Architectural Module */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-[var(--shadow-soft)] backdrop-blur-xl overflow-hidden">
              <div className="architectural-grid absolute inset-0 opacity-45 pointer-events-none" />

              <div className="relative flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                <span>Profile Architecture</span>
                <span>2026 Edition</span>
              </div>

              {/* Subtle 3D Polyhedron Canvas */}
              <div className="relative my-3 h-56 sm:h-64 w-full">
                <Ambient3DCanvas />
                <div className="pointer-events-none absolute inset-x-0 bottom-1 flex justify-center">
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--glass-bg)] px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] backdrop-blur-md">
                    AI &amp; ML · Systems · Operations
                  </span>
                </div>
              </div>

              {/* Grounded Profile Facts Card */}
              <div className="relative grid grid-cols-2 gap-3 pt-3 border-t border-[var(--border-subtle)]">
                <div className="rounded-2xl bg-[var(--bg-secondary)]/85 p-3.5">
                  <p className="font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                    Academic Track
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[var(--ink-primary)] leading-snug">
                    B.Tech CSE (AI &amp; ML)
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                    Mirai School of Technology
                  </p>
                </div>

                <div className="rounded-2xl bg-[var(--bg-secondary)]/85 p-3.5">
                  <p className="font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                    Commercial Ops
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[var(--ink-primary)] leading-snug">
                    2 Years Experience
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                    Accountancy &amp; Business Admin
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Metadata Bar */}
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-5 text-xs">
          <div>
            <span className="font-mono-tabular uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              Role Versatility
            </span>
            <p className="mt-1 font-medium text-[var(--ink-primary)]">
              Technical Engineering &amp; Non-Technical Business Roles
            </p>
          </div>
          <div>
            <span className="font-mono-tabular uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              Core Foundation
            </span>
            <p className="mt-1 font-medium text-[var(--ink-primary)]">
              Software, AI/ML Exploration, Billing &amp; Financial Coordination
            </p>
          </div>
          <div className="sm:text-right flex sm:justify-end items-end">
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 font-mono-tabular uppercase tracking-[0.1em] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <span>Scroll to Dossier</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
