import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EditonesMark } from './EditonesMark';
import { BlurFade } from './magicui/blur-fade';
import { ScrollProgress } from './magicui/scroll-progress';
import { buildWhatsAppUrl } from '../data/editones';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: "Who It's For" },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);

  // Mark the nav link for the section under the header as you scroll.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const probe = 140; // just below the 80px header
      let current: string | null = null;

      for (const link of NAV_LINKS) {
        const section = document.querySelector(link.href);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          current = link.href;
          break;
        }
      }
      setActiveHref(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-ink-black border-b border-white/[0.08]">
      {/* Magic UI Scroll Progress: flat Pulse Cyan hairline, no gradient */}
      <ScrollProgress className="h-[2px] bg-pulse-cyan" />

      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 h-20 flex items-center justify-between gap-4">
        {/* Left: Primary Horizontal Editones Logo Lockup (Dark Duo) */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 rounded-[8px] py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pulse-cyan"
          aria-label="Editones Home"
        >
          <EditonesMark width={38} height={36} />
          <span className="font-display-chivo font-extrabold text-[24px] leading-none tracking-[-0.025em] text-white">
            editones
          </span>
        </a>

        {/* Center: Clean single-line Chivo links with flat Pulse Cyan underline sweep */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`nav-link whitespace-nowrap font-display-chivo font-bold text-[14px] tracking-[0.02em] transition-colors duration-[140ms] ease-[cubic-bezier(0.23,1,0.32,1)] rounded-[4px] px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pulse-cyan ${
                  isActive ? 'text-pulse-cyan' : 'text-white/90 hover:text-pulse-cyan'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Solid Signal Blue (#007EA7) CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl("Hi Editones, I'm ready to start a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex btn-primary-signal min-h-[40px] px-4 md:px-5 py-2 text-[13px] md:text-[14px]"
          >
            Chat on WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-[8px] border border-white/15 bg-deep-navy text-white hover:border-pulse-cyan hover:text-pulse-cyan transition-colors duration-[140ms] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan"
          >
            {mobileOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with Magic UI BlurFade */}
      {mobileOpen && (
        <BlurFade inView inViewMargin="0px" duration={0.22} offset={8} blur="4px" className="lg:hidden">
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="bg-ink-black border-t border-white/[0.08] px-6 py-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-display-chivo font-bold text-[15px] py-3 border-b border-white/[0.08] last:border-b-0 transition-colors duration-[140ms] ${
                    isActive ? 'text-pulse-cyan' : 'text-white hover:text-pulse-cyan'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={buildWhatsAppUrl("Hi Editones, I'm ready to start a project.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="btn-primary-signal mt-2 w-full justify-center"
            >
              Chat on WhatsApp
            </a>
          </nav>
        </BlurFade>
      )}
    </header>
  );
}
