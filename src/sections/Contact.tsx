import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Mail } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';
import { copyToClipboard } from '../lib/contact';
import { SectionInspectOverlay } from '../components/ui/SectionInspectOverlay';

interface ContactProps {
  profile: PortfolioProfile;
  resumeUrl?: string;
  inspectMode: boolean;
}

const TOPICS = [
  {
    id: 'role',
    label: 'Role Inquiry',
    subject: 'Full-Stack / Frontend Developer Role Inquiry',
    placeholder: 'Hi Pranay, we are hiring for a developer role and would love to connect...',
  },
  {
    id: 'collab',
    label: 'Collaboration',
    subject: 'Project Collaboration Opportunity',
    placeholder: 'Hi Pranay, I have a project idea and wanted to discuss working together...',
  },
  {
    id: 'coffee',
    label: 'Say Hello',
    subject: 'Hello from your portfolio',
    placeholder: 'Hi Pranay, saw your portfolio and wanted to say hello...',
  },
] as const;

export function Contact({ profile, resumeUrl, inspectMode }: ContactProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<(typeof TOPICS)[number]['id']>('role');
  const [note, setNote] = useState('');
  const [copyStatus, setCopyStatus] = useState<{
    copied: boolean;
    message: string;
  }>({ copied: false, message: '' });

  const activeTopic = TOPICS.find((t) => t.id === selectedTopicId) ?? TOPICS[0];

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    activeTopic.subject,
  )}${note.trim() ? `&body=${encodeURIComponent(note.trim())}` : ''}`;

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(profile.email);
    if (ok) {
      setCopyStatus({
        copied: true,
        message: 'Email address copied to clipboard.',
      });
    } else {
      setCopyStatus({
        copied: false,
        message: `Clipboard access unavailable. Please copy ${profile.email} manually.`,
      });
    }
    window.setTimeout(() => {
      setCopyStatus({ copied: false, message: '' });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F9F9F8] py-20 dark:bg-[#0A0A0A] sm:py-28"
    >
      <SectionInspectOverlay enabled={inspectMode} componentLabel="<Contact />" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
            Contact
          </p>
          <h2 className="headline-balance mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#111111] dark:text-[#FAFAFA] sm:text-[28px]">
            Get in touch for developer roles or collaborations.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-6 dark:border-[#262626] dark:bg-[#121212]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Direct Email
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] underline-offset-4 hover:underline dark:text-[#FAFAFA]"
                  >
                    <Mail
                      className="h-4 w-4 text-[#525252] dark:text-[#A3A3A3]"
                      aria-hidden="true"
                    />
                    <span>{profile.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E5E5E5] bg-[#F9F9F8] px-3 py-1.5 text-xs font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                  >
                    {copyStatus.copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3.5 w-3.5 text-[#525252] dark:text-[#A3A3A3]"
                          aria-hidden="true"
                        />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div
                aria-live="polite"
                className="min-h-[20px] text-xs text-[#525252] dark:text-[#A3A3A3]"
              >
                {copyStatus.message}
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#E5E5E5] pt-5 dark:border-[#262626]">
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E5E5E5] bg-[#F9F9F8] px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E5E5E5] bg-[#F9F9F8] px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Zero-backend Quick Email Composer (no Web3Forms key required) */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-6 dark:border-[#262626] dark:bg-[#121212] sm:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  Quick Email Draft
                </p>
                <p className="mt-1.5 text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                  Pick a topic and draft a quick note—opens directly in your email app.
                </p>
              </div>

              <div
                className="mt-5 flex flex-wrap gap-2"
                role="group"
                aria-label="Email subject topic"
              >
                {TOPICS.map((topic) => {
                  const isActive = topic.id === selectedTopicId;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedTopicId(topic.id)}
                      className={`inline-flex min-h-[38px] items-center rounded-md border px-3.5 py-1.5 font-mono text-xs transition-colors duration-150 whitespace-nowrap shrink-0 ${isActive
                          ? 'border-[#111111] bg-[#111111] text-[#FFFFFF] dark:border-[#FFFFFF] dark:bg-[#FFFFFF] dark:text-[#0A0A0A]'
                          : 'border-[#E5E5E5] bg-[#F9F9F8] text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]'
                        }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="quick-email-note"
                  className="block text-sm font-medium text-[#111111] dark:text-[#FAFAFA]"
                >
                  Short Note <span className="font-normal text-[#525252] dark:text-[#A3A3A3]">(optional)</span>
                </label>
                <textarea
                  id="quick-email-note"
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={activeTopic.placeholder}
                  className="mt-2 w-full rounded-md border border-[#E5E5E5] bg-[#F9F9F8] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#525252]/70 focus:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:placeholder:text-[#A3A3A3]/70 dark:focus:border-[#FAFAFA]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#111111] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2E2E2E] dark:bg-[#FFFFFF] dark:text-[#0A0A0A] dark:hover:bg-[#E5E5E5]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>

                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Pranay_Patel_Resume.pdf"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#E5E5E5] bg-[#F9F9F8] px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                  >
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    <span>Resume PDF</span>
                  </a>
                )}
              </div>

              <p className="mt-5 border-t border-[#E5E5E5] pt-4 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:border-[#262626] dark:text-[#A3A3A3]">
                {profile.location} · {profile.availability}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
