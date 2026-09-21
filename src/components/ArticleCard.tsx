import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onOpen: (article: Article) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onOpen }) => (
  <article className="group">
    <button onClick={() => onOpen(article)} className="w-full text-left">
      <div className="frame aspect-[4/3] w-full">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="transition-opacity duration-300 group-hover:opacity-90"
        />
      </div>

      <p className="eyebrow mt-5">{article.category}</p>

      <h3 className="mt-2.5 font-display text-xl leading-snug tracking-tight transition-colors group-hover:text-clay">
        {article.title}
      </h3>

      <p className="mt-2.5 text-sm leading-relaxed text-ink-soft line-clamp-3">{article.summary}</p>

      <p className="mt-4 text-[13px] text-muted">
        {article.readTime}
        {article.externalUrl ? ` · ${new URL(article.externalUrl).hostname.replace('www.', '')}` : ''}
      </p>
    </button>
  </article>
);
