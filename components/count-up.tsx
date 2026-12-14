'use client'

import { useEffect, useState } from 'react'

import { useInView, usePrefersReducedMotion } from '@/lib/use-in-view'

type CountUpProps = {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

export function CountUp({ value, prefix = '', suffix = '', duration = 1400, className = '' }: CountUpProps) {
  const [ref, inView] = useInView<HTMLSpanElement>({ once: true, threshold: 0.6 })
  const reduced = usePrefersReducedMotion()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setCurrent(value)
      return
    }

    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setCurrent(Math.round(eased * value))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduced, value, duration])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {current}
      {suffix}
    </span>
  )
}
