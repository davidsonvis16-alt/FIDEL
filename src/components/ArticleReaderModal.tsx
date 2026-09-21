import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Link2, X } from 'lucide-react';
import { Article } from '../types';
import { Markdown } from './Markdown';

interface ArticleReaderModalProps {
  article: Article | null;
  onClose: () => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({ article, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;

    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="anim-fade fixed inset-0 z-50 overflow-y-auto bg-ink/60"
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      onClick={onClose}
    >
      <div
        className="anim-rise mx-auto min-h-full w-full max-w-3xl bg-paper sm:my-8 sm:min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper px-6 py-3.5 sm:px-10">
          <button
            onClick={onClose}
            id="article-back-btn"
            className="link-quiet inline-flex items-center gap-2 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <div className="flex items-center gap-1">
            <button
              onClick={handleCopy}
              id="article-share-btn"
              className="link-quiet inline-flex items-center gap-2 px-3 py-1.5 text-[13px]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
              {copied ? 'Link copied' : 'Copy link'}
            </button>
            <button
              onClick={onClose}
              id="article-close-btn"
              aria-label="Close article"
              className="link-quiet p-2"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <article className="px-6 pb-20 pt-10 sm:px-10 sm:pt-14">
          <p className="eyebrow">
            {article.category} · {article.readTime}
          </p>

          <h1 className="heading mt-4">{article.title}</h1>

          <p className="lede mt-5">{article.summary}</p>

          <p className="mt-6 text-[13px] text-muted">{article.publishedAt}</p>

          <div className="frame mt-10 aspect-[16/9]">
            <img src={article.image} alt="" referrerPolicy="no-referrer" />
          </div>

          {article.authorNote && (
            <p className="mt-10 border-l-2 border-line pl-5 text-sm leading-relaxed text-muted">
              <span className="eyebrow block">Author note</span>
              <span className="mt-2 block">{article.authorNote}</span>
            </p>
          )}

          <div className="mt-10">
            <Markdown source={article.body} />
          </div>

          {article.externalUrl && (
            <a
              href={article.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line mt-10"
            >
              Visit the source
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}

          <div className="rule mt-14 flex flex-wrap gap-2 pt-6">
            {article.tags.map((tag) => (
              <span key={tag} className="chip cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};
