import { useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { HighlightedText } from './HighlightedText';
import { ProjectIllustration } from './ProjectIllustration';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const MODAL_SUMMARY_HIGHLIGHTS = [
  'PHP and MySQL',
  'ASP.NET Core, Entity Framework, and SQL Server',
] as const;

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(Boolean(project), dialogRef, onClose);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      <div
        className="fixed inset-0 bg-[#111111]/45 dark:bg-[#000000]/75"
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        tabIndex={-1}
        className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-6 dark:border-[#262626] dark:bg-[#121212] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] pb-5 dark:border-[#262626]">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
            <h3
              id="case-study-title"
              className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-[#111111] dark:text-[#FAFAFA] sm:text-[28px]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#E5E5E5] bg-[#F9F9F8] text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-7">
          <ProjectIllustration project={project} />

          <p className="text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
            <HighlightedText
              text={project.summary}
              phrases={MODAL_SUMMARY_HIGHLIGHTS}
            />
          </p>

          <div className="grid grid-cols-1 gap-6 border-t border-[#E5E5E5] pt-6 dark:border-[#262626] sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Problem Statement
              </h4>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                {project.problem}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Personal Contribution
              </h4>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                {project.personalContribution}
              </p>
            </div>
          </div>

          <div className="border-t border-[#E5E5E5] pt-6 dark:border-[#262626]">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
              Implemented Features
            </h4>
            <ul className="mt-3 space-y-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] sm:text-[15px]">
              {project.implementedFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 h-1 w-1 shrink-0 bg-[#111111] dark:bg-[#FAFAFA]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#E5E5E5] pt-6 dark:border-[#262626] sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Architecture Notes
              </h4>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                {project.architectureNotes}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Database Design
              </h4>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                {project.databaseDetails}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#E5E5E5] pt-6 dark:border-[#262626] sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Engineering Challenge
              </h4>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                {project.challenges}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Solution
              </h4>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                {project.solutions}
              </p>
            </div>
          </div>

          {project.measuredResults && project.measuredResults.length > 0 && (
            <div className="border-t border-[#E5E5E5] pt-6 dark:border-[#262626]">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                Measured Outcomes
              </h4>
              <ul className="mt-3 space-y-1.5 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                {project.measuredResults.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-4 border-t border-[#E5E5E5] pt-6 dark:border-[#262626] sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
              {project.actualStack.join(' · ')}
            </p>

            {(project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#111111] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2E2E2E] dark:bg-[#FFFFFF] dark:text-[#0A0A0A] dark:hover:bg-[#E5E5E5] whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] whitespace-nowrap shrink-0"
                  >
                    <span>Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
