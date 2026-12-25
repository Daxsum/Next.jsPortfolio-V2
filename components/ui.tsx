import { ReactNode } from 'react'
import Link from './Link'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline'
  className?: string
}

export const Button = ({ href, children, variant = 'solid', className = '' }: ButtonProps) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5'
  const styles =
    variant === 'solid'
      ? 'bg-gray-900 text-white shadow-sm hover:bg-gray-800 dark:bg-gray-50 dark:text-gray-900 dark:hover:bg-white'
      : 'border border-gray-300 text-gray-900 hover:border-gray-900 dark:border-gray-700 dark:text-gray-100 dark:hover:border-gray-300'

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  )
}

interface BadgeProps {
  children: ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
}

export const Badge = ({ children, active = false, onClick, className = '' }: BadgeProps) => {
  const base =
    'inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150'
  const styles = active
    ? 'bg-gray-900 text-white dark:bg-primary-500 dark:text-gray-900'
    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} ${styles} ${className}`}>
        {children}
      </button>
    )
  }

  return <span className={`${base} ${styles} ${className}`}>{children}</span>
}

interface SectionHeadingProps {
  eyebrow?: string
  index?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

/**
 * Numbered section heading: "// 03 · EXPERIENCE", a short display headline, one-line subtitle.
 * Use "\n" in `title` to force the two-line break.
 */
export const SectionHeading = ({
  eyebrow,
  index,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) => (
  <div className={`max-w-2xl space-y-4 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    {eyebrow && (
      <div className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
        {'// '}
        {index && <span className="text-gray-400 dark:text-gray-500">{index} · </span>}
        {eyebrow}
      </div>
    )}
    <h2 className="whitespace-pre-line text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl">
      {title}
    </h2>
    {description && (
      <p className="text-base leading-7 text-gray-500 dark:text-gray-400">{description}</p>
    )}
  </div>
)

export const Chip = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-[11px] text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
    {children}
  </span>
)

export const Section = ({
  id,
  children,
  className = '',
}: {
  id?: string
  children: ReactNode
  className?: string
}) => (
  <section id={id} className={`scroll-mt-24 space-y-12 py-20 sm:py-24 ${className}`}>
    {children}
  </section>
)

interface StatProps {
  value: string
  label: string
}

export const Stat = ({ value, label }: StatProps) => (
  <div className="space-y-1">
    <div className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl">
      {value}
    </div>
    <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
  </div>
)

interface PanelProps {
  children: ReactNode
  className?: string
}

export const Panel = ({ children, className = '' }: PanelProps) => (
  <div
    className={`rounded-2xl border border-gray-200 bg-gray-50 p-8 dark:border-gray-800 dark:bg-gray-900/60 sm:p-12 ${className}`}
  >
    {children}
  </div>
)
