import { PROCESS_STEPS } from '../data/editones';
import { Reveal } from './Reveal';

/**
 * Open 3-column horizontal timeline directly on Midnight Ink (#00171F).
 * Zero bordered card boxes — a single continuous thin Pulse Cyan connector line
 * links step dots 01 -> 02 -> 03 on its own dedicated row above all copy.
 */
export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-ink-black text-white py-20 lg:py-28 border-b border-white/[0.08] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-16 flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-display-chivo font-black text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.025em] text-white uppercase">
              HOW IT WORKS
            </h2>
            <p className="font-subhead-prociono text-[22px] leading-[1.38] text-pulse-cyan">
              From raw footage to final cut, without friction.
            </p>
          </div>
        </Reveal>

        {/* Sleek open horizontal timeline: continuous thin line connecting dots 01 -> 02 -> 03 */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
          {PROCESS_STEPS.map((step, index) => {
            const isLast = index === PROCESS_STEPS.length - 1;

            return (
              <li key={step.number} className="flex flex-col md:pr-8">
                <Reveal className="flex flex-col gap-5" delay={index * 90}>
                  {/* Dedicated track row: crisp Pulse Cyan dot + unbroken horizontal rule */}
                  <div className="flex items-center h-3" aria-hidden="true">
                    <span className="w-3 h-3 rounded-full bg-pulse-cyan shrink-0" />
                    <span
                      className={`hidden md:block h-[1px] bg-pulse-cyan/55 flex-1 ${
                        isLast ? '' : '-mr-8'
                      }`}
                    />
                    <span className="md:hidden h-[1px] bg-pulse-cyan/40 flex-1 ml-3" />
                  </div>

                  {/* Open editorial step copy — completely unobstructed */}
                  <div className="flex flex-col gap-2.5">
                    <h3 className="font-display-chivo font-extrabold text-[22px] leading-[1.25] tracking-[-0.015em] text-white tabular-nums">
                      <span className="text-pulse-cyan">{step.number} · </span>
                      {step.title}
                    </h3>
                    <p className="font-body-headland text-[17px] leading-[1.65] text-white/[0.78] max-w-[34ch] text-pretty">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
