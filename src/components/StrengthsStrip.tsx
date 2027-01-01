import { STRENGTHS } from '../data/editones';
import { Reveal } from './Reveal';

/**
 * Open editorial strengths band directly on Midnight Ink (#00171F)
 * with crisp 1px hairline dividers across mobile, 2x2 tablet, and 4x1 desktop.
 */
export function StrengthsStrip() {
  return (
    <section aria-label="Core studio strengths" className="bg-ink-black text-white border-b border-white/[0.08]">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 py-12 md:py-14">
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
                className={`py-6 sm:py-6 lg:py-2 flex flex-col gap-2 ${borderClasses}`}
              >
                <h3 className="font-display-chivo font-extrabold text-[19px] md:text-[20px] leading-[1.25] tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="font-body-headland text-[17px] leading-[1.6] text-white/[0.78] max-w-[30ch]">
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
