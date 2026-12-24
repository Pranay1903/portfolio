import { ArrowUpRight } from 'lucide-react';
import type {
  ExperienceItem,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from '../types/portfolio';
import { SectionInspectOverlay } from '../components/ui/SectionInspectOverlay';

interface SkillsProps {
  categories: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  selectedSkill: SkillItem | null;
  inspectMode: boolean;
  onSelectSkill: (skill: SkillItem | null) => void;
  onOpenProject: (project: ProjectItem) => void;
}

export function Skills({
  categories,
  projects,
  experience,
  selectedSkill,
  inspectMode,
  onSelectSkill,
  onOpenProject,
}: SkillsProps) {
  const matchedProjects = selectedSkill?.projectIds
    ? projects.filter((p) => selectedSkill.projectIds?.includes(p.id))
    : [];

  const matchedRoles = selectedSkill?.experienceIds
    ? experience.filter((e) => selectedSkill.experienceIds?.includes(e.id))
    : [];

  return (
    <section
      id="stack"
      className="relative border-b border-[#E5E5E5] bg-[#F9F9F8] py-20 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-28"
    >
      <SectionInspectOverlay enabled={inspectMode} componentLabel="<TechStack />" />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
            Technical Stack
          </p>
          <h2 className="headline-balance mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#111111] dark:text-[#FAFAFA] sm:text-[28px]">
            Tools used across production and coursework.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
            Select any skill to highlight matching projects and roles below.
          </p>

          {selectedSkill && (
            <div className="mt-6 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-5 dark:border-[#262626] dark:bg-[#121212]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                    {selectedSkill.level === 'practical' ? 'Applied' : 'Foundational'}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold leading-snug text-[#111111] dark:text-[#FAFAFA]">
                    {selectedSkill.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectSkill(null)}
                  className="font-mono text-[11px] uppercase tracking-wider text-[#525252] underline underline-offset-4 transition-colors duration-150 hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-[#FAFAFA]"
                >
                  Clear
                </button>
              </div>

              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                {selectedSkill.context}
              </p>

              {matchedProjects.length > 0 && (
                <div className="mt-4 border-t border-[#E5E5E5] pt-3.5 dark:border-[#262626]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                    Matching Projects
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {matchedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex items-center justify-between text-left text-xs font-semibold text-[#111111] hover:underline underline-offset-4 dark:text-[#FAFAFA]"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedRoles.length > 0 && (
                <div className="mt-4 border-t border-[#E5E5E5] pt-3.5 dark:border-[#262626]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                    Matching Roles
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-[#111111] dark:text-[#FAFAFA]">
                    {matchedRoles.map((role) => (
                      <li key={role.id}>
                        <a href="#experience" className="font-medium hover:underline underline-offset-4">
                          {role.role} — {role.organization}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="divide-y divide-[#E5E5E5] border-t border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626] lg:col-span-8 lg:border-t-0">
          {categories.map((category) => (
            <div key={category.id} className="py-6 first:pt-0 last:pb-0">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3] sm:col-span-4 sm:pt-2.5">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2 sm:col-span-8">
                  {category.skills.map((skill) => {
                    const isSelected = selectedSkill?.id === skill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => onSelectSkill(isSelected ? null : skill)}
                        aria-pressed={isSelected}
                        className={`min-h-[40px] rounded-md border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${isSelected
                            ? 'border-[#111111] bg-[#111111] text-[#FFFFFF] dark:border-[#FFFFFF] dark:bg-[#FFFFFF] dark:text-[#0A0A0A]'
                            : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]'
                          }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
