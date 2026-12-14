import { Download, Package, Star } from 'lucide-react'

import { GithubIcon } from '@/components/icons'
import { PackformFold } from '@/components/open-source/packform-fold'
import { SentinelRadar } from '@/components/open-source/sentinel-radar'
import { Reveal } from '@/components/reveal'
import { SpotlightCard } from '@/components/spotlight-card'
import { openSource } from '@/content/site'
import { getRepoStats } from '@/lib/open-source-stats'

const visuals = {
  packform: PackformFold,
  sentinel: SentinelRadar,
}

export async function OpenSourceSection() {
  const stats = await Promise.all(openSource.map((p) => getRepoStats(p.repoSlug, p.npmPackage)))

  return (
    <section id="open-source" className="section-shell">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-end">
          <p className="font-mono text-xs tracking-[0.1em] text-primary uppercase">03 / Open source</p>
          <p className="max-w-xs font-mono text-xs leading-relaxed text-muted-foreground sm:text-right">
            Tools I build and maintain in the open.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mt-12 font-display text-4xl leading-[0.98] font-medium tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl">
          Built in public,
          <br />
          <span className="text-primary">used for real.</span>
        </h2>
      </Reveal>

      <div className="mt-14 flex flex-col gap-6">
        {openSource.map((project, index) => {
          const Visual = visuals[project.visual]
          const live = stats[index]
          const reversed = index % 2 === 1

          return (
            <Reveal key={project.name} delay={index * 80}>
              <SpotlightCard>
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
                  <div
                    className={`border-b border-border lg:border-b-0 ${reversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'}`}
                  >
                    <Visual />
                  </div>

                  <div className="flex flex-col p-6 md:p-10">
                    <p className="font-mono text-[11px] tracking-[0.12em] text-primary uppercase">
                      {project.tagline}
                    </p>

                    <div className="mt-4 flex items-start justify-between gap-4">
                      <h3 className="font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl">
                        {project.name}
                      </h3>
                      <div className="flex items-center gap-2 pt-2">
                        {project.npm && (
                          <a
                            href={project.npm}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.name} on npm`}
                            className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                          >
                            <Package className="size-4" />
                          </a>
                        )}
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} on GitHub`}
                          className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                        >
                          <GithubIcon className="size-4" />
                        </a>
                      </div>
                    </div>

                    <p className="mt-5 flex-1 font-mono text-[13px] leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      {live.stars !== null && live.stars > 0 && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary">
                          <Star className="size-3 fill-current" />
                          {live.stars} {live.stars === 1 ? 'star' : 'stars'}
                        </span>
                      )}
                      {live.monthlyDownloads !== null && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-foreground/80">
                          <Download className="size-3" />
                          {live.monthlyDownloads} downloads / month
                        </span>
                      )}
                      <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
                        {project.stats}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[4px] border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
