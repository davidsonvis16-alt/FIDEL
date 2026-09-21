import React from 'react';

/** Splits a line into bold spans and links, leaving plain text alone. */
const inline = (text: string, keyPrefix: string): React.ReactNode[] => {
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  return text.split(pattern).map((part, i) => {
    const key = `${keyPrefix}-${i}`;

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={key} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a
          key={key}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-clay underline underline-offset-4"
        >
          {link[1]}
        </a>
      );
    }

    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
};

/**
 * Renders the small subset of Markdown the content actually uses:
 * headings, blockquotes, bulleted and numbered lists, bold and links.
 */
export const Markdown: React.FC<{ source: string }> = ({ source }) => {
  const blocks = source.trim().split(/\n{2,}/);

  return (
    <div className="space-y-6">
      {blocks.map((raw, i) => {
        const block = raw.trim();
        if (!block) return null;

        const lines = block.split('\n').map((l) => l.trim());
        const key = `b${i}`;

        if (block.startsWith('### ')) {
          return (
            <h3 key={key} className="pt-2 font-display text-lg tracking-tight">
              {block.slice(4)}
            </h3>
          );
        }
        if (block.startsWith('## ')) {
          return (
            <h2 key={key} className="pt-4 font-display text-2xl tracking-tight">
              {block.slice(3)}
            </h2>
          );
        }
        if (block.startsWith('# ')) {
          return (
            <h2 key={key} className="pt-4 font-display text-3xl tracking-tight">
              {block.slice(2)}
            </h2>
          );
        }
        if (block.startsWith('> ')) {
          return (
            <blockquote
              key={key}
              className="border-l-2 border-clay pl-5 font-display text-xl leading-snug tracking-tight"
            >
              {inline(block.replace(/^> /gm, ''), key)}
            </blockquote>
          );
        }

        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={key} className="space-y-3">
              {lines.map((line, j) => (
                <li key={j} className="flex gap-3 text-[17px] leading-[1.7] text-ink-soft">
                  <span className="mt-3 h-px w-4 shrink-0 bg-clay" />
                  <span>{inline(line.slice(2), `${key}-${j}`)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={key} className="space-y-3">
              {lines.map((line, j) => (
                <li key={j} className="flex gap-3 text-[17px] leading-[1.7] text-ink-soft">
                  <span className="eyebrow shrink-0 pt-1.5">
                    {String(j + 1).padStart(2, '0')}
                  </span>
                  <span>{inline(line.replace(/^\d+\.\s/, ''), `${key}-${j}`)}</span>
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={key} className="text-[17px] leading-[1.7] text-ink-soft">
            {inline(block, key)}
          </p>
        );
      })}
    </div>
  );
};
