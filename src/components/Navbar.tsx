import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavSection } from '../types';
import { siteConfig } from '../config/siteConfig';
import gvLogo from '../assets/images/gv-logo.png';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const navItems: { id: NavSection; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'book', label: 'The Book' },
  { id: 'articles', label: 'Reading' },
  { id: 'videos', label: 'Talks' },
  { id: 'marketplace', label: 'Marketplace' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const go = (id: NavSection) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-paper transition-colors duration-200 ${
        scrolled || menuOpen ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-20">
        <button
          onClick={() => go('home')}
          id="nav-logo-btn"
          className="flex items-center gap-2.5 text-left"
        >
          <img src={gvLogo} alt="" className="h-7 w-7 object-contain" />
          <span className="font-display text-[15px] font-semibold leading-tight tracking-tight">
            {siteConfig.author.company}
          </span>
        </button>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                id={`nav-link-${item.id}`}
                className={`relative py-1 text-sm transition-colors ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-clay transition-all duration-300 ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => go('contact')}
          id="nav-contact-cta"
          className="btn btn-line hidden px-5 py-2.5 text-[13px] md:inline-flex"
        >
          Get in touch
        </button>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          id="nav-mobile-toggle-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="-mr-2 p-2 text-ink md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="anim-fade border-t border-line bg-paper md:hidden">
          <nav className="shell flex flex-col py-2">
            {[{ id: 'home' as NavSection, label: 'Home' }, ...navItems, { id: 'contact' as NavSection, label: 'Contact' }].map(
              (item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  id={`mobile-nav-${item.id}`}
                  className={`flex items-center justify-between border-b border-line py-4 text-left font-display text-xl tracking-tight last:border-b-0 ${
                    activeSection === item.id ? 'text-clay' : 'text-ink'
                  }`}
                >
                  {item.label}
                </button>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
