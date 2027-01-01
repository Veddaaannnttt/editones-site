import { Clapperboard, Laptop, Megaphone } from 'lucide-react';
import { AUDIENCE_SEGMENTS, AudienceItem } from '../data/editones';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function renderIcon(icon: AudienceItem['icon']) {
  const props = {
    size: 32,
    strokeWidth: 1.5,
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
      className="bg-deep-navy text-white py-24 md:py-32 lg:py-36 border-b border-white/[0.08] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-12 lg:gap-16">
        <Reveal>
          <SectionHeading
            title="Built For"
            subhead="Creators, founders, and brands who refuse boring edits."
          />
        </Reveal>

        {/* Open editorial list: big index + icon, title, description */}
        <ol className="flex flex-col">
          {AUDIENCE_SEGMENTS.map((segment, index) => (
            <Reveal key={segment.id} delay={index * 90}>
              <li className="group grid grid-cols-1 md:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.05fr)] gap-4 md:gap-10 items-start py-8 md:py-10 border-t border-white/[0.14] last:border-b">
                <div className="flex items-center gap-5 md:flex-col md:items-start md:gap-6">
                  <span className="font-display-chivo font-black text-[48px] md:text-[68px] leading-none tracking-[-0.04em] text-pulse-cyan tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {renderIcon(segment.icon)}
                </div>
                <h3 className="font-display-chivo font-extrabold text-[26px] md:text-[36px] leading-[1.1] tracking-[-0.025em] text-white uppercase transition-colors duration-200 group-hover:text-pulse-cyan">
                  {segment.title}
                </h3>
                <p className="font-body-headland text-[17px] md:text-[18px] leading-[1.65] text-white/[0.75] max-w-[46ch] text-pretty">
                  {segment.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
