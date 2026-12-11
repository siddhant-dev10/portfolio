"use client";

import React, { useEffect, useState } from "react";
import { Download, Printer, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { downloadCvPdf } from "@/lib/generateCvPdf";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [downloading, setDownloading] = useState(false);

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

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCvPdf();
    } finally {
      setDownloading(false);
    }
  };

  const experienceSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "experience")
    .map((s) => s.name)
    .join(", ");
  const familiarSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "familiar")
    .map((s) => s.name)
    .join(", ");
  const learningSkills = PROFILE.skills.technicalStack
    .filter((s) => s.tier === "learning")
    .map((s) => s.name)
    .join(", ");

  const resumeProjects = PROFILE.projects.items.filter(
    (p) => p.status !== "Concept Draft"
  );

  const expMeta = [
    PROFILE.experience.yearsLabel,
    !PROFILE.experience.isPeriodPlaceholder ? PROFILE.experience.period : "",
    !PROFILE.experience.isLocationPlaceholder ? PROFILE.experience.location : "",
  ]
    .filter(Boolean)
    .join(" · ");

  const eduMeta = [
    !PROFILE.education.isTimelinePlaceholder ? PROFILE.education.timeline : "",
    !PROFILE.education.isLocationPlaceholder ? PROFILE.education.location : "",
    !PROFILE.education.isGradePlaceholder ? PROFILE.education.gradeNote : "",
  ]
    .filter(Boolean)
    .join(" · ");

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
            Curriculum Vitae — Two-Page ATS Export
          </h3>
          <p className="text-[11px] text-white/65">
            Synced directly from src/data/profile.ts · Generates clean two-page
            A4 PDF
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#141619] hover:opacity-90 cursor-pointer disabled:opacity-70"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{downloading ? "Generating..." : "Download CV (PDF)"}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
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
        <header className="border-b-2 border-[#141619] pb-4">
          <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#141619]">
            {PROFILE.personal.fullName}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#2a2d31]">
            B.Tech CSE (AI &amp; ML) Student | AI Systems &amp; Business Operations
          </p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#484c52]">
            <span>{PROFILE.personal.location}</span>
            <span>|</span>
            <span>{PROFILE.contact.email}</span>
            <span>|</span>
            <span>{PROFILE.contact.githubHandle}</span>
            <span>|</span>
            <span>{PROFILE.contact.linkedinHandle}</span>
          </div>
        </header>

        {/* Profile Summary */}
        <section className="mt-5">
          <h2 className="border-b border-black/20 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#141619]">
            Profile Summary
          </h2>
          <div className="mt-2 space-y-2 text-xs leading-relaxed text-[#2a2d31]">
            <p>{PROFILE.about.narrative[0]}</p>
            <p>{PROFILE.about.narrative[1]}</p>
            <p>
              <strong className="text-[#141619]">Target Role Alignment:</strong>{" "}
              {PROFILE.contact.preferredRoles.join(" | ")}
            </p>
          </div>
        </section>

        {/* Dedicated Professional Experience */}
        <section className="mt-5">
          <h2 className="border-b border-black/20 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#141619]">
            Professional Experience
          </h2>
          <div className="mt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-bold text-[#141619]">
                {PROFILE.experience.role} — {PROFILE.experience.organization}
              </p>
              <span className="text-xs font-bold text-[#141619]">{expMeta}</span>
            </div>
            <p className="mt-1 text-xs italic leading-relaxed text-[#484c52]">
              {PROFILE.experience.intro}
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#2a2d31]">
              {PROFILE.experience.pillars.map((p) => (
                <li key={p.code}>
                  <strong className="text-[#141619]">{p.title}:</strong>{" "}
                  {p.summary}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Education */}
        <section className="mt-5">
          <h2 className="border-b border-black/20 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#141619]">
            Education
          </h2>
          <div className="mt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-bold text-[#141619]">
                {PROFILE.education.institution}
              </p>
              {eduMeta ? (
                <span className="text-xs text-[#484c52]">{eduMeta}</span>
              ) : null}
            </div>
            <p className="text-xs font-semibold text-[#2a2d31]">
              {PROFILE.education.degree} — {PROFILE.education.specialization}
            </p>
            <ul className="mt-1.5 list-disc pl-5 space-y-0.5 text-xs text-[#2a2d31]">
              {PROFILE.education.focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Core Capabilities & Skills */}
        <section className="mt-5">
          <h2 className="border-b border-black/20 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#141619]">
            Core Capabilities &amp; Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#2a2d31]">
            <p>
              <strong className="text-[#141619]">
                Technical (Applied Experience):
              </strong>{" "}
              {experienceSkills}
            </p>
            <p>
              <strong className="text-[#141619]">
                Technical (Working Familiarity):
              </strong>{" "}
              {familiarSkills} (Gemini Vision, FastEmbed RAG, Multi-Agent
              Workflows)
            </p>
            <p>
              <strong className="text-[#141619]">
                Technical (Active Learning):
              </strong>{" "}
              {learningSkills}
            </p>
            <p>
              <strong className="text-[#141619]">
                Business &amp; Commercial Operations:
              </strong>{" "}
              {PROFILE.skills.professionalSkills.map((s) => s.name).join(", ")}
            </p>
          </div>
        </section>

        {/* Selected Projects & Applied Systems */}
        <section className="mt-5">
          <h2 className="border-b border-black/20 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#141619]">
            Selected Projects &amp; Applied Systems
          </h2>
          <div className="mt-2 space-y-3">
            {resumeProjects.map((project) => {
              const highlightText =
                project.featured || project.id === "shivamos"
                  ? project.id === "shivamos"
                    ? project.highlights[1] ?? project.highlights[0]
                    : project.highlights[0]
                  : "";

              return (
                <div key={project.id} className="text-xs break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-[#141619]">
                      {project.title}
                      {project.subtitle ? ` — ${project.subtitle}` : ""}
                    </p>
                    <span className="text-[11px] text-[#484c52]">
                      {project.timeline} | {project.status}
                    </span>
                  </div>
                  <p className="text-[11px] italic text-[#484c52]">
                    Role: {project.role} | Stack: {project.stack.join(", ")}
                  </p>
                  <ul className="mt-1 list-disc pl-5 space-y-0.5 text-[#2a2d31]">
                    <li>{project.tagline}</li>
                    {highlightText ? <li>{highlightText}</li> : null}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Core Strengths */}
        <section className="mt-5">
          <h2 className="border-b border-black/20 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#141619]">
            Core Strengths
          </h2>
          <ul className="mt-2 list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#2a2d31]">
            {PROFILE.about.strengths.map((strength) => (
              <li key={strength.title}>
                <strong className="text-[#141619]">{strength.title}:</strong>{" "}
                {strength.detail}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
