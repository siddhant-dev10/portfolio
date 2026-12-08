"use client";

import React, { useState } from "react";
import { Briefcase, Compass, MessageSquare, Puzzle, Check } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Reveal, TiltCard } from "@/components/Reveal";

const STRENGTH_ICONS = [Briefcase, MessageSquare, Compass, Puzzle];

export function AboutSection() {
  const [lens, setLens] = useState<"technical" | "nonTechnical">("technical");
  const activeLens = PROFILE.about.rolePerspectives[lens];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-28 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                {PROFILE.about.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--ink-primary)]"
              >
                {PROFILE.about.title}
              </h2>
            </div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.1em] text-[var(--ink-muted)] md:text-right">
              Technical + Commercial Hybrid
            </p>
          </div>
        </Reveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Narrative Tile */}
          <Reveal className="lg:col-span-7">
            <TiltCard className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-7 sm:p-9 shadow-[var(--shadow-card)] flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <span className="inline-block font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Executive Summary
                </span>
                {PROFILE.about.narrative.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`leading-relaxed ${
                      idx === 0
                        ? "text-lg sm:text-xl font-medium text-[var(--ink-primary)]"
                        : "text-base text-[var(--ink-secondary)]"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[var(--border-subtle)]">
                <span className="rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-primary)]">
                  Mirai School of Technology
                </span>
                <span className="rounded-full bg-[var(--accent-warm-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-secondary)]">
                  2 Years Business Admin &amp; Accounts
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                  Tech &amp; Non-Tech Role Ready
                </span>
              </div>
            </TiltCard>
          </Reveal>

          {/* Interactive Dual-Role Alignment Card */}
          <Reveal delayMs={80} className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Role Versatility Lens
                  </span>
                </div>

                {/* Switcher Pills */}
                <div
                  role="tablist"
                  aria-label="Role perspective switcher"
                  className="grid grid-cols-2 gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={lens === "technical"}
                    onClick={() => setLens("technical")}
                    className={`rounded-full px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                      lens === "technical"
                        ? "bg-[var(--ink-primary)] text-[var(--bg-primary)] shadow-sm"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    Technical Roles
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={lens === "nonTechnical"}
                    onClick={() => setLens("nonTechnical")}
                    className={`rounded-full px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                      lens === "nonTechnical"
                        ? "bg-[var(--ink-primary)] text-[var(--bg-primary)] shadow-sm"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    Business &amp; Ops
                  </button>
                </div>

                <div className="mt-6 space-y-4">
                  <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
                    {activeLens.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeLens.summary}
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {activeLens.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="font-mono-tabular text-[11px] text-[var(--ink-muted)] border-t border-[var(--border-subtle)] pt-4">
                Toggle perspective to inspect fit for engineering vs. operations teams.
              </p>
            </div>
          </Reveal>

          {/* 4 Core Strength Micro-Bento Cards */}
          {PROFILE.about.strengths.map((strength, idx) => {
            const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
            return (
              <Reveal
                key={strength.title}
                delayMs={60 * (idx + 1)}
                className="sm:col-span-6 lg:col-span-3"
              >
                <TiltCard className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                      {strength.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {strength.detail}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
