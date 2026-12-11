"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { downloadCvPdf } from "@/lib/generateCvPdf";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>(
    PROFILE.contact.preferredRoles[0]
  );
  const [senderName, setSenderName] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [downloading, setDownloading] = useState(false);

  const handleCvDownload = async () => {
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback
    }
  };

  const handleComposeBrief = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Role Inquiry (${selectedRole}) — ${
      organization || senderName || "Hiring Team"
    }`;
    const body = [
      `Hi Siddhant,`,
      ``,
      `Role Track: ${selectedRole}`,
      senderName ? `From: ${senderName}` : "",
      organization ? `Organization: ${organization}` : "",
      ``,
      message || "We would like to connect regarding an opportunity.",
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${
      PROFILE.contact.email
    }?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Recruiter Overview + Verified Social Channels */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                    06 / Connect
                  </p>
                  <h2
                    id="contact-heading"
                    className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)]"
                  >
                    Open to engineering, AI/ML &amp; business operations conversations.
                  </h2>
                  <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                    Whether hiring for software development, AI systems internships, or
                    structured business coordination, I bring reliability, clear
                    documentation, and fast adaptability.
                  </p>
                </div>

                {/* Direct Channel Cards */}
                <div className="space-y-3">
                  {/* Email */}
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                          Email
                        </p>
                        <a
                          href={`mailto:${PROFILE.contact.email}`}
                          className="block truncate text-sm font-medium text-[var(--ink-primary)] hover:underline"
                        >
                          {PROFILE.contact.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* GitHub */}
                  <a
                    href={PROFILE.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 flex items-center justify-between gap-3 hover:border-[var(--border-strong)] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--ink-primary)]">
                        <GitHubIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                          GitHub
                        </p>
                        <p className="truncate text-sm font-medium text-[var(--ink-primary)]">
                          {PROFILE.contact.githubHandle}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] group-hover:border-[var(--border-strong)]">
                      <span>Visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 flex items-center justify-between gap-3 hover:border-[var(--border-strong)] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--ink-primary)]">
                        <LinkedInIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                          LinkedIn
                        </p>
                        <p className="truncate text-sm font-medium text-[var(--ink-primary)]">
                          {PROFILE.contact.linkedinHandle}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] group-hover:border-[var(--border-strong)]">
                      <span>Connect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>

                  {/* Instagram */}
                  <a
                    href={PROFILE.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 flex items-center justify-between gap-3 hover:border-[var(--border-strong)] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--ink-primary)]">
                        <InstagramIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                          Instagram
                        </p>
                        <p className="truncate text-sm font-medium text-[var(--ink-primary)]">
                          {PROFILE.contact.instagramHandle}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] group-hover:border-[var(--border-strong)]">
                      <span>Follow</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Recruiter Inquiry Composer */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleComposeBrief}
                  className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-9 shadow-[var(--shadow-soft)] space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
                        Recruiter Quick Brief
                      </h3>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                        Opens a pre-filled inquiry addressed directly to{" "}
                        {PROFILE.contact.email}.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCvDownload}
                      disabled={downloading}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer disabled:opacity-70"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{downloading ? "Generating..." : "Download CV"}</span>
                    </button>
                  </div>

                  {/* Role Track Pills */}
                  <div className="space-y-2.5">
                    <span className="block font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      Role Alignment
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PROFILE.contact.preferredRoles.map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setSelectedRole(role)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer border ${
                            selectedRole === role
                              ? "bg-[var(--ink-primary)] text-[var(--bg-primary)] border-transparent"
                              : "bg-[var(--bg-secondary)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)]"
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="recruiter-name"
                        className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="recruiter-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Recruiter or hiring manager"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="recruiter-org"
                        className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                      >
                        Company / Team
                      </label>
                      <input
                        id="recruiter-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Organization name"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="recruiter-message"
                      className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                    >
                      Opportunity Details
                    </label>
                    <textarea
                      id="recruiter-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share role scope, timeline, or preferred interview window..."
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-medium text-[var(--bg-primary)] hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Open Email Draft</span>
                    </button>

                    <span className="font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                      Direct mailto · Zero third-party tracking
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              {PROFILE.personal.fullName}
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
              {PROFILE.education.degree} ({PROFILE.education.specialization}) ·{" "}
              {PROFILE.education.institution}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--ink-secondary)]">
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-primary)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-primary)] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-primary)] transition-colors"
            >
              Instagram
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="hover:text-[var(--ink-primary)] transition-colors"
            >
              Email
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              Printable CV
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
