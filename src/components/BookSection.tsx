import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { bookPrinciples } from '../data/siteData';
import { siteConfig } from '../config/siteConfig';
import { NavSection } from '../types';
import bookCover from '../assets/images/book_cover_1784735759839.jpg';
import { Reveal } from './Reveal';

interface BookSectionProps {
  onNavigate: (section: NavSection) => void;
}

export const BookSection: React.FC<BookSectionProps> = ({ onNavigate }) => {
  const { book } = siteConfig;

  return (
    <section id="book" className="py-14 md:py-20">
      <div className="shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">The book · {book.publishYear}</p>
            <h1 className="heading mt-4">{book.title}</h1>
            <p className="mt-3 font-display text-xl tracking-tight text-muted">{book.subtitle}</p>
            <p className="lede mt-6 max-w-xl">{book.description}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => onNavigate('contact')} className="btn btn-solid">
                Enquire about copies
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button onClick={() => onNavigate('articles')} className="btn btn-line">
                See the reading list
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="frame aspect-[3/4]">
              <img src={bookCover} alt={`Cover of ${book.title}`} referrerPolicy="no-referrer" />
            </div>
            <p className="mt-3 text-[13px] text-muted">
              {book.author} · {book.publishYear}
            </p>
          </div>
        </div>

        <div className="rule mt-16 pt-14 md:mt-20">
          <h2 className="heading max-w-xl">Four principles the book is built on</h2>

          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2">
            {bookPrinciples.map((principle, i) => (
              <Reveal key={principle.id} delay={(i % 2) * 80}>
                <article className="border-t border-line pt-6">
                  <p className="eyebrow">{principle.number}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-tight">{principle.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                    {principle.description}
                  </p>
                  <p className="mt-5 border-l-2 border-clay pl-4 font-display text-base leading-snug tracking-tight">
                    {principle.quote}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
