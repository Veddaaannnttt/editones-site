import { ReactNode } from 'react';
import { BlurFade } from './magicui/blur-fade';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Thin wrapper over Magic UI BlurFade (blur + rise on scroll into view).
 * `delay` stays in milliseconds to match existing call sites.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <BlurFade
      inView
      inViewMargin="-60px"
      duration={0.5}
      delay={delay / 1000}
      offset={14}
      blur="6px"
      className={className}
    >
      {children}
    </BlurFade>
  );
}
