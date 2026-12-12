import { ExternalLink } from 'lucide-react'

import { Reveal } from '@/components/reveal'
import { experience } from '@/content/site'

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-end">
          <p className="font-mono text-xs tracking-[0.1em] text-primary uppercase">01 / Experience</p>
          <p className="max-w-xs font-mono text-xs leading-relaxed text-muted-foreground sm:text-right">
            Where I’m building right now.
          </p>
        </div>
      </Reveal>

      <ol className="mt-14 flex flex-col gap-6">
        {experience.map((job, index) => (
          <Reveal key={job.company} delay={index * 90}>
            <li className="grid grid-cols-1 gap-6 rounded-[12px] border border-border bg-surface p-6 transition-colors hover:border-primary/40 md:grid-cols-[220px_1fr] md:p-8">
              <div>
                <p className="font-mono text-xs text-primary">{job.period}</p>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">{job.type}</p>
              </div>

              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-foreground">
                    {job.role}
                    <span className="text-muted-foreground"> · {job.company}</span>
                  </h3>
                  {job.href && (
                    <a
                      href={job.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${job.company} website`}
                      className="pt-1.5 text-muted-foreground transition-colors hover:text-primary"
                    >
                      <ExternalLink className="size-[18px]" />
                    </a>
                  )}
                </div>

                <p className="mt-3 font-mono text-[13px] leading-relaxed text-muted-foreground">{job.summary}</p>

                <ul className="mt-4 space-y-2">
                  {job.highlights.map((item) => (
                    <li key={item} className="flex gap-3 font-mono text-[13px] leading-relaxed text-foreground/85">
                      <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
