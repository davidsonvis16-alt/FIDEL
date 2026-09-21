import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { NavSection } from '../types';
import { siteConfig } from '../config/siteConfig';
import gvLogo from '../assets/images/gv-logo.png';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
}

const links: { id: NavSection; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'book', label: 'The Book' },
  { id: 'articles', label: 'Reading' },
  { id: 'videos', label: 'Talks' },
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'contact', label: 'Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [supportOpen, setSupportOpen] = useState(false);

  useEffect(() => {
    if (!supportOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSupportOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [supportOpen]);

  return (
    <footer className="bg-ink text-paper">
      <div className="shell py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img src={gvLogo} alt="" className="h-7 w-7 object-contain" />
              <span className="font-display text-base tracking-tight">{siteConfig.author.company}</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
              The platform of {siteConfig.author.name} — founder, speaker and author of{' '}
              {siteConfig.book.title}. Ventures across technology, media and property.
            </p>
            <p className="eyebrow mt-6 text-paper/40">{siteConfig.author.location}</p>
          </div>

          <nav className="md:col-span-3">
            <h2 className="eyebrow text-paper/40">Pages</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-paper/70 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="eyebrow text-paper/40">Elsewhere</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {siteConfig.author.socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-paper/70 transition-colors hover:text-paper"
                  >
                    {social.platform}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.author.email}`}
                  className="break-all text-paper/70 transition-colors hover:text-paper"
                >
                  {siteConfig.author.email}
                </a>
              </li>
            </ul>

            <button
              onClick={() => setSupportOpen(true)}
              className="mt-6 text-sm text-paper/70 underline underline-offset-4 transition-colors hover:text-paper"
            >
              Support the mission
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-6 text-[13px] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.author.company}
          </p>
          <p>
            Built by{' '}
            <a
              href="https://portfolio-e-mu.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/80 underline underline-offset-4 transition-colors hover:text-paper"
            >
              Eden
            </a>
          </p>
        </div>
      </div>

      {supportOpen && (
        <div
          className="anim-fade fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Support the mission"
          onClick={() => setSupportOpen(false)}
        >
          <div
            className="anim-rise w-full max-w-sm bg-paper p-8 text-ink"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6">
              <h2 className="font-display text-xl tracking-tight">Support the mission</h2>
              <button
                onClick={() => setSupportOpen(false)}
                aria-label="Close"
                className="link-quiet -mr-2 -mt-1 p-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Contributions go towards backing the next generation of business leaders in Kenya.
            </p>
            <div className="rule mt-6 pt-6">
              <p className="eyebrow">M-Pesa</p>
              <p className="mt-2 font-display text-2xl tracking-tight">0706 577 697</p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
