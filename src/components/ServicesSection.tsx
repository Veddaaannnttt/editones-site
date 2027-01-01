import { Clapperboard, Laptop, Megaphone } from 'lucide-react';
import { AUDIENCE_SEGMENTS, AudienceItem } from '../data/editones';
import { Reveal } from './Reveal';

function renderIcon(icon: AudienceItem['icon']) {
  const props = {
    size: 24,
    strokeWidth: 1.75,
    className: 'text-pulse-cyan shrink-0',
    'aria-hidden': true as const,
  };
  switch (icon) {
    case 'clapperboard':
      return <Clapperboard {...props} />;
    case 'laptop':
      return <Laptop {...props} />;
    case 'megaphone':
      return <Megaphone {...props} />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-deep-navy text-white py-20 lg:py-28 border-b border-white/[0.08] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-10">
        <Reveal>
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-display-chivo font-black text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.025em] text-white uppercase">
              BUILT FOR
            </h2>
            <p className="font-subhead-prociono text-[22px] leading-[1.38] text-pulse-cyan">
              Creators, founders, and brands who refuse boring edits.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {AUDIENCE_SEGMENTS.map((segment, index) => (
            <Reveal key={segment.id} className="h-full" delay={index * 90}>
              <article className="rounded-[8px] bg-ink-black border border-white/[0.08] overflow-hidden flex flex-col h-full transition-colors duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-pulse-cyan/50">
                {/* Thin top Pulse Cyan hairline bar */}
                <div className="h-[2px] w-full bg-pulse-cyan shrink-0" />
                <div className="p-8 flex flex-col gap-6 flex-1">
                  <div className="flex items-center justify-between gap-4">
                    {renderIcon(segment.icon)}
                    <span className="font-display-chivo font-bold text-[12px] tracking-[0.06em] text-white/45 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <h3 className="font-display-chivo font-extrabold text-[22px] leading-[1.25] tracking-[-0.015em] text-white">
                      {segment.title}
                    </h3>
                    <p className="font-body-headland text-[17px] leading-[1.65] text-white/[0.78] max-w-[34ch] text-pretty">
                      {segment.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
