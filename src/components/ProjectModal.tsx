"use client";

import React, { useEffect } from "react";
import { ExternalLink, FolderGit2, X } from "lucide-react";
import { ProjectItem } from "@/data/profile";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated-solid)] p-6 sm:p-9 shadow-[var(--shadow-soft)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-mono-tabular text-xs text-[var(--ink-muted)]">
              <span className="text-[var(--accent-primary)] font-semibold">
                {project.index}
              </span>
              <span>·</span>
              <span>{project.category}</span>
              <span>·</span>
              <span className="text-[var(--ink-primary)]">{project.status}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]"
            >
              {project.title}
              {project.subtitle && (
                <span className="ml-2.5 font-serif-editorial italic font-normal text-xl sm:text-2xl text-[var(--ink-secondary)]">
                  — {project.subtitle}
                </span>
              )}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-2xl bg-[var(--bg-secondary)] p-3.5">
              <span className="font-mono-tabular uppercase tracking-wider text-[var(--ink-muted)]">
                Role / Ownership
              </span>
              <p className="mt-1 font-medium text-[var(--ink-primary)]">
                {project.role}
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--bg-secondary)] p-3.5">
              <span className="font-mono-tabular uppercase tracking-wider text-[var(--ink-muted)]">
                Timeline / Release
              </span>
              <p className="mt-1 font-medium text-[var(--ink-primary)]">
                {project.timeline}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Architecture &amp; Purpose
            </h4>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              {project.overview}
            </p>
          </div>

          <div>
            <h4 className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Key Technical Highlights
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Technology Stack
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tabular text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 py-2.5 text-xs font-medium text-[var(--bg-primary)] hover:opacity-90 transition-opacity"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>View GitHub Repository</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--border-strong)] px-3.5 py-2 font-mono-tabular text-xs text-[var(--ink-muted)]">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>Active Research — Repo Pending</span>
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open Live App</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
