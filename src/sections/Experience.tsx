import type { EducationItem, ExperienceItem } from '../types/portfolio';
import { HighlightedText } from '../components/ui/HighlightedText';
import { SectionInspectOverlay } from '../components/ui/SectionInspectOverlay';

interface ExperienceProps {
  experience: ExperienceItem[];
  education: EducationItem[];
  highlightedExperienceIds?: string[];
  inspectMode: boolean;
}

type TimelineEntry =
  | { kind: 'role'; id: string; item: ExperienceItem }
  | { kind: 'education'; id: string; item: EducationItem };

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
  const timelineEntries: TimelineEntry[] = [
    ...experience.map((item) => ({ kind: 'role' as const, id: item.id, item })),
    ...education.map((item) => ({ kind: 'education' as const, id: item.id, item })),
  ];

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

        {/* Unified Swiss-grid alternating timeline */}
        <div className="relative mt-14">
          {/* Continuous 1px vertical spine: left gutter on mobile, exact center on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-[7px] w-px bg-[#E5E5E5] dark:bg-[#262626] md:left-1/2 md:-translate-x-px"
          />

          <ol className="space-y-8 md:space-y-10">
            {timelineEntries.map((entry, index) => {
              const isRight = index % 2 === 1;
              const isHighlighted =
                entry.kind === 'role' && highlightedExperienceIds.includes(entry.id);
              const isCurrent = entry.kind === 'role' && Boolean(entry.item.isCurrent);
              const isSolidMarker = isCurrent || isHighlighted;

              return (
                <li
                  key={entry.id}
                  data-timeline-side={isRight ? 'right' : 'left'}
                  className="relative grid grid-cols-1 md:grid-cols-2"
                >
                  {/* Sharp square monochrome spine marker */}
                  <span
                    aria-hidden="true"
                    data-marker-solid={isSolidMarker ? 'true' : 'false'}
                    className={`absolute top-6 left-[3px] z-10 h-[9px] w-[9px] border transition-colors duration-150 md:left-1/2 md:-translate-x-1/2 ${isSolidMarker
                        ? 'border-[#111111] bg-[#111111] dark:border-[#FAFAFA] dark:bg-[#FAFAFA]'
                        : 'border-[#525252] bg-[#F9F9F8] dark:border-[#A3A3A3] dark:bg-[#0A0A0A]'
                      }`}
                  />

                  <div
                    className={`pl-8 md:pl-0 ${isRight
                        ? 'md:col-start-2 md:pl-10'
                        : 'md:col-start-1 md:pr-10'
                      }`}
                  >
                    <article
                      className={`rounded-lg border bg-[#FFFFFF] p-6 transition-colors duration-150 dark:bg-[#121212] ${isHighlighted
                          ? 'border-[#111111] ring-1 ring-[#111111] dark:border-[#FFFFFF] dark:ring-[#FFFFFF]'
                          : 'border-[#E5E5E5] hover:border-[#111111]/40 dark:border-[#262626] dark:hover:border-[#FAFAFA]/40'
                        }`}
                    >
                      {entry.kind === 'role' ? (
                        <>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3] tabular-nums">
                            {entry.item.period}
                            {isCurrent && (
                              <span className="text-[#111111] dark:text-[#FAFAFA]">
                                {' '}
                                · Current
                              </span>
                            )}
                          </p>

                          <h3 className="mt-2 text-lg font-semibold leading-snug text-[#111111] dark:text-[#FAFAFA]">
                            {entry.item.role}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#525252] dark:text-[#A3A3A3]">
                            {entry.item.organization}
                          </p>

                          <ul className="mt-4 space-y-2 text-[14px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] sm:text-[15px]">
                            {entry.item.responsibilities.map((item) => (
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

                          {entry.item.technologies && entry.item.technologies.length > 0 && (
                            <p className="mt-4 border-t border-[#E5E5E5] pt-3.5 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:border-[#262626] dark:text-[#A3A3A3]">
                              {entry.item.technologies.join(' · ')}
                            </p>
                          )}
                        </>
                      ) : (
                        <>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
                            {entry.item.period} · Education
                          </p>

                          <h3 className="mt-2 text-lg font-semibold leading-snug text-[#111111] dark:text-[#FAFAFA]">
                            {entry.item.degree}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#525252] dark:text-[#A3A3A3]">
                            {entry.item.institution} · {entry.item.location}
                          </p>
                          <p className="mt-3.5 border-t border-[#E5E5E5] pt-3.5 text-[14px] leading-[1.65] text-[#525252] dark:border-[#262626] dark:text-[#A3A3A3]">
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[#111111] dark:text-[#FAFAFA]">
                              {entry.item.highlightsLabel}:{' '}
                            </span>
                            {entry.item.highlights.join(' · ')}
                          </p>
                        </>
                      )}
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
