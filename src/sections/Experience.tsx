import type { EducationItem, ExperienceItem } from '../types/portfolio';
import { HighlightedText } from '../components/ui/HighlightedText';
import { SectionInspectOverlay } from '../components/ui/SectionInspectOverlay';

interface ExperienceProps {
  experience: ExperienceItem[];
  education: EducationItem[];
  highlightedExperienceIds?: string[];
  inspectMode: boolean;
}

const EXPERIENCE_HIGHLIGHTS = [
  'Angular, Bootstrap, and Angular Material',
  'Core Web Vitals',
  'Fabric.js',
  'ASP.NET Core and Angular',
  'API integration',
] as const;

export function Experience({
  experience,
  education,
  highlightedExperienceIds = [],
  inspectMode,
}: ExperienceProps) {
  return (
    <section
      id="experience"
      className="relative border-b border-[#E5E5E5] bg-[#F9F9F8] py-20 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-28"
    >
      <SectionInspectOverlay enabled={inspectMode} componentLabel="<Experience />" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
            Experience &amp; Education
          </p>
          <h2 className="headline-balance mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#111111] dark:text-[#FAFAFA] sm:text-[28px]">
            Work history and academic foundation.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626]">
          {experience.map((role) => {
            const isHighlighted = highlightedExperienceIds.includes(role.id);

            return (
              <article
                key={role.id}
                className={`grid grid-cols-1 gap-4 py-8 transition-colors duration-150 md:grid-cols-12 md:gap-8 ${isHighlighted
                    ? 'bg-[#FFFFFF] px-4 -mx-4 rounded-md border border-[#111111] dark:bg-[#121212] dark:border-[#FFFFFF]'
                    : ''
                  }`}
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3] tabular-nums">
                    {role.period}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="text-lg font-semibold leading-snug text-[#111111] dark:text-[#FAFAFA]">
                    {role.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#525252] dark:text-[#A3A3A3]">
                    {role.organization}
                  </p>

                  <ul className="mt-4 space-y-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] sm:text-[15px]">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 bg-[#111111] dark:bg-[#FAFAFA]"
                          aria-hidden="true"
                        />
                        <span>
                          <HighlightedText
                            text={item}
                            phrases={EXPERIENCE_HIGHLIGHTS}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>

                  {role.technologies && role.technologies.length > 0 && (
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                      {role.technologies.join(' · ')}
                    </p>
                  )}
                </div>
              </article>
            );
          })}

          {education.map((edu) => (
            <article
              key={edu.id}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                  {edu.period} · Education
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-lg font-semibold leading-snug text-[#111111] dark:text-[#FAFAFA]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#525252] dark:text-[#A3A3A3]">
                  {edu.institution} · {edu.location}
                </p>
                <p className="mt-3 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#111111] dark:text-[#FAFAFA]">
                    {edu.highlightsLabel}:{' '}
                  </span>
                  {edu.highlights.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
