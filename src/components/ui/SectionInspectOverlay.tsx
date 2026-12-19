interface SectionInspectOverlayProps {
  enabled: boolean;
  componentLabel: string;
  paddingLabel?: string;
}

export function SectionInspectOverlay({
  enabled,
  componentLabel,
  paddingLabel = 'py-20 sm:py-28 · max-w-5xl',
}: SectionInspectOverlayProps) {
  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative h-full w-full border-x border-dashed border-[#111111]/15 dark:border-[#FAFAFA]/15">
        <span className="absolute top-3 right-3 rounded border border-[#E5E5E5] bg-[#FFFFFF]/95 px-2 py-0.5 font-mono text-[11px] text-[#111111] dark:border-[#262626] dark:bg-[#121212]/95 dark:text-[#FAFAFA]">
          {componentLabel}
        </span>

        <span className="absolute bottom-3 right-3 rounded border border-[#E5E5E5] bg-[#FFFFFF]/95 px-2 py-0.5 font-mono text-[11px] text-[#525252] dark:border-[#262626] dark:bg-[#121212]/95 dark:text-[#A3A3A3]">
          {paddingLabel}
        </span>
      </div>
    </div>
  );
}
