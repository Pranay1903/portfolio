import { Fragment } from 'react';

interface HighlightedTextProps {
  text: string;
  phrases: readonly string[];
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Renders plain prose with selected high-signal phrases elevated strictly via
 * primary ink contrast and medium weight (no raw HTML, no pills, no colors).
 */
export function HighlightedText({ text, phrases }: HighlightedTextProps) {
  if (phrases.length === 0) {
    return <>{text}</>;
  }

  const uniqueSorted = Array.from(new Set(phrases))
    .filter((phrase) => phrase.length > 0)
    .sort((a, b) => b.length - a.length);

  if (uniqueSorted.length === 0) {
    return <>{text}</>;
  }

  const pattern = new RegExp(`(${uniqueSorted.map(escapeRegExp).join('|')})`, 'g');
  const matchSet = new Set(uniqueSorted);
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) =>
        matchSet.has(part) ? (
          <strong
            key={`${index}-${part}`}
            className="font-medium text-[#111111] dark:text-[#FAFAFA]"
          >
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
