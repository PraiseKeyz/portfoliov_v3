'use client'

import { useRef } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
}

/** A surface card with an amber glow and border light that follow the pointer. */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    node.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={`spotlight-card group relative overflow-hidden rounded-[14px] border border-border bg-surface ${className}`}
    >
      <span aria-hidden className="spotlight-card-glow pointer-events-none absolute inset-0" />
      <span aria-hidden className="spotlight-card-border pointer-events-none absolute inset-0 rounded-[14px]" />
      <div className="relative h-full">{children}</div>
    </div>
  )
}
