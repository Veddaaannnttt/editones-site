import { CSSProperties, useState } from 'react';
import { Play } from 'lucide-react';
import {
  PORTFOLIO_VIDEOS,
  formatTag,
  getThumbSrc,
  getThumbSrcSet,
  type PortfolioFilter,
  type VideoItem,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const FILTER_TABS: { id: PortfolioFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'short-form', label: 'Short-Form' },
  { id: 'long-form', label: 'Long-Form' },
];

interface SelectedWorkProps {
  onSelectWork: (item: VideoItem) => void;
}

function PortfolioCard({
  item,
  onSelect,
  number,
  isPortrait,
  stretchPortrait = false,
  delay = 0,
}: {
  item: VideoItem;
  onSelect: (item: VideoItem) => void;
  /** Two-digit display index in the current view, e.g. "01" */
  number: string;
  isPortrait: boolean;
  stretchPortrait?: boolean;
  delay?: number;
}) {
  return (
    <Reveal className={stretchPortrait ? 'h-full' : ''} delay={delay}>
      <article className={`video-tile group flex flex-col ${stretchPortrait ? 'h-full' : ''}`}>
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={`Preview ${item.title}`}
          className="text-left flex flex-col gap-4 w-full h-full flex-1 cursor-pointer rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pulse-cyan"
        >
          <div
            className={`frame-lift relative w-full overflow-hidden rounded-[8px] border border-white/[0.08] bg-deep-navy group-hover:border-pulse-cyan/60 ${
              stretchPortrait
                ? 'aspect-[9/16] md:aspect-auto md:flex-1 md:min-h-0'
                : isPortrait
                  ? 'aspect-[9/16]'
                  : 'aspect-[16/9]'
            }`}
          >
            <img
              src={getThumbSrc(item)}
              srcSet={getThumbSrcSet(item)}
              sizes={
                isPortrait
                  ? '(min-width: 1024px) 28vw, (min-width: 768px) 30vw, 100vw'
                  : '(min-width: 1024px) 50vw, (min-width: 768px) 52vw, 100vw'
              }
              width={isPortrait ? 768 : 1376}
              height={isPortrait ? 1376 : 768}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-[transform,filter] duration-[500ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05] group-hover:contrast-[1.05]"
            />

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

            <span className="font-display-chivo font-bold text-[12px] tracking-[0.04em] absolute top-3 left-3 rounded-[4px] bg-ink-black/90 text-pulse-cyan px-2 py-0.5 tabular-nums">
              {item.aspectLabel}
            </span>

            {/* Flat Pulse Cyan playhead bar — advances to 100% on hover/focus */}
            <div className="playhead" aria-hidden="true">
              <div
                className="playhead-fill"
                style={{ '--playhead-start': `${item.progressPct}%` } as CSSProperties}
              />
            </div>
          </div>

          {/* Editorial caption below the frame */}
          <div className="flex flex-col gap-2 px-0.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-display-chivo font-bold text-[11px] tracking-[0.14em] text-white/40 tabular-nums">
                  {number}
                </span>
                <span className="font-display-chivo font-bold text-[11px] tracking-[0.14em] text-pulse-cyan uppercase truncate">
                  {formatTag(item)}
                </span>
              </div>
              <span className="font-display-chivo font-bold text-[12px] text-white/50 tabular-nums shrink-0">
                {item.duration}
              </span>
            </div>
            <h3 className="font-display-chivo font-bold text-[19px] md:text-[21px] leading-[1.2] tracking-[-0.015em] text-white transition-colors duration-200 group-hover:text-pulse-cyan">
              {item.title}
            </h3>
          </div>
        </button>
      </article>
    </Reveal>
  );
}

