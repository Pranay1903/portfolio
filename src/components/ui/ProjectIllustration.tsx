import { useEffect, useState } from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { resolvePublicAssetUrl } from '../../lib/contact';

interface ProjectIllustrationProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Renders project.imageUrl (or screenshots[0]) at 16:10 with object-cover object-top
 * and zero layout shift, falling back cleanly to a dual-theme Swiss-grid wireframe.
 */
export function ProjectIllustration({ project, className = '' }: ProjectIllustrationProps) {
  const rawImageSrc = project.imageUrl || project.screenshots?.[0]?.src;
  const imageAlt =
    project.screenshots?.[0]?.alt || `${project.title} application screenshot`;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [rawImageSrc]);

  if (rawImageSrc && !imgError) {
    const resolvedSrc = rawImageSrc.startsWith('http')
      ? rawImageSrc
      : resolvePublicAssetUrl(rawImageSrc);

    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#121212] ${className}`}
      >
        <img
          src={resolvedSrc}
          alt={imageAlt}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <figure
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#F9F9F8] dark:border-[#262626] dark:bg-[#0A0A0A] ${className}`}
    >
      {project.illustrationVariant === 'ticketing-grid' ? (
        <svg
          viewBox="0 0 640 400"
          className="h-full w-full"
          role="img"
          aria-label={`Swiss-grid geometric wireframe diagram for ${project.title}`}
        >
          <defs>
            <pattern id="swiss-grid-ticket" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                className="stroke-[#E5E5E5] dark:stroke-[#262626]"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="640" height="400" className="fill-[#F9F9F8] dark:fill-[#0A0A0A]" />
          <rect width="640" height="400" fill="url(#swiss-grid-ticket)" />

          <rect
            x="96"
            y="48"
            width="448"
            height="304"
            className="fill-[#FFFFFF] stroke-[#E5E5E5] dark:fill-[#121212] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <line
            x1="160"
            y1="96"
            x2="480"
            y2="96"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="2"
          />
          <line
            x1="192"
            y1="112"
            x2="448"
            y2="112"
            className="stroke-[#D4D4D4] dark:stroke-[#262626]"
            strokeWidth="1"
          />

          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 8 }).map((__, col) => {
              const x = 166 + col * 40;
              const y = 144 + row * 38;
              const isSelected = (row === 1 && (col === 3 || col === 4)) || (row === 2 && col === 3);
              const isReserved = (row === 0 && (col === 2 || col === 5)) || (row === 2 && col === 6);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="24"
                  height="22"
                  className={
                    isSelected
                      ? 'fill-[#111111] stroke-[#111111] dark:fill-[#FAFAFA] dark:stroke-[#FAFAFA]'
                      : isReserved
                        ? 'fill-[#E5E5E5] stroke-[#A3A3A3] dark:fill-[#262626] dark:stroke-[#525252]'
                        : 'fill-[#FFFFFF] stroke-[#A3A3A3] dark:fill-[#0A0A0A] dark:stroke-[#525252]'
                  }
                  strokeWidth="1.25"
                />
              );
            }),
          )}

          <line
            x1="166"
            y1="318"
            x2="474"
            y2="318"
            className="stroke-[#E5E5E5] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <circle cx="166" cy="318" r="4" className="fill-[#111111] dark:fill-[#FAFAFA]" />
          <circle cx="320" cy="318" r="4" className="fill-[#525252] dark:fill-[#A3A3A3]" />
          <circle cx="474" cy="318" r="4" className="fill-[#111111] dark:fill-[#FAFAFA]" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 640 400"
          className="h-full w-full"
          role="img"
          aria-label={`Swiss-grid geometric wireframe diagram for ${project.title}`}
        >
          <defs>
            <pattern id="swiss-grid-portal" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                className="stroke-[#E5E5E5] dark:stroke-[#262626]"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="640" height="400" className="fill-[#F9F9F8] dark:fill-[#0A0A0A]" />
          <rect width="640" height="400" fill="url(#swiss-grid-portal)" />

          <rect
            x="96"
            y="48"
            width="448"
            height="304"
            className="fill-[#FFFFFF] stroke-[#E5E5E5] dark:fill-[#121212] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />

          <rect
            x="136"
            y="96"
            width="144"
            height="168"
            className="fill-[#F9F9F8] stroke-[#111111] dark:fill-[#0A0A0A] dark:stroke-[#FAFAFA]"
            strokeWidth="1.5"
          />
          <rect
            x="156"
            y="120"
            width="48"
            height="12"
            className="fill-[#111111] dark:fill-[#FAFAFA]"
          />
          <line
            x1="156"
            y1="158"
            x2="256"
            y2="158"
            className="stroke-[#A3A3A3] dark:stroke-[#737373]"
            strokeWidth="1.5"
          />
          <line
            x1="156"
            y1="184"
            x2="240"
            y2="184"
            className="stroke-[#D4D4D4] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <line
            x1="156"
            y1="210"
            x2="248"
            y2="210"
            className="stroke-[#D4D4D4] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />

          <rect
            x="360"
            y="96"
            width="144"
            height="168"
            className="fill-[#F9F9F8] stroke-[#525252] dark:fill-[#0A0A0A] dark:stroke-[#A3A3A3]"
            strokeWidth="1.5"
          />
          <circle
            cx="388"
            cy="128"
            r="10"
            fill="none"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="1.5"
          />
          <line
            x1="380"
            y1="158"
            x2="480"
            y2="158"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="1.5"
          />
          <line
            x1="380"
            y1="184"
            x2="464"
            y2="184"
            className="stroke-[#D4D4D4] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <line
            x1="380"
            y1="210"
            x2="472"
            y2="210"
            className="stroke-[#D4D4D4] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />

          <line
            x1="280"
            y1="156"
            x2="360"
            y2="156"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <line
            x1="360"
            y1="206"
            x2="280"
            y2="206"
            className="stroke-[#111111] dark:stroke-[#FAFAFA]"
            strokeWidth="1.5"
          />
          <circle cx="320" cy="156" r="4" className="fill-[#111111] dark:fill-[#FAFAFA]" />
          <circle
            cx="320"
            cy="206"
            r="4"
            className="fill-[#FFFFFF] stroke-[#111111] dark:fill-[#121212] dark:stroke-[#FAFAFA]"
            strokeWidth="1.5"
          />

          <line
            x1="136"
            y1="304"
            x2="504"
            y2="304"
            className="stroke-[#E5E5E5] dark:stroke-[#262626]"
            strokeWidth="1.5"
          />
          <rect
            x="288"
            y="294"
            width="64"
            height="20"
            className="fill-[#FFFFFF] stroke-[#111111] dark:fill-[#121212] dark:stroke-[#FAFAFA]"
            strokeWidth="1.25"
          />
        </svg>
      )}
      <figcaption className="absolute bottom-3 left-3 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-[#A3A3A3]">
        Wireframe Diagram
      </figcaption>
    </figure>
  );
}
