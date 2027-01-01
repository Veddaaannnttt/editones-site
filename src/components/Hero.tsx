import { CSSProperties } from 'react';
import { Play } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/editones';
import {
  HERO_VIDEOS,
  getThumbSrc,
  getThumbSrcSet,
  type VideoItem,
} from '../data/portfolio';
import { useMagnetic } from '../hooks/useMagnetic';
import { InteractiveHoverButton } from './magicui/interactive-hover-button';
import { Reveal } from './Reveal';

interface HeroProps {
  onStartProject: () => void;
  onSelectFrame: (frame: VideoItem) => void;
}

export function Hero({ onStartProject, onSelectFrame }: HeroProps) {
  const magnetic = useMagnetic<HTMLButtonElement>();

  return (
    <section className="bg-ink-black text-white pt-8 md:pt-10 pb-14 lg:pb-20 border-b border-white/[0.08]">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-10 lg:gap-12">
        {/* Editorial Hero Copy — left-aligned, oversized type */}
        <div className="flex flex-col gap-7">
          <Reveal>
            <div className="flex items-center justify-between gap-6 border-b border-white/[0.08] pb-4">
              <span className="flex items-center gap-3 font-display-chivo font-bold text-[12px] tracking-[0.2em] text-white/70 uppercase">
                <span className="h-px w-8 bg-pulse-cyan" aria-hidden="true" />
                Video Editing Agency
              </span>
              <span className="hidden sm:block font-display-chivo font-bold text-[12px] tracking-[0.2em] text-white/45 uppercase">
                Short-Form · Long-Form · Ads
              </span>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <h1 className="font-display-chivo font-black uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.4rem,8.2vw,8.5rem)] text-white">
              Every cut
              <br />
              sets the <span className="text-pulse-cyan">tone.</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <p className="font-subhead-prociono text-[22px] md:text-[28px] leading-[1.35] text-white/85 max-w-xl text-pretty">
                High-retention video editing for creators, founders, and brands.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl("Hi Editones, I'm ready to start a project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-signal px-8 py-3.5"
                >
                  Chat on WhatsApp
                </a>
                <InteractiveHoverButton onClick={onStartProject} className="px-8 py-3.5">
                  Start a Project
                </InteractiveHoverButton>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Showcase Strip: stacked on mobile, 2-column on tablet, uniform-height horizontal strip on desktop (xl+) */}
        <div className="w-full columns-1 md:columns-2 gap-4 lg:gap-5 xl:flex xl:flex-row xl:items-start">
          {HERO_VIDEOS.map((frame, index) => {
            const isPortrait = frame.aspectLabel === '9:16';
            const flexWidthClass = isPortrait ? 'xl:flex-[1]' : 'xl:flex-[2]';
            const frameAspectClass = isPortrait ? 'aspect-[9/16]' : 'aspect-[16/9]';

            return (
              <Reveal
                key={frame.id}
                className={`${flexWidthClass} min-w-0 break-inside-avoid mb-5 xl:mb-0`}
                delay={80 + index * 70}
              >
                <button
                  type="button"
                  onClick={() => onSelectFrame(frame)}
                  onPointerMove={magnetic.onPointerMove}
                  onPointerLeave={magnetic.onPointerLeave}
                  aria-label={`Preview ${frame.title} (${frame.aspectLabel})`}
                  className="video-tile group w-full h-full text-left flex flex-col gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan rounded-[8px]"
                >
                  {/* True 9:16 / 16:9 below xl, exact uniform height on xl+ */}
                  <div
                    className={`frame-lift relative w-full rounded-[8px] overflow-hidden bg-deep-navy border border-white/[0.08] group-hover:border-pulse-cyan/60 ${frameAspectClass} xl:aspect-auto xl:h-[300px]`}
                  >
                    <img
                      src={getThumbSrc(frame)}
                      srcSet={getThumbSrcSet(frame)}
                      sizes="(min-width: 1280px) 34vw, (min-width: 768px) 46vw, 100vw"
                      width={isPortrait ? 768 : 1376}
                      height={isPortrait ? 1376 : 768}
                      alt={frame.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      decoding="async"
                      className="w-full h-full object-cover transition-[transform,filter] duration-[500ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05] group-hover:contrast-[1.05]"
                    />

                    {/* Light scrim + clean circular play mark */}
                    <div
                      className="absolute inset-0 bg-ink-black/15 transition-colors duration-300 group-hover:bg-ink-black/40"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-ink-black/60 border border-white/25 transition-colors duration-200 group-hover:bg-pulse-cyan group-hover:border-pulse-cyan"
                      aria-hidden="true"
                    >
                      <Play
                        size={16}
                        strokeWidth={1.75}
                        className="text-white fill-white translate-x-[1px] transition-colors duration-200 group-hover:text-ink-black group-hover:fill-ink-black"
                      />
                    </span>

                    {/* Aspect badge */}
                    <span className="font-display-chivo font-bold text-[12px] tracking-[0.04em] absolute top-3 left-3 rounded-[4px] bg-ink-black/90 text-pulse-cyan px-2 py-0.5 tabular-nums">
                      {frame.aspectLabel}
                    </span>

                    {/* Flat Pulse Cyan playhead bar — advances to 100% on hover */}
                    <div className="playhead" aria-hidden="true">
                      <div
                        className="playhead-fill"
                        style={{ '--playhead-start': `${frame.progressPct}%` } as CSSProperties}
                      />
                    </div>
                  </div>

                  {/* Caption below the frame */}
                  <div className="flex items-center justify-between gap-3 px-0.5">
                    <span className="font-display-chivo font-bold text-[13px] tracking-[0.02em] text-white uppercase whitespace-nowrap">
                      {frame.title}
                    </span>
                    <span className="font-display-chivo font-bold text-[12px] text-pulse-cyan tabular-nums shrink-0">
                      {frame.duration}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
