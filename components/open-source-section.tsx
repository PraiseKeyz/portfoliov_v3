import { Package } from 'lucide-react'

import { GithubIcon } from '@/components/icons'
import { Reveal } from '@/components/reveal'
import { openSource } from '@/content/site'

export function OpenSourceSection() {
  return (
    <section id="open-source" className="section-shell">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-end">
          <p className="font-mono text-xs tracking-[0.1em] text-primary uppercase">02 / Open source</p>
          <p className="max-w-xs font-mono text-xs leading-relaxed text-muted-foreground sm:text-right">
            Tools I build and maintain in the open.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {openSource.map((project, index) => (
          <Reveal key={project.name} delay={index * 90}>
            <article className="flex h-full flex-col rounded-[12px] border border-border bg-surface p-6 transition-colors hover:border-primary/40 md:p-8">
              <p className="font-mono text-[11px] tracking-[0.1em] text-primary uppercase">{project.tagline}</p>

              <div className="mt-3 flex items-start justify-between gap-3">
                <h3 className="font-display text-3xl font-medium tracking-tight text-foreground">{project.name}</h3>
                <div className="flex items-center gap-3 pt-2">
                  {project.npm && (
                    <a
                      href={project.npm}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} on npm`}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      <Package className="size-[18px]" />
                    </a>
                  )}
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    <GithubIcon className="size-[18px]" />
                  </a>
                </div>
              </div>

              <p className="mt-3 flex-1 font-mono text-[13px] leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <p className="mt-5 font-mono text-[11px] text-foreground/70">{project.stats}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
