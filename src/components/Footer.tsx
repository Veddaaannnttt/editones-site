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
    <footer className="bg-ink-black text-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
            {/* Left: Bold Chivo Headline + Paired CTAs */}
            <div className="flex flex-col items-start gap-6 max-w-xl">
              <h2 className="font-display-chivo font-black text-[34px] leading-[1.08] tracking-[-0.025em] md:text-[56px] md:leading-[1.06] md:tracking-[-0.03em] text-white uppercase text-balance">
                READY TO MAKE THE NEXT CUT?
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
                <span className="font-display-chivo font-bold text-[12px] tracking-[0.06em] text-white/65 uppercase">
                  Navigate
                </span>
                <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="font-display-chivo font-bold text-[14px] text-white hover:text-pulse-cyan transition-colors duration-[140ms] rounded-[4px] py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pulse-cyan"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-display-chivo font-bold text-[12px] tracking-[0.06em] text-white/65 uppercase">
                  Social
                </span>
                <nav aria-label="Social links" className="flex flex-col gap-2.5">
                  {SOCIAL_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display-chivo font-bold text-[14px] text-white hover:text-pulse-cyan transition-colors duration-[140ms] rounded-[4px] py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pulse-cyan"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Bar: Editones Dark Duo Lockup + Prociono Tagline */}
        <Reveal delay={100}>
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
