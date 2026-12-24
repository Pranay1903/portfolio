import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import {
  deriveProjectFilters,
  filterProjects,
  type ProjectFilterOption,
} from '../lib/projects';
import { HighlightedText } from '../components/ui/HighlightedText';
import { ProjectIllustration } from '../components/ui/ProjectIllustration';
import { SectionInspectOverlay } from '../components/ui/SectionInspectOverlay';

interface ProjectsProps {
  projects: ProjectItem[];
  highlightedProjectIds?: string[];
  inspectMode: boolean;
  onOpenProject: (project: ProjectItem) => void;
}

const PROJECT_SUMMARY_HIGHLIGHTS = [
  'PHP and MySQL',
  'ASP.NET Core, Entity Framework, and SQL Server',
] as const;

export function Projects({
  projects,
  highlightedProjectIds = [],
  inspectMode,
  onOpenProject,
}: ProjectsProps) {
  const filterOptions = useMemo(() => deriveProjectFilters(projects), [projects]);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterOption>('All Work');

  const visibleProjects = useMemo(
    () => filterProjects(projects, filterOptions.length > 0 ? activeFilter : 'All Work'),
    [projects, activeFilter, filterOptions.length],
  );

  return (
    <section
      id="projects"
      className="relative border-b border-[#E5E5E5] bg-[#F9F9F8] py-20 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-28"
    >
      <SectionInspectOverlay enabled={inspectMode} componentLabel="<ProjectGrid />" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
              Selected Projects
            </p>
            <h2 className="headline-balance mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#111111] dark:text-[#FAFAFA] sm:text-[28px]">
              Full-stack applications built from schema to interface.
            </h2>
          </div>

          {filterOptions.length > 0 && (
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-md border border-[#E5E5E5] bg-[#FFFFFF] p-1 dark:border-[#262626] dark:bg-[#121212]"
            >
              {filterOptions.map((option) => {
                const active = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded px-3.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${active
                        ? 'bg-[#111111] text-[#FFFFFF] dark:bg-[#FFFFFF] dark:text-[#0A0A0A]'
                        : 'text-[#525252] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-[#FAFAFA]'
                      }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const isHighlighted = highlightedProjectIds.includes(project.id);

            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between rounded-lg border bg-[#FFFFFF] p-6 transition-colors duration-150 dark:bg-[#121212] ${isHighlighted
                    ? 'border-[#111111] ring-1 ring-[#111111] dark:border-[#FFFFFF] dark:ring-[#FFFFFF]'
                    : 'border-[#E5E5E5] hover:border-[#111111]/50 dark:border-[#262626] dark:hover:border-[#FAFAFA]/50'
                  }`}
              >
                <div>
                  <ProjectIllustration project={project} />

                  <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-[#111111] dark:text-[#FAFAFA]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                    <HighlightedText
                      text={project.summary}
                      phrases={PROJECT_SUMMARY_HIGHLIGHTS}
                    />
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-[#E5E5E5] pt-5 dark:border-[#262626] sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                    {project.actualStack.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-md bg-[#111111] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2E2E2E] dark:bg-[#FFFFFF] dark:text-[#0A0A0A] dark:hover:bg-[#E5E5E5] whitespace-nowrap shrink-0 sm:self-auto"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
