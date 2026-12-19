import { ArrowUpRight } from 'lucide-react';
import type { PortfolioProfile } from '../../types/portfolio';

interface FooterProps {
  profile: PortfolioProfile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E5E5] bg-[#F9F9F8] dark:border-[#262626] dark:bg-[#0A0A0A]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-xs text-[#525252] dark:text-[#A3A3A3]">
          © {year} {profile.name} · {profile.location}
        </p>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#525252] dark:text-[#A3A3A3]">
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[#111111] dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[#111111] dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="transition-colors duration-150 hover:text-[#111111] dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
