import { STRENGTHS } from '../data/editones';
import { Reveal } from './Reveal';

// Slow scrolling band. Edit these service keywords to change the ticker.
const TICKER_ITEMS = [
  'Retention-first editing',
  'Color grading',
  'Sound design',
  'Motion graphics',
  'Captions',
  'Short-form',
  'Long-form',
];

/**
 * Open editorial strengths band directly on Midnight Ink (#00171F):
 * a slow keyword marquee on top, then crisp 1px hairline dividers across
 * mobile, 2x2 tablet, and 4x1 desktop.
 */
export function StrengthsStrip() {
  return (
    <section aria-label="Core studio strengths" className="bg-ink-black text-white border-b border-white/[0.08]">
      {/* Slow keyword marquee (decorative, paused on hover, stops for reduced motion) */}
      <div className="marquee overflow-hidden border-b border-white/[0.08] py-5 md:py-6" aria-hidden="true">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center shrink-0">
              {TICKER_ITEMS.map((item) => (
                <span key={item} className="flex items-center gap-7 pr-7 md:gap-10 md:pr-10">
                  <span className="font-display-chivo font-black text-[26px] md:text-[40px] uppercase leading-none tracking-[-0.025em] text-white/85 whitespace-nowrap">
                    {item}
                  </span>
                  <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-pulse-cyan shrink-0" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STRENGTHS.map((item, idx) => {
            const borderClasses = [
              // Mobile stacked bottom hairlines
              idx < STRENGTHS.length - 1 ? 'border-b border-white/[0.08]' : '',
              // Tablet 2x2 grid hairlines
              idx < 2 ? 'sm:border-b sm:border-white/[0.08]' : 'sm:border-b-0',
              idx % 2 === 1 ? 'sm:border-l sm:border-white/[0.08] sm:pl-6' : 'sm:pr-6',
              // Desktop 4x1 single-row hairlines
              'lg:border-b-0',
              idx > 0 ? 'lg:border-l lg:border-white/[0.08] lg:pl-7' : 'lg:pl-0',
              idx < STRENGTHS.length - 1 ? 'lg:pr-7' : 'lg:pr-0',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <Reveal
                key={item.title}
                delay={idx * 70}
                className={`py-6 lg:py-2 flex flex-col gap-3 ${borderClasses}`}
              >
                <span className="font-display-chivo font-bold text-[11px] tracking-[0.2em] text-pulse-cyan tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display-chivo font-extrabold text-[22px] md:text-[26px] leading-[1.15] tracking-[-0.02em] text-white">
                  {item.title}
                </h3>
                <p className="font-body-headland text-[17px] leading-[1.6] text-white/[0.72] max-w-[28ch]">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
