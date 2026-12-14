'use client'

import { useEffect, useState } from 'react'

import type { LogLine } from '@/content/site'
import { useInView, usePrefersReducedMotion } from '@/lib/use-in-view'

const VISIBLE = 6
const INTERVAL_MS = 1600
const BASE_SECONDS = 9 * 3600 + 14 * 60 + 2

function timestamp(tick: number) {
  const total = BASE_SECONDS + tick * 7
  const h = Math.floor(total / 3600) % 24
  const m = Math.floor(total / 60) % 60
  const s = total % 60
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':')
}

const levelColor: Record<NonNullable<LogLine['level']>, string> = {
  ok: 'text-primary',
  info: 'text-foreground/50',
  warn: 'text-[#e5774d]',
}

type LiveLogProps = {
  product: string
  lines: LogLine[]
}

/** A `tail -f` style terminal that streams the job's log lines while on screen. */
export function LiveLog({ product, lines }: LiveLogProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25 })
  const reduced = usePrefersReducedMotion()
  const [tick, setTick] = useState(VISIBLE - 2)

  useEffect(() => {
    if (!inView || reduced) return
    const id = window.setInterval(() => setTick((t) => t + 1), INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [inView, reduced])

  const start = Math.max(0, tick - VISIBLE + 1)
  const rows = Array.from({ length: tick - start + 1 }, (_, i) => start + i)

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[10px] border border-border bg-background/80 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </div>
        <span className="truncate font-mono text-[10px] text-muted-foreground">
          tail -f logs/{product}.log
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-primary uppercase">
          <span className="status-dot" />
          live
        </span>
      </div>

      <div
        className="log-viewport relative h-[188px] overflow-hidden px-4 py-3 font-mono text-[11.5px] leading-[1.95]"
        aria-label={`Sample activity from ${product}`}
        role="log"
      >
        <div className="flex h-full flex-col justify-end">
          {rows.map((n) => {
            const line = lines[n % lines.length]
            return (
              <div key={n} className="log-line-in flex gap-3 whitespace-nowrap">
                <span className="text-muted-foreground/50">{timestamp(n)}</span>
                <span className={`w-[64px] shrink-0 ${levelColor[line.level ?? 'info']}`}>[{line.scope}]</span>
                <span className="truncate text-foreground/80">{line.message}</span>
              </div>
            )
          })}
          <span className="skill-cursor-blink mt-0.5 inline-block h-[0.95em] w-[6px] bg-primary" />
        </div>
      </div>
    </div>
  )
}
