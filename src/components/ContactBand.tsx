import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NavSection } from '../types';

interface ContactBandProps {
  onNavigate: (section: NavSection) => void;
}

export const ContactBand: React.FC<ContactBandProps> = ({ onNavigate }) => (
  <section className="bg-paper-deep">
    <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
      <div>
        <h2 className="heading max-w-md">Working on something worth building?</h2>
        <p className="lede mt-4 max-w-md">
          Speaking, advisory or a venture that needs a second pair of eyes — the door is open.
        </p>
      </div>
      <button onClick={() => onNavigate('contact')} className="btn btn-solid shrink-0 self-start">
        Get in touch
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  </section>
);
