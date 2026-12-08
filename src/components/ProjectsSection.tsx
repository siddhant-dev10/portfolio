"use client";

import React, { useState } from "react";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { PROFILE, ProjectDomain, ProjectItem } from "@/data/profile";
import { Reveal, TiltCard } from "@/components/Reveal";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const DOMAIN_TABS: { key: ProjectDomain; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "ai-agents", label: "AI & Agents" },
  { key: "web-commerce", label: "Web & Commerce" },
  { key: "mobile-systems", label: "Mobile & Systems" },
];

const STATUS_BADGE_CLASSES: Record<ProjectItem["status"], string> = {
  "Live Deployment":
    "bg-[var(--accent-soft)] text-[var(--accent-primary)] border-transparent",
  Built:
    "bg-[var(--bg-secondary)] text-[var(--ink-primary)] border-[var(--border-subtle)]",
  "Active Research":
    "bg-[var(--accent-warm-soft)] text-[var(--accent-secondary)] border-transparent",
  "Concept Draft":
    "bg-transparent text-[var(--ink-muted)] border-dashed border-[var(--border-strong)]",
};

function ProjectCard({
  project,
  compact = false,
  onSelect,
}: {
  project: ProjectItem;
  compact?: boolean;
  onSelect: (p: ProjectItem) => void;
}) {
  return (
    <TiltCard
      className={`h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)] flex flex-col justify-between ${
        compact ? "p-6 gap-6" : "p-7 sm:p-8 gap-8"
      }`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="font-mono-tabular text-xs font-medium text-[var(--accent-primary)]">
              {project.index}
            </span>
            <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--ink-muted)]">
              {project.category}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tabular text-[10px] uppercase tracking-wider ${STATUS_BADGE_CLASSES[project.status]}`}
          >
            {project.status === "Live Deployment" && (
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
            )}
            <span>{project.status}</span>
          </span>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3
              className={`font-semibold tracking-tight text-[var(--ink-primary)] ${
                compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
              }`}
            >
              {project.title}
            </h3>
            {project.subtitle && (
              <span className="font-serif-editorial italic text-base sm:text-lg text-[var(--ink-secondary)]">
                {project.subtitle}
              </span>
            )}
          </div>
          <p
            className={`mt-2.5 leading-relaxed text-[var(--ink-secondary)] ${
              compact ? "text-sm" : "text-sm sm:text-base"
            }`}
          >
            {project.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, compact ? 4 : 6).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tabular text-[11px] text-[var(--ink-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
        >
          <span>Project Brief</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3.5 text-xs font-mono-tabular text-[var(--ink-secondary)]">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] transition-colors"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="text-[11px] text-[var(--ink-muted)]">
              Private / Active R&amp;D
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live App</span>
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [domainFilter, setDomainFilter] = useState<ProjectDomain>("all");

  const items = PROFILE.projects.items;
  const filtered =
    domainFilter === "all"
      ? items
      : items.filter((p) => p.domain === domainFilter);

  const flagshipItems =
    domainFilter === "all" ? filtered.filter((p) => p.featured) : [];
  const catalogItems =
    domainFilter === "all" ? filtered.filter((p) => !p.featured) : filtered;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                {PROFILE.projects.eyebrow}
              </p>
              <h2
                id="projects-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)]"
              >
                {PROFILE.projects.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
              {PROFILE.projects.subtitle}
            </p>
          </div>

          {/* Domain Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="flex flex-wrap gap-2"
            >
              {DOMAIN_TABS.map((tab) => {
                const count =
                  tab.key === "all"
                    ? items.length
                    : items.filter((p) => p.domain === tab.key).length;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={domainFilter === tab.key}
                    onClick={() => setDomainFilter(tab.key)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer border ${
                      domainFilter === tab.key
                        ? "bg-[var(--ink-primary)] text-[var(--bg-primary)] border-transparent shadow-xs"
                        : "bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>

            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tabular text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>{PROFILE.contact.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        {/* Flagship 2x2 Bento Tier (when showing All) */}
        {flagshipItems.length > 0 && (
          <div className="mb-10 space-y-4">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Flagship Systems
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {flagshipItems.map((project, idx) => {
                const colSpan =
                  idx === 0
                    ? "lg:col-span-7"
                    : idx === 1
                    ? "lg:col-span-5"
                    : idx === 2
                    ? "lg:col-span-5"
                    : "lg:col-span-7";
                return (
                  <Reveal key={project.id} delayMs={idx * 55} className={colSpan}>
                    <ProjectCard project={project} onSelect={onSelectProject} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        {/* Applications, Research & Storefronts Grid */}
        {catalogItems.length > 0 && (
          <div className="space-y-4">
            {flagshipItems.length > 0 && (
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] pt-2">
                Applications, Research &amp; Storefronts
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {catalogItems.map((project, idx) => (
                <Reveal key={project.id} delayMs={idx * 45}>
                  <ProjectCard
                    project={project}
                    compact
                    onSelect={onSelectProject}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
