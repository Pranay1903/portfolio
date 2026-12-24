import { useRef, useState } from 'react';
import { FileDown, LayoutGrid, Menu, Moon, Sun, X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import type { ThemeMode } from '../../hooks/useTheme';

interface HeaderProps {
  brandName: string;
  resumeUrl: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  inspectMode: boolean;
  onToggleInspect: () => void;
  activeSectionId?: string | null;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export function Header({
  brandName,
  resumeUrl,
  theme,
  onToggleTheme,
  inspectMode,
  onToggleInspect,
  activeSectionId = null,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(mobileOpen, drawerRef, () => setMobileOpen(false));

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-[#F9F9F8] dark:border-[#262626] dark:bg-[#0A0A0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF] dark:focus:bg-[#FFFFFF] dark:focus:text-[#0A0A0A]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Left: Brand wordmark */}
        <a
          href="#top"
          className="text-base font-semibold tracking-tight text-[#111111] transition-colors duration-150 hover:text-[#525252] dark:text-[#FAFAFA] dark:hover:text-[#A3A3A3] whitespace-nowrap shrink-0"
        >
          {brandName}
        </a>

        {/* Center: 4 single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSectionId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`text-sm font-medium transition-colors duration-150 hover:text-[#111111] hover:underline hover:underline-offset-8 decoration-[#111111] dark:hover:text-[#FAFAFA] dark:decoration-[#FAFAFA] whitespace-nowrap shrink-0 ${isActive
                    ? 'text-[#111111] underline underline-offset-8 dark:text-[#FAFAFA]'
                    : 'text-[#525252] dark:text-[#A3A3A3]'
                  }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme toggle + Grid Inspector toggle + Resume PDF */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleInspect}
            aria-pressed={inspectMode}
            aria-label="Toggle layout grid inspector"
            className={`hidden sm:inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-medium font-mono transition-colors duration-150 whitespace-nowrap shrink-0 ${inspectMode
                ? 'border-[#111111] bg-[#111111] text-[#FFFFFF] dark:border-[#FFFFFF] dark:bg-[#FFFFFF] dark:text-[#0A0A0A]'
                : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]'
              }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inspect</span>
          </button>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Pranay_Patel_Resume.pdf"
            className="hidden md:inline-flex h-9 items-center gap-2 rounded-md bg-[#111111] px-4 text-xs font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2E2E2E] dark:bg-[#FFFFFF] dark:text-[#0A0A0A] dark:hover:bg-[#E5E5E5] whitespace-nowrap shrink-0"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accessible mobile navigation drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="presentation">
          <div
            className="fixed inset-0 bg-[#111111]/45 dark:bg-[#000000]/70"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-[#E5E5E5] bg-[#F9F9F8] p-6 dark:border-[#262626] dark:bg-[#0A0A0A]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 dark:border-[#262626]">
                <span className="text-base font-semibold text-[#111111] dark:text-[#FAFAFA]">
                  {brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] transition-colors duration-150 hover:border-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation links" className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSectionId === link.href.slice(1);
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center rounded-md px-3 text-base transition-colors duration-150 hover:bg-[#FFFFFF] dark:hover:bg-[#121212] ${isActive
                          ? 'bg-[#FFFFFF] font-semibold text-[#111111] dark:bg-[#121212] dark:text-[#FAFAFA]'
                          : 'font-medium text-[#525252] dark:text-[#A3A3A3]'
                        }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-6 flex flex-col gap-2 border-t border-[#E5E5E5] pt-5 dark:border-[#262626]">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="flex min-h-[44px] items-center justify-between rounded-md border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA]"
                >
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onToggleInspect}
                  aria-pressed={inspectMode}
                  className={`flex min-h-[44px] items-center justify-between rounded-md border px-3.5 text-sm font-medium ${inspectMode
                      ? 'border-[#111111] bg-[#111111] text-[#FFFFFF] dark:border-[#FFFFFF] dark:bg-[#FFFFFF] dark:text-[#0A0A0A]'
                      : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA]'
                    }`}
                >
                  <span>Grid Inspector</span>
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="border-t border-[#E5E5E5] pt-5 dark:border-[#262626]">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Pranay_Patel_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#111111] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2E2E2E] dark:bg-[#FFFFFF] dark:text-[#0A0A0A] dark:hover:bg-[#E5E5E5]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
