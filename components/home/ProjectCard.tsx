import Link from '@/components/Link'
import { Chip } from '@/components/ui'
import type { Project } from '@/data/portfolio'

const domainOf = (href: string) =>
  href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')

const ProjectCard = ({ p, featured = false }: { p: Project; featured?: boolean }) => {
  const body = (
    <div
      className={`group flex h-full flex-col gap-4 rounded-xl border bg-white p-6 transition-all duration-200 dark:bg-gray-950 ${
        p.href
          ? 'border-gray-200 hover:-translate-y-0.5 hover:border-gray-900 hover:shadow-lg hover:shadow-gray-900/5 dark:border-gray-800 dark:hover:border-gray-500'
          : 'border-dashed border-gray-200 dark:border-gray-800'
      } ${featured ? 'sm:p-7' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-widest text-primary-600 dark:text-primary-400">
          {p.tag}
        </span>
        {p.href && (
          <span
            aria-hidden
            className="text-gray-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gray-900 dark:group-hover:text-gray-100"
          >
            ↗
          </span>
        )}
      </div>
      <div className="space-y-2">
        <h3
          className={`font-semibold tracking-tight text-gray-900 dark:text-gray-50 ${
            featured ? 'text-2xl' : 'text-lg'
          }`}
        >
          {p.name}
        </h3>
        <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">{p.description}</p>
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        {p.chips.map((c) => (
          <Chip key={c}>{c}</Chip>
        ))}
        {p.href && (
          <span className="ml-auto font-mono text-[11px] text-gray-400 dark:text-gray-500">
            {domainOf(p.href)}
          </span>
        )}
      </div>
    </div>
  )

  return p.href ? (
    <Link href={p.href} aria-label={`${p.name} (opens in new tab)`} className="block h-full">
      {body}
    </Link>
  ) : (
    body
  )
}

export default ProjectCard
