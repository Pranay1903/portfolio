import { ArrowDownRight, FileDown } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';
import { XRayDesk } from '../components/ui/XRayDesk';
import { SectionInspectOverlay } from '../components/ui/SectionInspectOverlay';

interface HeroProps {
  profile: PortfolioProfile;
  resumeUrl: string;
  inspectMode: boolean;
}

export function Hero({ profile, resumeUrl, inspectMode }: HeroProps) {
  return (
    <section
      id="top"
      className="relative border-b border-[#E5E5E5] bg-[#F9F9F8] py-20 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-28"
    >
      <SectionInspectOverlay enabled={inspectMode} componentLabel="<Hero />" />

      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.22fr_1fr] lg:gap-12 lg:px-8">
        {/* Left 55%: Typography & CTAs */}
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
            {profile.title}
          </p>

          <h1 className="headline-balance mt-4 text-4xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.1]">
            {profile.headline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
            {profile.summary}
          </p>

          <p className="mt-5 font-mono text-xs uppercase tracking-wider text-[#111111] dark:text-[#FAFAFA]">
            {profile.availability}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#111111] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2E2E2E] dark:bg-[#FFFFFF] dark:text-[#0A0A0A] dark:hover:bg-[#E5E5E5] whitespace-nowrap shrink-0"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Pranay_Patel_Resume.pdf"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E5E5E5] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] whitespace-nowrap shrink-0"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        {/* Right 45%: Interactive X-Ray Desk */}
        <div>
          <XRayDesk />
        </div>
      </div>
    </section>
  );
}
