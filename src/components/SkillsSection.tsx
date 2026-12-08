"use client";

import React, { useState } from "react";
import { Layers, Sparkles } from "lucide-react";
import { PROFILE, SkillTier } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

type DomainTab = "technical" | "professional";
type TierFilter = "all" | SkillTier;

function TierIndicator({ tier }: { tier: SkillTier }) {
  if (tier === "experience") {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]"
      />
    );
  }
  if (tier === "familiar") {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 rounded-full border-2 border-[var(--accent-secondary)] bg-[var(--accent-warm-soft)]"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="inline-block h-2.5 w-2.5 rounded-full border border-dashed border-[var(--ink-muted)]"
    />
  );
}

const TIER_STYLES: Record<SkillTier, string> = {
  experience:
    "bg-[var(--accent-soft)] text-[var(--accent-primary)] border-transparent",
  familiar:
    "bg-[var(--accent-warm-soft)] text-[var(--accent-secondary)] border-transparent",
  learning:
    "bg-transparent text-[var(--ink-secondary)] border-[var(--border-strong)]",
};

export function SkillsSection() {
  const [domain, setDomain] = useState<DomainTab>("technical");
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");

  const filteredTech =
    tierFilter === "all"
      ? PROFILE.skills.technicalStack
      : PROFILE.skills.technicalStack.filter((s) => s.tier === tierFilter);

  const counts = {
    all: PROFILE.skills.technicalStack.length,
    experience: PROFILE.skills.technicalStack.filter((s) => s.tier === "experience")
      .length,
    familiar: PROFILE.skills.technicalStack.filter((s) => s.tier === "familiar")
      .length,
    learning: PROFILE.skills.technicalStack.filter((s) => s.tier === "learning")
      .length,
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                {PROFILE.skills.eyebrow}
              </p>
              <h2
                id="skills-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--ink-primary)]"
              >
                {PROFILE.skills.title}
              </h2>
            </div>

            {/* Domain Switcher */}
            <div
              role="tablist"
              aria-label="Skill category switch"
              className="inline-flex self-start lg:self-auto rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={domain === "technical"}
                onClick={() => setDomain("technical")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  domain === "technical"
                    ? "bg-[var(--ink-primary)] text-[var(--bg-primary)] shadow-sm"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Technical Stack</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={domain === "professional"}
                onClick={() => setDomain("professional")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  domain === "professional"
                    ? "bg-[var(--ink-primary)] text-[var(--bg-primary)] shadow-sm"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Business &amp; Professional</span>
              </button>
            </div>
          </div>
        </Reveal>

        {domain === "technical" ? (
          <div className="space-y-8">
            {/* Proficiency Tier Legend + Filter Controls */}
            <Reveal delayMs={60}>
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { key: "all", label: `All (${counts.all})` },
                      {
                        key: "experience",
                        label: `Applied Experience (${counts.experience})`,
                      },
                      {
                        key: "familiar",
                        label: `Working Familiarity (${counts.familiar})`,
                      },
                      {
                        key: "learning",
                        label: `Active Learning (${counts.learning})`,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setTierFilter(tab.key)}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-all cursor-pointer border ${
                        tierFilter === tab.key
                          ? "bg-[var(--bg-elevated-solid)] text-[var(--ink-primary)] border-[var(--border-strong)] shadow-xs"
                          : "bg-transparent text-[var(--ink-secondary)] border-transparent hover:border-[var(--border-subtle)]"
                      }`}
                    >
                      {tab.key !== "all" && <TierIndicator tier={tab.key} />}
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <TierIndicator tier="experience" />
                    <span>Hands-on coursework &amp; builds</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <TierIndicator tier="familiar" />
                    <span>Working familiarity</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <TierIndicator tier="learning" />
                    <span>Currently learning</span>
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Technical Stack Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTech.map((skill, idx) => (
                <div
                  key={skill.id}
                  style={{ animationDelay: `${idx * 30}ms` }}
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)] transition-all flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        {skill.category}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-[var(--ink-primary)]">
                        {skill.name}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium shrink-0 ${TIER_STYLES[skill.tier]}`}
                    >
                      <TierIndicator tier={skill.tier} />
                      <span>{PROFILE.skills.tierDefinitions[skill.tier].label}</span>
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {skill.summary}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-mono-tabular text-[11px] text-[var(--ink-muted)]">
              Note: {PROFILE.skills.tierNote}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PROFILE.skills.professionalSkills.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-7 shadow-[var(--shadow-card)] flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[var(--accent-warm-soft)] px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--accent-secondary)]">
                    {item.domain}
                  </span>
                  <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
