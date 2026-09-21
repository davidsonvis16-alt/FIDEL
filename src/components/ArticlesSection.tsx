import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { articlesData } from '../data/siteData';
import { Article } from '../types';
import { ArticleCard } from './ArticleCard';
import { ArticleReaderModal } from './ArticleReaderModal';
import { Reveal } from './Reveal';

/** Derived from the content itself, so a new category never needs a code change. */
const categories = ['All', ...Array.from(new Set(articlesData.map((a) => a.category)))];

export const ArticlesSection: React.FC = () => {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [reading, setReading] = useState<Article | null>(null);

  const term = query.trim().toLowerCase();
  const unfiltered = category === 'All' && term === '';

  const featured = articlesData.find((a) => a.featured) ?? articlesData[0];

  const filtered = articlesData.filter((article) => {
    if (category !== 'All' && article.category !== category) return false;
    if (!term) return true;
    return (
      article.title.toLowerCase().includes(term) ||
      article.summary.toLowerCase().includes(term) ||
      article.tags.some((tag) => tag.toLowerCase().includes(term))
    );
  });

  const grid = unfiltered ? filtered.filter((a) => a.id !== featured.id) : filtered;

  return (
    <section id="articles" className="py-14 md:py-20">
      <div className="shell">
        <header className="max-w-2xl">
          <p className="eyebrow">Reading</p>
          <h1 className="heading mt-4">What we read, and why it's worth your time</h1>
          <p className="lede mt-5">
            A working reading list on execution, risk and leadership — each entry with a short note
            on what to take from it.
          </p>
        </header>

        {/* Featured piece */}
        {unfiltered && featured && (
          <Reveal className="rule mt-12 pt-12">
            <button
              onClick={() => setReading(featured)}
              className="group grid w-full grid-cols-1 gap-8 text-left lg:grid-cols-12 lg:gap-12"
            >
              <div className="frame aspect-[16/10] lg:col-span-7">
                <img
                  src={featured.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="transition-opacity duration-300 group-hover:opacity-90"
                />
              </div>
              <div className="lg:col-span-5 lg:self-center">
                <p className="eyebrow">Featured · {featured.category}</p>
                <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight transition-colors group-hover:text-clay sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{featured.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-ink">
                  Read the notes
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          </Reveal>
        )}

        {/* Filters */}
        <div className="rule mt-14 flex flex-col gap-5 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-bar flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                id={`articles-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                className={`chip ${category === cat ? 'chip-on' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the list"
              id="articles-search-input"
              className="field pl-6"
            />
          </div>
        </div>

        {/* Grid */}
        {grid.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
            {grid.map((article, i) => (
              <Reveal key={article.id} delay={(i % 3) * 80}>
                <ArticleCard article={article} onOpen={setReading} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="rule mt-12 py-20 text-center">
            <p className="text-ink-soft">Nothing matches that search yet.</p>
            <button
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="btn btn-line mt-6"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <ArticleReaderModal article={reading} onClose={() => setReading(null)} />
    </section>
  );
};
