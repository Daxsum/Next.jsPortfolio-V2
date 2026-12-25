import { useState } from 'react'
import Link from '@/components/Link'
import Reveal from '@/components/Reveal'
import { Chip, Section, SectionHeading } from '@/components/ui'
import { experience } from '@/data/portfolio'

interface Props {
  index?: string
  /** Expand every entry (used on the resume page). */
  expandAll?: boolean
}

const ExperienceSection = ({ index = '01', expandAll = false }: Props) => {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section id="experience">
      <Reveal>
        <SectionHeading
          index={index}
          eyebrow="Experience"
          title={"Where I've\nshipped."}
          description={expandAll ? undefined : 'Most recent first. Tap to expand each.'}
        />
      </Reveal>
      <ul className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
        {experience.map((e, i) => {
          const isOpen = expandAll || open === i
          return (
            <Reveal as="li" key={`${e.company}-${e.role}`} delay={Math.min(i, 5) * 50}>
              <button
                type="button"
                disabled={expandAll}
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group grid w-full grid-cols-1 gap-1 py-6 text-left sm:grid-cols-[1fr_auto] sm:gap-6"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 dark:text-gray-50 dark:group-hover:text-primary-400">
                      {e.company}
                    </h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{e.role}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{e.summary}</p>
                </div>
                <div className="flex items-center gap-4 sm:justify-end">
                  <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                    {e.period}
                  </span>
                  {!expandAll && (
                    <span
                      aria-hidden
                      className={`font-mono text-lg text-gray-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  )}
                </div>
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="space-y-4 overflow-hidden">
                  <ul className="space-y-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 font-mono text-[11px] text-gray-400">{e.location}</span>
                    {e.stack?.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                    {e.href && (
                      <Link
                        href={e.href}
                        className="ml-auto font-mono text-xs text-primary-600 hover:underline dark:text-primary-400"
                      >
                        {e.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} ↗
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}

export default ExperienceSection
