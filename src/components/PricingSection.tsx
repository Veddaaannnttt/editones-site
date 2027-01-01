import { buildWhatsAppUrl } from '../data/editones';
import { InteractiveHoverButton } from './magicui/interactive-hover-button';
import { Reveal } from './Reveal';

interface PricingSectionProps {
  onStartProject: () => void;
}

export function PricingSection({ onStartProject }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="bg-deep-navy text-white py-20 lg:py-28 border-b border-white/[0.08] scroll-mt-20"
    >
      <Reveal className="max-w-[720px] mx-auto px-6">
        <div className="text-center flex flex-col items-center gap-6">
          <h2 className="font-display-chivo font-black text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.025em] text-white uppercase">
            PRICING
          </h2>
          <p className="font-subhead-prociono text-[22px] md:text-[24px] leading-[1.38] text-pulse-cyan">
            Custom quotes now. Plans coming soon.
          </p>
          <p className="font-body-headland text-[17px] md:text-[18px] leading-[1.65] text-white/[0.78] max-w-prose text-pretty">
            Every edit is scoped around your footage, cadence, and goals—adaptive per-video pricing with no rigid retainers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <a
              href={buildWhatsAppUrl("Hi Editones, I'd like a custom quote.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-signal px-7 py-3"
            >
              Get a Custom Quote on WhatsApp
            </a>
            <InteractiveHoverButton onClick={onStartProject} className="px-7 py-3">
              Start a Project
            </InteractiveHoverButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
