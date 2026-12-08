"use client";

import React, { useEffect } from "react";
import { Printer, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const experienceSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "experience")
    .map((s) => s.name)
    .join(" · ");
  const familiarSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "familiar")
    .map((s) => s.name)
    .join(" · ");
  const learningSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "learning")
    .map((s) => s.name)
    .join(" · ");

  const resumeProjects = PROFILE.projects.items.filter(
    (p) => p.status !== "Concept Draft"
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto bg-black/60 backdrop-blur-sm p-3 sm:p-6 print:block print:overflow-visible print:p-0 print:bg-white print:static"
      onClick={onClose}
    >
      {/* Controls Bar (Hidden in Print) */}
      <div
        className="no-print w-full max-w-4xl mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#141619] px-4 py-3 text-white shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 id="resume-modal-title" className="text-sm font-semibold">
            Executive Resume Sheet — Print / Save as PDF
          </h3>
          <p className="text-[11px] text-white/65">
            Synced directly from src/data/profile.ts · Drop a custom PDF in
            /public/ to override.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#141619] hover:opacity-90 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Save as PDF / Print</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Printable A4 CV Sheet */}
      <article
        className="print-only-resume w-full max-w-4xl rounded-2xl bg-white p-7 sm:p-11 text-[#141619] shadow-2xl border border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="border-b border-black/15 pb-4">
          <h1 className="text-3xl font-bold tracking-tight text-[#141619]">
            {PROFILE.personal.fullName}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#1d3b3e]">
            {PROFILE.education.degree} ({PROFILE.education.specialization}) ·{" "}
            {PROFILE.education.institution}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#484c52]">
            <span>Email: {PROFILE.contact.email}</span>
            <span>GitHub: {PROFILE.contact.githubHandle}</span>
            <span>LinkedIn: {PROFILE.contact.linkedinHandle}</span>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-4">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#70757d]">
            Profile Summary
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#2a2d31]">
            {PROFILE.about.narrative[0]} {PROFILE.about.narrative[1]}
          </p>
        </section>

        {/* Experience */}
        <section className="mt-4">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#70757d]">
            Experience
          </h2>
          <div className="mt-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs sm:text-sm font-semibold text-[#141619]">
                {PROFILE.experience.role} — {PROFILE.experience.organization}
              </p>
              <span className="text-[11px] font-medium text-[#484c52]">
                {PROFILE.experience.yearsLabel}
                {PROFILE.experience.period ? ` · ${PROFILE.experience.period}` : ""}
              </span>
            </div>
            <ul className="mt-1.5 list-disc pl-5 space-y-0.5 text-xs text-[#2a2d31]">
              {PROFILE.experience.pillars.map((p) => (
                <li key={p.code}>
                  <strong>{p.title}:</strong> {p.summary}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Education */}
        <section className="mt-4">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#70757d]">
            Education
          </h2>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#141619]">
                {PROFILE.education.institution}
              </p>
              <p className="text-xs text-[#2a2d31]">
                {PROFILE.education.degree} — {PROFILE.education.specialization}
              </p>
            </div>
            <span className="text-[11px] text-[#484c52]">
              {PROFILE.education.timeline}
            </span>
          </div>
        </section>

        {/* Skills */}
        <section className="mt-4">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#70757d]">
            Technical &amp; Professional Skills
          </h2>
          <div className="mt-1 space-y-1 text-xs text-[#2a2d31]">
            <p>
              <strong>Applied Experience:</strong> {experienceSkills}
            </p>
            <p>
              <strong>Working Familiarity:</strong> {familiarSkills}
            </p>
            <p>
              <strong>Active Learning:</strong> {learningSkills}
            </p>
            <p>
              <strong>Business &amp; Professional:</strong>{" "}
              {PROFILE.skills.professionalSkills.map((s) => s.name).join(" · ")}
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="mt-4">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#70757d]">
            Selected Projects
          </h2>
          <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
            {resumeProjects.map((project) => (
              <div key={project.id} className="text-xs">
                <p className="font-semibold text-[#141619]">
                  {project.title}
                  {project.subtitle ? ` — ${project.subtitle}` : ""}{" "}
                  <span className="font-normal text-[#70757d]">
                    ({project.stack.slice(0, 3).join(", ")})
                  </span>
                </p>
                <p className="text-[#2a2d31] leading-snug">{project.tagline}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
