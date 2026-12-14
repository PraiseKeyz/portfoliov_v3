/**
 * A carton that folds itself up from a flat dieline, spins, then unfolds again:
 * what Packform does to a real .pdf dieline, done in CSS 3D.
 */
export function PackformFold() {
  return (
    <div className="pf-stage relative flex h-full min-h-[380px] w-full flex-col items-center justify-center overflow-hidden">
      <div className="pf-scene" aria-hidden>
        <div className="pf-world">
          <div className="pf-base pf-face">
            <div className="pf-panel pf-front pf-face">
              <span className="pf-art">
                <span className="pf-art-stripe" />
                <span className="pf-art-word">packform</span>
                <span className="pf-art-meta">50 × 120 × 50 mm</span>
              </span>
            </div>
            <div className="pf-panel pf-back pf-face">
              <div className="pf-panel pf-lid pf-face" />
            </div>
            <div className="pf-panel pf-left pf-face" />
            <div className="pf-panel pf-right pf-face" />
          </div>
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-4 rounded-[8px] border border-border bg-background/85 px-4 py-3 font-mono text-[11px] leading-relaxed backdrop-blur-sm sm:inset-x-6">
        <p className="text-muted-foreground">
          <span className="text-primary">$</span> npx packform build carton.pdf
        </p>
        <p className="pf-output text-foreground/80">
          <span className="text-primary">✓</span> carton · folded 5 panels → carton.glb
        </p>
      </div>
    </div>
  )
}
