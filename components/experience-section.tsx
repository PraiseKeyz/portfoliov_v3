import { ArrowUpRight } from 'lucide-react'

import { CountUp } from '@/components/count-up'
import { LiveLog } from '@/components/experience/live-log'
import { TimelineRail } from '@/components/experience/timeline-rail'
import { Reveal } from '@/components/reveal'
import { SpotlightCard } from '@/components/spotlight-card'
import { experience } from '@/content/site'

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-end">
          <p className="font-mono text-xs tracking-[0.1em] text-primary uppercase">02 / Experience</p>
          <p className="max-w-xs font-mono text-xs leading-relaxed text-muted-foreground sm:text-right">
            Systems running in production right now.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mt-12 font-display text-4xl leading-[0.98] font-medium tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl">
          Where I ship
          <br />
          <span className="text-primary">to production.</span>
        </h2>
      </Reveal>

      <TimelineRail>
        <ol className="mt-14 flex flex-col gap-10">
          {experience.map((job, index) => (
            <li key={job.company} className="relative">
              <span
                aria-hidden
                className="absolute top-9 -left-14 hidden size-[23px] items-center justify-center rounded-full border border-primary/50 bg-background md:flex"
              >
                <span className="status-dot" />
              </span>

              <Reveal delay={index * 90}>
                <SpotlightCard>
                  <span
                    aria-hidden
                    className="experience-index pointer-events-none absolute -top-6 right-4 font-display text-[9rem] leading-none font-semibold tracking-[-0.06em] select-none md:text-[12rem]"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="relative grid grid-cols-1 gap-10 p-6 md:p-10 lg:grid-cols-[1.05fr_1fr]">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="font-mono text-xs text-primary">{job.period}</p>
                        <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {job.type}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-3xl leading-[1.05] font-medium tracking-tight text-foreground md:text-4xl">
                        {job.role}
                      </h3>
                      <p className="mt-2 flex items-center gap-2 font-display text-xl text-muted-foreground">
                        {job.href ? (
                          <a
                            href={job.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                          >
                            {job.company}
                            <ArrowUpRight className="size-4" />
                          </a>
                        ) : (
                          job.company
                        )}
                      </p>

                      <p className="mt-5 font-mono text-[13px] leading-relaxed text-muted-foreground">{job.summary}</p>

                      <ul className="mt-6 space-y-3">
                        {job.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 font-mono text-[13px] leading-relaxed text-foreground/85"
                          >
                            <span aria-hidden className="shrink-0 text-primary">
                              ▸
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {job.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-[4px] border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground transition-colors group-hover:border-primary/25"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-5">
                      <LiveLog product={job.product} lines={job.logs} />

                      <dl className="grid grid-cols-3 overflow-hidden rounded-[10px] border border-border">
                        {job.stats.map((stat) => (
                          <div
                            key={stat.label}
                            className="flex flex-col-reverse justify-end border-r border-border p-4 last:border-r-0"
                          >
                            <dt className="mt-1 font-mono text-[10px] leading-snug text-muted-foreground">
                              {stat.label}
                            </dt>
                            <dd className="font-display text-3xl font-medium tracking-tight text-foreground md:text-4xl">
                              <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </TimelineRail>
    </section>
  )
}
