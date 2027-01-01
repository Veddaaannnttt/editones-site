import { buildWhatsAppUrl } from '../data/editones';
import { InteractiveHoverButton } from './magicui/interactive-hover-button';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface PricingSectionProps {
  onStartProject: () => void;
}

export function PricingSection({ onStartProject }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="bg-deep-navy text-white py-24 md:py-32 lg:py-40 border-b border-white/[0.08] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16">
        <Reveal className="max-w-3xl mx-auto">
          <div className="flex flex-col items-center gap-7 text-center">
            <SectionHeading
              title="Pricing"
              subhead="Custom quotes now. Plans coming soon."
              align="center"
            />
            <p className="font-body-headland text-[17px] md:text-[19px] leading-[1.65] text-white/[0.75] max-w-prose text-pretty">
              Every edit is scoped around your footage, cadence, and goals—adaptive per-video pricing with no rigid retainers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <a
                href={buildWhatsAppUrl("Hi Editones, I'd like a custom quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-signal px-7 py-3.5"
              >
                Get a Custom Quote on WhatsApp
              </a>
              <InteractiveHoverButton onClick={onStartProject} className="px-7 py-3.5">
                Start a Project
              </InteractiveHoverButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
