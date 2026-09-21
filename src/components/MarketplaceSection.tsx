import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { marketplaceItems } from '../data/siteData';
import { MarketplaceItem } from '../types';
import { Reveal } from './Reveal';

/** Derived from the listings themselves, so empty filters never show up. */
const categories = ['All', ...Array.from(new Set(marketplaceItems.map((i) => i.category)))];

export const MarketplaceSection: React.FC = () => {
  const [category, setCategory] = useState('All');
  const [enquiry, setEnquiry] = useState<MarketplaceItem | null>(null);
  const [sent, setSent] = useState(false);

  const items = marketplaceItems.filter(
    (item) => category === 'All' || item.category === category
  );

  useEffect(() => {
    if (!enquiry) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setEnquiry(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [enquiry]);

  const close = () => {
    setEnquiry(null);
    setSent(false);
  };

  return (
    <section id="marketplace" className="py-14 md:py-20">
      <div className="shell">
        <header className="max-w-2xl">
          <p className="eyebrow">Marketplace</p>
          <h1 className="heading mt-4">Things we are currently moving</h1>
          <p className="lede mt-5">
            Vehicles, property, services and partnership slots. Every listing is handled directly —
            send a note and you get a person, not a queue.
          </p>
        </header>

        <div className="rule no-bar mt-12 flex gap-2 overflow-x-auto pt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              id={`marketplace-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              className={`chip ${category === cat ? 'chip-on' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {items.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 80}>
                <article className="group flex h-full flex-col">
                  <div className="frame aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </div>

                  <p className="eyebrow mt-5">
                    {item.category}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>

                  <h2 className="mt-2.5 font-display text-xl leading-snug tracking-tight">
                    {item.title}
                  </h2>

                  <p className="mt-1.5 font-display text-base tracking-tight text-clay">
                    {item.priceOrValue}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-ink-soft line-clamp-3">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-[13px] text-muted">
                    {item.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex gap-2.5">
                        <span className="mt-2 h-px w-3 shrink-0 bg-line" />
                        <span className="line-clamp-1">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center gap-5 pt-6">
                    <button
                      onClick={() => setEnquiry(item)}
                      id={`marketplace-inquire-btn-${item.id}`}
                      className="btn btn-line px-5 py-2.5 text-[13px]"
                    >
                      Enquire
                    </button>
                    {item.externalUrl && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-quiet inline-flex items-center gap-1.5 text-[13px]"
                      >
                        View listing
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="rule mt-12 py-20 text-center text-ink-soft">
            Nothing listed under {category} right now.
          </p>
        )}
      </div>

      {enquiry && (
        <div
          className="anim-fade fixed inset-0 z-50 flex items-end justify-center bg-ink/60 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Enquire about ${enquiry.title}`}
          onClick={close}
        >
          <div
            className="anim-rise w-full max-w-lg bg-paper p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">{enquiry.category}</p>
                <h2 className="mt-2 font-display text-2xl tracking-tight">{enquiry.title}</h2>
              </div>
              <button onClick={close} aria-label="Close" className="link-quiet -mr-2 -mt-1 p-2">
                <X className="h-5 w-5" />
              </button>
            </div>

            {sent ? (
              <div className="rule mt-8 pt-8">
                <p className="font-display text-xl tracking-tight">Thanks — that's with us.</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                  We'll come back to you about {enquiry.title} within a day.
                </p>
                <button onClick={close} className="btn btn-line mt-7">
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="rule mt-8 space-y-6 pt-8"
              >
                <div>
                  <label className="field-label" htmlFor="enquiry-name">
                    Name
                  </label>
                  <input id="enquiry-name" required type="text" className="field" placeholder="Your name" />
                </div>
                <div>
                  <label className="field-label" htmlFor="enquiry-email">
                    Email
                  </label>
                  <input id="enquiry-email" required type="email" className="field" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="field-label" htmlFor="enquiry-message">
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    className="field resize-none"
                    defaultValue={`I'm interested in ${enquiry.title}. Could you send full details?`}
                  />
                </div>
                <button type="submit" className="btn btn-solid w-full">
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
