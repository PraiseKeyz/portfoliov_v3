import type { CSSProperties } from 'react'

const SWEEP_SECONDS = 4

type Blip = {
  angle: number // degrees, clockwise from 12 o'clock
  radius: number // 0–1 of the radar radius
  kind: 'server' | 'threat'
  label?: string
}

const BLIPS: Blip[] = [
  { angle: 38, radius: 0.32, kind: 'server', label: 'api-01' },
  { angle: 140, radius: 0.5, kind: 'server', label: 'db-01' },
  { angle: 250, radius: 0.36, kind: 'server', label: 'edge-02' },
  { angle: 82, radius: 0.84, kind: 'threat' },
  { angle: 196, radius: 0.78, kind: 'threat' },
  { angle: 312, radius: 0.88, kind: 'threat' },
  { angle: 0, radius: 0.7, kind: 'threat' },
]

function blipStyle({ angle, radius }: Blip): CSSProperties {
  const rad = (angle * Math.PI) / 180
  return {
    left: `${50 + Math.sin(rad) * radius * 50}%`,
    top: `${50 - Math.cos(rad) * radius * 50}%`,
    // Negative delay so each blip flashes exactly when the beam reaches its angle, from the first sweep.
    animationDelay: `${(angle / 360) * SWEEP_SECONDS - SWEEP_SECONDS}s`,
  }
}

/** A radar sweeping a small fleet: servers glow amber, attackers flash red as the beam passes. */
export function SentinelRadar() {
  return (
    <div className="sn-stage relative flex h-full min-h-[380px] w-full items-center justify-center overflow-hidden p-8">
      <div className="sn-radar relative aspect-square w-full max-w-[300px] rounded-full" aria-hidden>
        <div className="sn-rings absolute inset-0 rounded-full" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-border" />
        <div className="sn-sweep absolute inset-0 rounded-full" />

        {BLIPS.map((blip) => (
          <span
            key={`${blip.angle}-${blip.radius}`}
            className={`sn-blip absolute ${blip.kind === 'threat' ? 'sn-blip-threat' : 'sn-blip-server'}`}
            style={blipStyle(blip)}
          >
            {blip.label && <span className="sn-blip-label">{blip.label}</span>}
          </span>
        ))}

        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_12px_var(--color-primary)]" />
      </div>

      <div className="absolute top-5 left-5 font-mono text-[10px] leading-relaxed text-muted-foreground">
        <p className="text-foreground/80">fleet · 3 servers</p>
        <p>
          score <span className="text-primary">92</span>/100
        </p>
      </div>
      <div className="absolute top-5 right-5 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-[#e5484d] uppercase">
        <span className="sn-alert-dot" />
        3 bans
      </div>
    </div>
  )
}
