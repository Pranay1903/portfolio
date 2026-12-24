import type { PortfolioProfile } from '../types/portfolio';
import { SectionInspectOverlay } from '../components/ui/SectionInspectOverlay';

interface AboutProps {
  profile: PortfolioProfile;
  inspectMode: boolean;
}

export function About({ profile, inspectMode }: AboutProps) {
  return (
    <section
      id="about"
      className="relative border-b border-[#E5E5E5] bg-[#F9F9F8] py-20 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-28"
    >
      <SectionInspectOverlay enabled={inspectMode} componentLabel="<About />" />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
            About
          </p>
          <h2 className="headline-balance mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#111111] dark:text-[#FAFAFA] sm:text-[28px]">
            Software engineering &amp; technical education.
          </h2>
        </div>

        <div className="lg:col-span-8">
          {profile.aboutLead && (
            <p className="headline-balance text-[17px] font-medium leading-[1.5] tracking-tight text-[#111111] dark:text-[#FAFAFA] sm:text-[18px]">
              {profile.aboutLead}
            </p>
          )}

          <div
            className={`${profile.aboutLead ? 'mt-4' : ''} space-y-5 text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]`}
          >
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {profile.aboutFacts && profile.aboutFacts.length > 0 && (
            <dl className="mt-8 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626]">
              {profile.aboutFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3] sm:col-span-4">
                    {fact.label}
                  </dt>
                  <dd className="text-[14px] leading-[1.55] text-[#111111] dark:text-[#FAFAFA] tabular-nums sm:col-span-8 sm:text-[15px]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
