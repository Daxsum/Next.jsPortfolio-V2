import { ReactNode, useEffect, useRef, useState } from 'react'

interface Props {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li'
}

type Phase = 'static' | 'hidden' | 'shown'

/**
 * Fade-up on scroll. Content renders visible by default (server render, no JS, or already
 * on screen); only elements below the fold are hidden after mount and revealed on scroll.
 */
const Reveal = ({ children, className = '', delay = 0, as = 'div' }: Props) => {
  const ref = useRef<HTMLElement>(null)
  const [phase, setPhase] = useState<Phase>('static')

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (node.getBoundingClientRect().top < window.innerHeight) return

    setPhase('hidden')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('shown')
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const Tag = as
  const motion =
    phase === 'static'
      ? ''
      : `transition-all duration-700 ease-out ${
          phase === 'shown' ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`

  return (
    <Tag
      ref={ref as never}
      className={`${motion} ${className}`}
      style={phase === 'shown' && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

export default Reveal
