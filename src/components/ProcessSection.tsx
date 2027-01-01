import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PROCESS_STEPS } from '../data/editones';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

/**
 * Open 3-column editorial timeline directly on Midnight Ink (#00171F).
 * A Pulse Cyan line draws across the top as you scroll through the step
 * (desktop). Each step sits under a hairline rule with a cyan dot and a
 * large numeral.
 */
export function ProcessSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="bg-ink-black text-white py-24 md:py-32 lg:py-36 border-b border-white/[0.08] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-12 lg:gap-16">
        <Reveal>
          <SectionHeading
            title="How It Works"
            subhead="From raw footage to final cut, without friction."
          />
        </Reveal>

        <div ref={timelineRef} className="relative">
          {/* Desktop timeline track + scroll-drawn Pulse Cyan line */}
          <span
            className="hidden md:block absolute top-0 left-0 right-0 h-px bg-white/[0.14]"
            aria-hidden="true"
          />
          <motion.span
            className="process-line hidden md:block absolute top-0 left-0 right-0 h-[2px] bg-pulse-cyan origin-left"
            style={{ scaleX: lineScale }}
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <li
                key={step.number}
                className="relative border-t border-white/[0.14] md:border-t-0 pt-8 md:pr-6"
              >
                <span
                  className="absolute -top-[3px] left-0 w-[7px] h-[7px] rounded-full bg-pulse-cyan"
                  aria-hidden="true"
                />
                <Reveal className="flex flex-col gap-4" delay={index * 90}>
                  <span className="font-display-chivo font-black text-[48px] md:text-[64px] leading-none tracking-[-0.04em] text-pulse-cyan tabular-nums">
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display-chivo font-extrabold text-[24px] md:text-[30px] leading-[1.15] tracking-[-0.02em] text-white">
                      {step.title}
                    </h3>
                    <p className="font-body-headland text-[17px] md:text-[18px] leading-[1.65] text-white/[0.72] max-w-[36ch] text-pretty">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
