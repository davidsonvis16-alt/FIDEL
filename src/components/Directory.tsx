import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NavSection } from '../types';
import { Reveal } from './Reveal';

interface DirectoryProps {
  onNavigate: (section: NavSection) => void;
}

const entries: { id: NavSection; index: string; title: string; blurb: string }[] = [
  {
    id: 'about',
    index: '01',
    title: 'About',
    blurb: 'The background, the lab, and how the work is actually done.',
  },
  {
    id: 'book',
    index: '02',
    title: 'The Entrepreneurial Tale',
    blurb: 'Four principles for turning an idea into a business that holds up.',
  },
  {
    id: 'articles',
    index: '03',
    title: 'Reading',
    blurb: 'A working list on risk, leadership and getting things shipped.',
  },
  {
    id: 'videos',
    index: '04',
    title: 'Talks',
    blurb: 'Keynotes and sessions recorded for founders and teams.',
  },
  {
    id: 'marketplace',
    index: '05',
    title: 'Marketplace',
    blurb: 'Vehicles, property, services and partnerships, handled directly.',
  },
];

export const Directory: React.FC<DirectoryProps> = ({ onNavigate }) => {
  return (
    <section className="bg-paper-deep py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <h2 className="eyebrow">Where to go next</h2>
        </Reveal>

        <ul className="mt-8">
          {entries.map((entry, i) => (
            <Reveal as="li" key={entry.id} delay={i * 60}>
              <button
                onClick={() => onNavigate(entry.id)}
                id={`directory-${entry.id}`}
                className="group flex w-full items-baseline gap-5 border-t border-line py-6 text-left transition-colors hover:text-clay sm:gap-10 sm:py-7"
              >
                <span className="eyebrow shrink-0 pt-1">{entry.index}</span>
                <span className="flex-1">
                  <span className="block font-display text-2xl tracking-tight sm:text-3xl">
                    {entry.title}
                  </span>
                  <span className="mt-1.5 block max-w-lg text-sm text-muted">{entry.blurb}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 self-center text-muted transition-colors group-hover:text-clay" />
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};
