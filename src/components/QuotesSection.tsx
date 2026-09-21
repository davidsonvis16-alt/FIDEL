import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { quotesData } from '../data/siteData';

export const QuotesSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const quote = quotesData[index];

  const step = (dir: 1 | -1) =>
    setIndex((prev) => (prev + dir + quotesData.length) % quotesData.length);

  return (
    <section className="bg-ink py-20 text-paper md:py-28">
      <div className="shell">
        <p className="eyebrow text-paper/50">Worth keeping in mind</p>

        <figure key={quote.id} className="anim-fade mt-8 md:mt-12">
          <blockquote className="max-w-4xl font-display text-[clamp(1.75rem,4.2vw,3.25rem)] leading-[1.12] font-medium tracking-[-0.03em]">
            “{quote.text}”
          </blockquote>
          <figcaption className="mt-8 text-sm text-paper/60">
            <span className="text-paper">{quote.author}</span> — {quote.title}
          </figcaption>
        </figure>

        <div className="mt-12 flex items-center gap-6 border-t border-paper/15 pt-6">
          <div className="flex gap-2">
            <button
              onClick={() => step(-1)}
              id="quote-prev-btn"
              aria-label="Previous quote"
              className="border border-paper/25 p-2.5 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => step(1)}
              id="quote-next-btn"
              aria-label="Next quote"
              className="border border-paper/25 p-2.5 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <span className="text-sm tabular-nums text-paper/50">
            {String(index + 1).padStart(2, '0')} / {String(quotesData.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
};
