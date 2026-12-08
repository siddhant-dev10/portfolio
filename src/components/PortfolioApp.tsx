"use client";

import React, { useState } from "react";
import { ProjectItem } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceAndEducationSection } from "@/components/ExperienceAndEducationSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { ProjectModal } from "@/components/ProjectModal";
import { ResumeModal } from "@/components/ResumeModal";

export function PortfolioApp() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <>
      <div className="no-print">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <ExperienceAndEducationSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
