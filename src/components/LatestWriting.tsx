import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { articlesData } from '../data/siteData';
import { Article, NavSection } from '../types';
import { ArticleCard } from './ArticleCard';
import { ArticleReaderModal } from './ArticleReaderModal';
import { Reveal } from './Reveal';

interface LatestWritingProps {
  onNavigate: (section: NavSection) => void;
}

export const LatestWriting: React.FC<LatestWritingProps> = ({ onNavigate }) => {
  const [reading, setReading] = useState<Article | null>(null);
  const latest = articlesData.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="heading">From the reading list</h2>
          <button
            onClick={() => onNavigate('articles')}
            className="link-quiet inline-flex items-center gap-2 text-sm"
          >
            See all
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="rule mt-8 grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((article, i) => (
            <Reveal key={article.id} delay={i * 80}>
              <ArticleCard article={article} onOpen={setReading} />
            </Reveal>
          ))}
        </div>
      </div>

      <ArticleReaderModal article={reading} onClose={() => setReading(null)} />
    </section>
  );
};
