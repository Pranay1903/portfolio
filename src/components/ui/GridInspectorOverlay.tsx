interface GridInspectorOverlayProps {
  enabled: boolean;
}

export function GridInspectorOverlay({ enabled }: GridInspectorOverlayProps) {
  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <div className="mx-auto grid h-full max-w-5xl grid-cols-4 gap-4 px-4 sm:grid-cols-8 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className={`h-full border-x border-[#111111]/[0.07] dark:border-[#FAFAFA]/[0.07] ${
              index >= 4 && index < 8
                ? 'hidden sm:block'
                : index >= 8
                  ? 'hidden lg:block'
                  : ''
            }`}
          />
        ))}
      </div>
    </div>
  );
}
