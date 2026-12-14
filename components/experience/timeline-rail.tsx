'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

/**
 * A vertical rail beside the jobs that fills with amber as the section scrolls past,
 * with a glowing head marking the reader's position.
 */
export function TimelineRail({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = wrapRef.current
    if (!node) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const anchor = window.innerHeight * 0.55
      const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height))
      node.style.setProperty('--rail', progress.toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={wrapRef} className="timeline-rail relative md:pl-14">
      <div aria-hidden className="absolute top-2 bottom-2 left-[11px] hidden w-px bg-border md:block">
        <div className="timeline-rail-fill absolute inset-x-0 top-0 bg-primary" />
        <div className="timeline-rail-head absolute left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
      </div>
      {children}
    </div>
  )
}
