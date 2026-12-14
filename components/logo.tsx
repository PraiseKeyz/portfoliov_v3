type LogoProps = {
  className?: string
}

/** The `> praise▌` wordmark: a terminal prompt with the site's amber block cursor. */
export function Logo({ className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center font-mono font-medium tracking-tight ${className}`}>
      <span aria-hidden className="mr-2 text-primary">
        &gt;
      </span>
      <span className="text-foreground">praise</span>
      <span aria-hidden className="logo-cursor ml-[2px] inline-block h-[1.1em] w-[0.55em] bg-primary" />
    </span>
  )
}
