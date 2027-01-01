import { CSSProperties } from 'react';
import { Play } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/editones';
import { HERO_VIDEOS, type VideoItem } from '../data/portfolio';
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
    <section className="bg-ink-black text-white pt-14 md:pt-20 pb-20 lg:pb-28 border-b border-white/[0.08]">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col items-center gap-12 lg:gap-16">
        {/* Centered Editorial Hero Copy */}
        <Reveal className="w-full">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
            <h1 className="font-display-chivo font-black text-[36px] leading-[1.06] tracking-[-0.025em] md:text-[64px] md:leading-[1.05] md:tracking-[-0.03em] text-white uppercase text-balance">
              EVERY CUT SETS THE TONE.
            </h1>
            <p className="font-subhead-prociono text-[22px] md:text-[24px] leading-[1.38] text-white/95 max-w-2xl text-pretty">
              High-retention video editing for creators, founders, and brands.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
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

        {/* Showcase Strip: stacked on mobile, true-format 2-column on tablet, uniform-height horizontal strip on desktop (xl+) */}
        <div className="w-full columns-1 md:columns-2 gap-4 lg:gap-5 xl:flex xl:flex-row xl:items-stretch">
          {HERO_VIDEOS.map((frame, index) => {
            const isPortrait = frame.aspectLabel === '9:16';
            const flexWidthClass = isPortrait ? 'xl:flex-[1]' : 'xl:flex-[2]';
            const frameAspectClass = isPortrait ? 'aspect-[9/16]' : 'aspect-[16/9]';

            return (
              <Reveal
                key={frame.id}
                className={`${flexWidthClass} min-w-0 break-inside-avoid mb-4 lg:mb-5 xl:mb-0`}
                delay={80 + index * 70}
              >
                <button
                  type="button"
                  onClick={() => onSelectFrame(frame)}
                  onPointerMove={magnetic.onPointerMove}
                  onPointerLeave={magnetic.onPointerLeave}
                  aria-label={`Preview ${frame.title} (${frame.aspectLabel})`}
                  className="video-tile group w-full h-full text-left rounded-[8px] bg-deep-navy border border-white/[0.08] overflow-hidden flex flex-col hover:border-pulse-cyan/70 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan cursor-pointer"
                >
                  {/* True 9:16 / 16:9 below xl, exact uniform height h-[300px] on xl+ */}
                  <div
                    className={`relative w-full ${frameAspectClass} xl:aspect-auto xl:h-[300px] overflow-hidden bg-ink-black`}
                  >
                    <img
                      src={frame.image}
                      alt={frame.alt}
                      className="w-full h-full object-cover transition-transform duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] group-hover:contrast-[1.06]"
                    />

                    {/* Subtle dark scrim + clean minimal play icon (zero heavy gray box) */}
                    <div className="absolute inset-0 bg-ink-black/28 flex items-center justify-center transition-colors duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:bg-ink-black/12">
                      <Play
                        size={isPortrait ? 30 : 34}
                        strokeWidth={1.75}
                        className="text-white/95 fill-white/95 transition-all duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 group-hover:text-pulse-cyan group-hover:fill-pulse-cyan"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Aspect badge: R_inner = 4px inside 8px outer frame */}
                    <span className="font-display-chivo font-bold text-[12px] tracking-[0.04em] absolute top-3 left-3 rounded-[4px] bg-ink-black/90 text-pulse-cyan px-2 py-0.5 tabular-nums">
                      {frame.aspectLabel}
                    </span>

                    {/* Flat crisp Pulse Cyan playhead bar — advances to 100% on hover */}
                    <div className="playhead" aria-hidden="true">
                      <div
                        className="playhead-fill"
                        style={{ '--playhead-start': `${frame.progressPct}%` } as CSSProperties}
                      />
                    </div>
                  </div>

                  {/* Tight balanced footer row */}
                  <div className="px-3 lg:px-4 py-3 flex items-center justify-between gap-2 border-t border-white/[0.08] mt-auto">
                    <span className="font-display-chivo font-bold text-[12px] lg:text-[13px] tracking-[-0.005em] text-white whitespace-nowrap">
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
