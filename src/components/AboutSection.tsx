import React from 'react';
import { timelineEvents } from '../data/siteData';
import { siteConfig } from '../config/siteConfig';
import fidelPortrait from '../assets/images/fidel-portrait.jpeg';
import { Reveal } from './Reveal';

const pillars = [
  {
    title: 'Mission',
    body: 'Give founders the practical frameworks, risk tools and clear thinking they need to work through complicated markets — without the theatre.',
  },
  {
    title: 'Method',
    body: 'Demystify capital and unit economics, build ownership into the culture, and keep advisory close enough to the ground to be useful.',
  },
  {
    title: 'Vision',
    body: 'A working network of entrepreneurs, builders and capital partners who back operational discipline over hype.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="shell">
        <header className="max-w-2xl">
          <p className="eyebrow">About</p>
          <h1 className="heading mt-4">{siteConfig.author.name}</h1>
          <p className="lede mt-5">{siteConfig.author.bioSummary}</p>
        </header>

        <div className="rule mt-14 grid grid-cols-1 gap-12 pt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="frame aspect-[4/5]">
              <img src={fidelPortrait} alt={siteConfig.author.name} referrerPolicy="no-referrer" />
            </div>
            <blockquote className="mt-6 border-l-2 border-clay pl-5 font-display text-lg leading-snug tracking-tight">
              “Building businesses is not about avoiding uncertainty. It is about finding clarity in
              the middle of the noise.”
            </blockquote>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl tracking-tight">The short version</h2>
            <div className="mt-5 space-y-5 text-[16px] leading-[1.7] text-ink-soft">
              <p>
                Fidel began on the operating side of technology and distribution, where the gap
                between a good strategy and a shipped result was impossible to ignore. Most ventures
                were not short of ideas. They were short of execution.
              </p>
              <p>
                {siteConfig.author.company} grew out of that observation — an ecosystem that removes
                friction for ambitious founders by supplying the legal, technical and capital
                scaffolding that turns an idea into something durable.
              </p>
              <p>
                Today the work spans advisory, writing, keynotes and a small portfolio of ventures
                across technology, media and property.
              </p>
            </div>

            <dl className="rule mt-10 grid grid-cols-2 gap-8 pt-8 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="col-span-2 sm:col-span-1">
                  <dt className="font-display text-base tracking-tight">{pillar.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">{pillar.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Timeline */}
        <div className="rule mt-16 pt-14 md:mt-20">
          <h2 className="heading">A short chronology</h2>

          <ol className="mt-10">
            {timelineEvents.map((event, i) => (
              <Reveal as="li" key={event.year} delay={i * 70}>
                <div className="grid grid-cols-1 gap-3 border-t border-line py-8 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-2">
                    <span className="font-display text-2xl tracking-tight text-clay">
                      {event.year}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl tracking-tight">{event.title}</h3>
                    <p className="mt-1 text-sm text-muted">{event.subtitle}</p>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                      {event.description}
                    </p>
                    {event.highlightStat && (
                      <p className="eyebrow mt-4">{event.highlightStat}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
