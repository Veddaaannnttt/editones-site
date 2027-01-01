import type { ButtonHTMLAttributes, ReactNode } from "react"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

interface InteractiveHoverButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Optional link target: renders an anchor with the same kinetic fill. */
  href?: string
  target?: string
  rel?: string
  children: ReactNode
}

/**
 * Magic UI Interactive Hover Button, themed to Editones:
 * flat hairline rest state, then a flat Pulse Cyan fill expands from the dot
 * with Midnight Ink label text in 150ms. No gradient, no glow.
 */
export function InteractiveHoverButton({
  children,
  className,
  href,
  target,
  rel,
  ...props
}: InteractiveHoverButtonProps) {
  const classes = cn(
    "group relative inline-flex min-h-[44px] w-auto cursor-pointer items-center justify-center overflow-hidden rounded-[8px] border border-white/[0.28] bg-transparent p-0 px-6 py-3 text-center font-display-chivo text-[14px] font-bold tracking-[-0.005em] text-white transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-pulse-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan active:scale-[0.97]",
    className
  )

  const content = (
    <>
      <span className="flex items-center justify-center gap-2">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-pulse-cyan transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[120]"
        />
        <span className="inline-block transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-ink-black opacity-0 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-x-1 group-hover:opacity-100"
      >
        <span>{children}</span>
        <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
