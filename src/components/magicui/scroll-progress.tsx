import type { HTMLAttributes, Ref } from "react"
import { motion, useScroll, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

interface ScrollProgressProps extends Omit<
  HTMLAttributes<HTMLElement>,
  keyof MotionProps
> {
  /** Ref to the root element. */
  ref?: Ref<HTMLDivElement>
}

export function ScrollProgress({
  className,
  ref,
  ...props
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      ref={ref}
      className={cn(
        // Editones: flat Pulse Cyan hairline (no gradient, no glow)
        "fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-pulse-cyan",
        className
      )}
      style={{
        scaleX: scrollYProgress,
      }}
      {...props}
    />
  )
}