export function SelectedWork({ onSelectWork }: SelectedWorkProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');

  const shortFormItems = PORTFOLIO_VIDEOS.filter((item) => item.format === 'short-form');
  const longFormItems = PORTFOLIO_VIDEOS.filter((item) => item.format === 'long-form');

  // Picks for the asymmetric "All" showcase (all read from src/data/portfolio.ts):
  // Top row: [9:16 portrait] [2 stacked 16:9 landscapes] [9:16 portrait]
  // Bottom row: [16:9 landscape] [16:9 landscape]
  const leftPortrait = shortFormItems[0];
  const rightPortrait = shortFormItems[1];
  const centerTopLandscape = longFormItems[0];
  const centerBottomLandscape = longFormItems[2];
  const bottomLeftLandscape = longFormItems[1];
  const bottomRightLandscape = longFormItems[3];

  // Any extra videos added to portfolio.ts render automatically below the main grid.
  const extraItems = [...shortFormItems.slice(2), ...longFormItems.slice(4)];
  const num = (position: number) => String(position).padStart(2, '0');
  return (
    <section
      id="work"
      className="bg-ink-black text-white py-24 md:py-32 lg:py-36 border-b border-white/[0.08] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-12">
        {/* Header + ONLY 3 Filter Tabs */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/[0.08]">
            <SectionHeading
              title="Our Portfolio"
              subhead="Let the edits speak first."
            />

            <div
              role="tablist"
              aria-label="Filter portfolio by format"
              className="flex flex-wrap items-center gap-7"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative min-h-[40px] px-0 pb-2 font-display-chivo font-bold text-[13px] tracking-[0.14em] uppercase cursor-pointer select-none transition-colors duration-[150ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan rounded-[4px] ${
                      isSelected ? 'text-white' : 'text-white/45 hover:text-white'
                    }`}
                  >
                    {tab.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2px] bg-pulse-cyan origin-left transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isSelected ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* View 1: ALL — True-Format Asymmetric Grid */}
        {activeFilter === 'all' && (
          <div className="flex flex-col gap-12">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)] gap-x-6 gap-y-12 md:items-stretch">
              {/* Left 9:16 Portrait */}
              {leftPortrait && (
                <PortfolioCard
                  item={leftPortrait}
                  onSelect={onSelectWork}
                  number={num(1)}
                  isPortrait
                  stretchPortrait
                  delay={0}
                />
              )}

              {/* Center Stacked 16:9 Landscapes */}
              <div className="flex flex-col gap-12">
                {centerTopLandscape && (
                  <PortfolioCard
                    item={centerTopLandscape}
                    onSelect={onSelectWork}
                    number={num(2)}
                    isPortrait={false}
                    delay={80}
                  />
                )}
                {centerBottomLandscape && (
                  <PortfolioCard
                    item={centerBottomLandscape}
                    onSelect={onSelectWork}
                    number={num(3)}
                    isPortrait={false}
                    delay={140}
                  />
                )}
              </div>

              {/* Right 9:16 Portrait */}
              {rightPortrait && (
                <PortfolioCard
                  item={rightPortrait}
                  onSelect={onSelectWork}
                  number={num(4)}
                  isPortrait
                  stretchPortrait
                  delay={60}
                />
              )}
            </div>

            {/* Bottom Row: 2 Wide 16:9 Landscapes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12 items-start">
              {bottomLeftLandscape && (
                <PortfolioCard
                  item={bottomLeftLandscape}
                  onSelect={onSelectWork}
                  number={num(5)}
                  isPortrait={false}
                  delay={40}
                />
              )}
              {bottomRightLandscape && (
                <PortfolioCard
                  item={bottomRightLandscape}
                  onSelect={onSelectWork}
                  number={num(6)}
                  isPortrait={false}
                  delay={100}
                />
              )}
            </div>

            {/* Extra videos (7th item onward) */}
            {extraItems.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 items-start">
                {extraItems.map((item, index) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    onSelect={onSelectWork}
                    number={num(7 + index)}
                    isPortrait={item.aspectLabel === '9:16'}
                    delay={(index % 3) * 80}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* View 2: SHORT-FORM — Clean vertical 9:16 tiles in a neat row */}
        {activeFilter === 'short-form' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12 items-start">
            {shortFormItems.map((item, index) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onSelect={onSelectWork}
                number={num(index + 1)}
                isPortrait
                delay={index * 80}
              />
            ))}
          </div>
        )}

        {/* View 3: LONG-FORM — Wide 16:9 tiles in a balanced 2-column grid */}
        {activeFilter === 'long-form' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12 items-start">
            {longFormItems.map((item, index) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onSelect={onSelectWork}
                number={num(index + 1)}
                isPortrait={false}
                delay={(index % 2) * 80}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
