import { EditonesMark } from './EditonesMark';
import { buildWhatsAppUrl } from '../data/editones';
import { InteractiveHoverButton } from './magicui/interactive-hover-button';
import { Reveal } from './Reveal';

interface FooterProps {
  onStartProject: () => void;
}

const NAV_ITEMS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: "Who It's For" },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
] as const;

const SOCIAL_ITEMS = [
  { href: 'https://youtube.com', label: 'YouTube' },
  { href: 'https://instagram.com', label: 'Instagram' },
  { href: 'https://linkedin.com', label: 'LinkedIn' },
  { href: 'https://x.com', label: 'X' },
] as const;

export function Footer({ onStartProject }: FooterProps) {
  return (
    <footer className="bg-ink-black text-white pt-24 lg:pt-32 pb-10 overflow-hidden">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-16 lg:gap-20">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            {/* Left: Oversized CTA + Paired Buttons */}
            <div className="flex flex-col items-start gap-7 max-w-4xl">
              <span className="flex items-center gap-3 font-display-chivo font-bold text-[12px] tracking-[0.2em] text-pulse-cyan uppercase">
                <span className="h-px w-8 bg-pulse-cyan" aria-hidden="true" />
                Next Step
              </span>
              <h2 className="font-display-chivo font-black uppercase text-[clamp(2.5rem,6.6vw,6.25rem)] leading-[0.9] tracking-[-0.035em] text-white text-balance">
                Ready to make the next cut?
              </h2>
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

            {/* Right Columns: Quick Links + Socials */}
            <div className="grid grid-cols-2 gap-12 shrink-0">
              <div className="flex flex-col gap-3">
                <span className="font-display-chivo font-bold text-[11px] tracking-[0.2em] text-pulse-cyan uppercase">
                  Navigate
                </span>
                <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="font-display-chivo font-bold text-[14px] text-white/85 hover:text-pulse-cyan transition-colors duration-[140ms] rounded-[4px] py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pulse-cyan"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-display-chivo font-bold text-[11px] tracking-[0.2em] text-pulse-cyan uppercase">
                  Social
                </span>
                <nav aria-label="Social links" className="flex flex-col gap-2.5">
                  {SOCIAL_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display-chivo font-bold text-[14px] text-white/85 hover:text-pulse-cyan transition-colors duration-[140ms] rounded-[4px] py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pulse-cyan"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Oversized faint wordmark */}
        <div aria-hidden="true" className="select-none pointer-events-none -mb-4 md:-mb-8">
          <span className="block font-display-chivo font-black lowercase text-white/[0.06] leading-none tracking-[-0.055em] text-[clamp(4.25rem,19vw,22rem)] whitespace-nowrap text-center">
            editones
          </span>
        </div>

        {/* Bottom Bar: Editones Dark Duo Lockup + Prociono Tagline */}
        <Reveal delay={80}>
          <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="inline-flex items-center gap-4">
              <EditonesMark width={52} height={49} />
              <div className="flex flex-col">
                <span className="font-display-chivo font-black text-[28px] md:text-[36px] leading-none tracking-[-0.025em] text-white">
                  editones
                </span>
                <span className="font-subhead-prociono text-[22px] leading-[1.3] text-pulse-cyan mt-1">
                  Every cut sets the tone.
                </span>
              </div>
            </div>

            <span className="font-display-chivo font-bold text-[12px] tracking-[0.04em] text-white/65">
              © 2027 Editones · Video Editing Agency
            </span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
