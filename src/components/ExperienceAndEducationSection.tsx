"use client";

import React from "react";
import { Building2, FileSpreadsheet, GraduationCap, Landmark, Receipt, Users } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Reveal, TiltCard } from "@/components/Reveal";

const PILLAR_ICONS = [Receipt, FileSpreadsheet, Landmark, Users];

export function ExperienceAndEducationSection() {
  return (
    <>
      {/* 02 · Commercial Experience (Deep Contrast Architectural Band) */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="relative bg-[var(--bg-contrast)] text-[var(--ink-on-contrast)] py-20 sm:py-28 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundSize: "72px 72px",
            backgroundImage:
              "linear-gradient(to right, var(--border-contrast) 1px, transparent 1px), linear-gradient(to bottom, var(--border-contrast) 1px, transparent 1px)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Sticky Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <Reveal>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#c5a477]">
                  {PROFILE.experience.eyebrow}
                </p>

                <div className="mt-4 flex items-baseline gap-4">
                  <span className="font-mono-tabular text-6xl sm:text-7xl font-semibold tracking-[-0.04em] text-[var(--ink-on-contrast)]">
                    {PROFILE.experience.yearsLabel}
                  </span>
                </div>

                <h2
                  id="experience-heading"
                  className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-on-contrast)]"
                >
                  {PROFILE.experience.role}
                </h2>

                {/* Organization & Dates (Clearly Marked Editable Placeholders) */}
                <div className="mt-5 rounded-2xl border border-[var(--border-contrast)] bg-[var(--bg-contrast-card)] p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink-on-contrast)]">
                      <Building2 className="h-4 w-4 text-[#c5a477] shrink-0" />
                      <span>{PROFILE.experience.organization}</span>
                    </div>
                    {PROFILE.experience.isOrganizationPlaceholder && (
                      <span className="shrink-0 rounded-full border border-dashed border-white/25 px-2 py-0.5 font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--ink-on-contrast-muted)]">
                        Editable
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-6.5 text-xs font-mono-tabular text-[var(--ink-on-contrast-muted)]">
                    <span>{PROFILE.experience.period}</span>
                    <span>·</span>
                    <span>{PROFILE.experience.location}</span>
                  </div>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[var(--ink-on-contrast-muted)]">
                  {PROFILE.experience.intro}
                </p>

                <p className="mt-4 font-serif-editorial italic text-xl text-[#c5a477]">
                  Real operational discipline—long before entering engineering interviews.
                </p>
              </Reveal>
            </div>

            {/* Right Scrolling Structured Operational Ledger Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {PROFILE.experience.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <Reveal key={pillar.code} delayMs={idx * 70}>
                    <div className="h-full rounded-3xl border border-[var(--border-contrast)] bg-[var(--bg-contrast-card)] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-white/25 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-[#c5a477]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono-tabular text-xs tracking-[0.14em] text-[var(--ink-on-contrast-muted)]">
                          {pillar.code}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-[var(--ink-on-contrast)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-on-contrast-muted)]">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Education */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="py-20 sm:py-28 border-b border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                  {PROFILE.education.eyebrow}
                </p>
                <h2
                  id="education-heading"
                  className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)]"
                >
                  Academic Foundation
                </h2>
              </div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                Undergraduate Computer Science
              </span>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <TiltCard className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-7 sm:p-10 shadow-[var(--shadow-card)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-primary)]">
                    <GraduationCap className="h-4 w-4" />
                    <span>Undergraduate Degree Program</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
                    {PROFILE.education.institution}
                  </h3>

                  <p className="text-lg font-medium text-[var(--ink-secondary)]">
                    {PROFILE.education.degree}
                  </p>

                  <p className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)]">
                    Specialization: {PROFILE.education.specialization}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono-tabular text-[var(--ink-muted)]">
                    <span className="rounded-full border border-dashed border-[var(--border-strong)] px-3 py-1">
                      {PROFILE.education.timeline}
                    </span>
                    <span className="rounded-full border border-dashed border-[var(--border-strong)] px-3 py-1">
                      {PROFILE.education.location}
                    </span>
                    <span className="rounded-full border border-dashed border-[var(--border-strong)] px-3 py-1">
                      {PROFILE.education.gradeNote}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-6 space-y-4">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Core Curriculum Pillars
                  </p>
                  <ul className="space-y-3">
                    {PROFILE.education.focusAreas.map((area, index) => (
                      <li
                        key={area}
                        className="flex items-start gap-3 text-sm text-[var(--ink-primary)]"
                      >
                        <span className="font-mono-tabular text-xs font-medium text-[var(--accent-primary)] mt-0.5">
                          0{index + 1}
                        </span>
                        <span className="leading-snug">{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>
    </>
  );
}
