import { CSSProperties, useState } from 'react';
import { Play } from 'lucide-react';
import { PORTFOLIO_VIDEOS, formatTag, type PortfolioFilter, type VideoItem } from '../data/portfolio';
import { useMagnetic } from '../hooks/useMagnetic';
import { Reveal } from './Reveal';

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
  isPortrait,
  stretchPortrait = false,
  delay = 0,
}: {
  item: VideoItem;
  onSelect: (item: VideoItem) => void;
  isPortrait: boolean;
  stretchPortrait?: boolean;
  delay?: number;
}) {
  const magnetic = useMagnetic<HTMLElement>();

  return (
    <Reveal className={stretchPortrait ? 'h-full' : ''} delay={delay}>
      <article
        onPointerMove={magnetic.onPointerMove}
        onPointerLeave={magnetic.onPointerLeave}
        className={`video-tile group w-full rounded-[8px] bg-deep-navy border border-white/[0.08] overflow-hidden flex flex-col hover:border-pulse-cyan/70 ${
          stretchPortrait ? 'h-full' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={`Preview ${item.title}`}
          className="text-left flex flex-col w-full h-full flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pulse-cyan"
        >
          <div
            className={`relative w-full ${
              stretchPortrait
                ? 'aspect-[9/16] md:aspect-auto md:flex-1 md:min-h-0'
                : isPortrait
                  ? 'aspect-[9/16]'
                  : 'aspect-[16/9]'
            } overflow-hidden bg-ink-black`}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] group-hover:contrast-[1.06]"
            />
            <div className="absolute inset-0 bg-ink-black/28 flex items-center justify-center transition-colors duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:bg-ink-black/12">
              <Play
                size={isPortrait ? 32 : 34}
                strokeWidth={1.75}
                className="text-white/95 fill-white/95 transition-all duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 group-hover:text-pulse-cyan group-hover:fill-pulse-cyan"
                aria-hidden="true"
              />
            </div>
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

          {/* Tight balanced footer — zero wasted vertical space */}
          <div className="px-4 py-3.5 flex flex-col gap-1 border-t border-white/[0.08] mt-auto">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display-chivo font-bold text-[12px] tracking-[0.04em] text-pulse-cyan uppercase truncate">
                {formatTag(item)}
              </span>
              <span className="font-display-chivo font-bold text-[12px] text-white/65 tabular-nums shrink-0">
                {item.duration}
              </span>
            </div>
            <h3 className="font-display-chivo font-bold text-[18px] leading-[1.25] tracking-[-0.015em] text-white">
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
  return (
    <section
      id="work"
      className="bg-ink-black text-white py-20 lg:py-28 border-b border-white/[0.08] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-10">
        {/* Header + ONLY 3 Filter Tabs */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div className="flex flex-col gap-3">
              <h2 className="font-display-chivo font-black text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.025em] text-white uppercase">
                OUR PORTFOLIO
              </h2>
              <p className="font-subhead-prociono text-[22px] leading-[1.38] text-pulse-cyan">
                Let the edits speak first.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter portfolio by format"
              className="flex flex-wrap items-center gap-2"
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
                    className={`min-h-[40px] rounded-[8px] px-4 py-2 font-display-chivo font-bold text-[13px] tracking-[0.01em] cursor-pointer select-none transition-colors duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan ${
                      isSelected
                        ? 'bg-pulse-cyan text-ink-black border border-pulse-cyan'
                        : 'bg-deep-navy text-white border border-white/[0.08] hover:border-pulse-cyan/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* View 1: ALL — True-Format Asymmetric Grid (3:4:3 ratio locks portrait & stacked landscape heights cleanly) */}
        {activeFilter === 'all' && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,3fr)] gap-6 md:items-stretch">
              {/* Left 9:16 Portrait */}
              {leftPortrait && (
                <PortfolioCard
                  item={leftPortrait}
                  onSelect={onSelectWork}
                  isPortrait
                  stretchPortrait
                  delay={0}
                />
              )}

              {/* Center Stacked 16:9 Landscapes */}
              <div className="flex flex-col gap-6">
                {centerTopLandscape && (
                  <PortfolioCard
                    item={centerTopLandscape}
                    onSelect={onSelectWork}
                    isPortrait={false}
                    delay={80}
                  />
                )}
                {centerBottomLandscape && (
                  <PortfolioCard
                    item={centerBottomLandscape}
                    onSelect={onSelectWork}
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
                  isPortrait
                  stretchPortrait
                  delay={60}
                />
              )}
            </div>

            {/* Bottom Row: 2 Wide 16:9 Landscapes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {bottomLeftLandscape && (
                <PortfolioCard
                  item={bottomLeftLandscape}
                  onSelect={onSelectWork}
                  isPortrait={false}
                  delay={40}
                />
              )}
              {bottomRightLandscape && (
                <PortfolioCard
                  item={bottomRightLandscape}
                  onSelect={onSelectWork}
                  isPortrait={false}
                  delay={100}
                />
              )}
            </div>

            {/* Extra videos (7th item onward) */}
            {extraItems.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                {extraItems.map((item, index) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    onSelect={onSelectWork}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 items-start">
            {shortFormItems.map((item, index) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onSelect={onSelectWork}
                isPortrait
                delay={index * 80}
              />
            ))}
          </div>
        )}

        {/* View 3: LONG-FORM — Wide 16:9 tiles in a balanced 2-column grid */}
        {activeFilter === 'long-form' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {longFormItems.map((item, index) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onSelect={onSelectWork}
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
