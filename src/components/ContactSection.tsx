import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const subjects = [
  'Speaking or keynote',
  'Advisory and venture work',
  'Bulk order — The Entrepreneurial Tale',
  'Press and interviews',
  'Marketplace enquiry',
];

export const ContactSection: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: subjects[0],
    company: '',
    message: '',
  });

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [key]: e.target.value });

  const { author } = siteConfig;

  return (
    <section id="contact" className="py-14 md:py-20">
      <div className="shell">
        <header className="max-w-2xl">
          <p className="eyebrow">Contact</p>
          <h1 className="heading mt-4">Start a conversation</h1>
          <p className="lede mt-5">
            Speaking, advisory, partnerships or press — write with a little context and you'll get a
            straight answer.
          </p>
        </header>

        <div className="rule mt-14 grid grid-cols-1 gap-12 pt-14 lg:grid-cols-12 lg:gap-16">
          {/* Direct channels */}
          <div className="lg:col-span-4">
            <h2 className="eyebrow">Direct</h2>
            <ul className="mt-5 space-y-5">
              <li>
                <a
                  href={`https://wa.me/${author.whatsappPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-whatsapp-btn"
                  className="link-quiet group block"
                >
                  <span className="block text-[13px] text-muted">WhatsApp</span>
                  <span className="mt-0.5 inline-flex items-center gap-1.5 font-display text-lg tracking-tight text-ink group-hover:text-clay">
                    {author.whatsappPhone}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${author.email}`} id="contact-email-btn" className="group block">
                  <span className="block text-[13px] text-muted">Email</span>
                  <span className="mt-0.5 inline-flex items-center gap-1.5 break-all font-display text-lg tracking-tight text-ink group-hover:text-clay">
                    {author.email}
                  </span>
                </a>
              </li>
              <li>
                <span className="block text-[13px] text-muted">Based in</span>
                <span className="mt-0.5 block font-display text-lg tracking-tight">
                  {author.location}
                </span>
              </li>
            </ul>

            <h2 className="eyebrow rule mt-10 pt-8">Elsewhere</h2>
            <ul className="mt-5 space-y-3">
              {author.socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-quiet inline-flex items-center gap-1.5 text-[15px]"
                  >
                    {social.platform}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="lg:col-span-8">
            {sent ? (
              <div>
                <h2 className="heading">Message received.</h2>
                <p className="lede mt-5 max-w-lg">
                  Thanks for writing to {author.name}. Someone from {author.company} will reply
                  shortly.
                </p>
                <button onClick={() => setSent(false)} className="btn btn-line mt-8">
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="grid grid-cols-1 gap-8 sm:grid-cols-2"
              >
                <div>
                  <label className="field-label" htmlFor="contact-name">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Your name"
                    className="field"
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="contact-email">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="you@company.com"
                    className="field"
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="contact-subject">
                    About
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={set('subject')}
                    className="field"
                  >
                    {subjects.map((subject) => (
                      <option key={subject}>{subject}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="field-label" htmlFor="contact-company">
                    Company <span className="normal-case text-muted">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.company}
                    onChange={set('company')}
                    placeholder="Where you work"
                    className="field"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="field-label" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="A little about the venture, the date, or what you need."
                    className="field resize-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <button type="submit" id="contact-form-submit-btn" className="btn btn-solid">
                    Send message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
