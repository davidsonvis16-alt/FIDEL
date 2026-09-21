import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import fidelPortrait from '../assets/images/fidel-portrait.jpeg';

interface HeroProps {
  onExploreBook: () => void;
  onReadArticles: () => void;
}

const facts = [
  { label: 'Based in', value: 'Nairobi, working globally' },
  { label: 'Building', value: siteConfig.author.company },
  { label: 'Writing', value: siteConfig.book.title },
];

export const Hero: React.FC<HeroProps> = ({ onExploreBook, onReadArticles }) => {
  return (
    <section id="home" className="pt-14 pb-16 md:pt-24 md:pb-24">
      <div className="shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">{siteConfig.author.title}</p>

            <h1 className="display mt-6 max-w-[15ch]">
              {siteConfig.author.heroHeadline}
              <br />
              {siteConfig.author.heroHeadlineSpan}
            </h1>

            <p className="lede mt-8 max-w-xl">{siteConfig.author.heroSubheadline}</p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button onClick={onExploreBook} id="hero-primary-cta" className="btn btn-solid">
                Read about the book
                <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={onReadArticles} id="hero-secondary-cta" className="btn btn-line">
                See the reading list
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="frame aspect-[4/5] w-full">
              <img
                src={fidelPortrait}
                alt={`${siteConfig.author.name}, founder of ${siteConfig.author.company}`}
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-3 text-[13px] text-muted">
              {siteConfig.author.name} — {siteConfig.author.company}
            </p>
          </div>
        </div>

        <dl className="rule mt-16 grid grid-cols-1 gap-8 pt-8 sm:grid-cols-3 md:mt-20">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="eyebrow">{fact.label}</dt>
              <dd className="mt-2 font-display text-lg tracking-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
