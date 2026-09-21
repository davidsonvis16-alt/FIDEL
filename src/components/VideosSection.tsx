import React, { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';
import { videosData } from '../data/siteData';
import { Video } from '../types';
import { Reveal } from './Reveal';

export const VideosSection: React.FC = () => {
  const [playing, setPlaying] = useState<Video | null>(null);

  const featured = videosData.find((v) => v.featured) ?? videosData[0];
  const rest = videosData.filter((v) => v.id !== featured.id);

  useEffect(() => {
    if (!playing) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPlaying(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [playing]);

  return (
    <section id="videos" className="py-14 md:py-20">
      <div className="shell">
        <header className="max-w-2xl">
          <p className="eyebrow">Talks</p>
          <h1 className="heading mt-4">Keynotes and sessions</h1>
          <p className="lede mt-5">
            Recorded talks for founders and teams — on execution, risk and the practical side of
            running a company.
          </p>
        </header>

        <div className="rule mt-12 grid grid-cols-1 gap-10 pt-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="frame aspect-video">
              <video src="/videos/keynote.mp4" poster={featured.thumbnail} controls preload="metadata" />
            </div>
          </div>

          <div className="lg:col-span-5 lg:self-center">
            <p className="eyebrow">
              {featured.category} · {featured.duration}
            </p>
            <h2 className="mt-3 font-display text-2xl leading-tight tracking-tight sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{featured.description}</p>

            <ul className="rule mt-7 space-y-3 pt-6">
              {featured.keyTakeaways.map((takeaway) => (
                <li key={takeaway} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                  <span className="mt-2 h-px w-4 shrink-0 bg-clay" />
                  {takeaway}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {rest.length > 0 && (
          <div className="rule mt-16 grid grid-cols-1 gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((video, i) => (
              <Reveal key={video.id} delay={(i % 3) * 80}>
                <button onClick={() => setPlaying(video)} className="group w-full text-left">
                  <div className="frame relative aspect-video">
                    <img src={video.thumbnail} alt="" loading="lazy" referrerPolicy="no-referrer" />
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/20 transition-colors group-hover:bg-ink/35">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                    </span>
                  </div>
                  <p className="eyebrow mt-5">
                    {video.category} · {video.duration}
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-snug tracking-tight transition-colors group-hover:text-clay">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft line-clamp-2">
                    {video.description}
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {playing && (
        <div
          className="anim-fade fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={playing.title}
          onClick={() => setPlaying(null)}
        >
          <div className="anim-rise w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between gap-6 text-paper">
              <h3 className="font-display text-base tracking-tight">{playing.title}</h3>
              <button onClick={() => setPlaying(null)} aria-label="Close video" className="p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="frame aspect-video bg-ink">
              <video src="/videos/keynote.mp4" controls autoPlay />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
