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
          <p className="font-mono text-xs uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
            About
          </p>
          <h2 className="headline-balance mt-3 text-3xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
            Software engineering &amp; technical education.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-[1.65] text-[#525252] dark:text-[#A3A3A3] lg:col-span-8">
          {profile.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
