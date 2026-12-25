import Link from '@/components/Link'
import { Button } from '@/components/ui'
import Reveal from '@/components/Reveal'
import { metrics, profile } from '@/data/portfolio'

const META = [
  { k: 'Based in', v: profile.location },
  { k: 'Working', v: 'Remote-first, async' },
  { k: 'Experience', v: `${profile.years} years` },
  { k: 'Focus', v: profile.focus },
]

const Hero = () => (
  <section id="top" className="space-y-16 pt-16 pb-12 sm:pt-24">
    <div className="space-y-8">
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 font-mono text-xs text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500" />
          </span>
          {profile.status}
        </span>
      </Reveal>

      <Reveal delay={80}>
        <h1 className="max-w-4xl text-[2.6rem] font-bold leading-[1.02] tracking-tight text-gray-900 dark:text-gray-50 sm:text-7xl">
          AI &amp; full-stack engineer
          <br />
          <span className="text-gray-400 dark:text-gray-500">for platforms</span>
          <br />
          millions rely on
          <span className="ml-1 inline-block animate-blink text-primary-500">_</span>
        </h1>
      </Reveal>

      <Reveal delay={160}>
        <p className="max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
          I&apos;m {profile.name}. {profile.summary}
        </p>
      </Reveal>

      <Reveal delay={220}>
        <p className="font-mono text-sm text-gray-500 dark:text-gray-400">
          Founder of{' '}
          <Link href="https://brixa.io/" className="text-gray-900 underline-offset-4 hover:underline dark:text-gray-100">
            Brixa.io
          </Link>{' '}
          · Technical Lead at Playstream Interactive · {profile.years} years
        </p>
      </Reveal>

      <Reveal delay={280}>
        <div className="flex flex-wrap items-center gap-3">
          <Button href="#contact">Hire me</Button>
          <Button href="#projects" variant="outline">
            See recent work
          </Button>
        </div>
      </Reveal>

      <Reveal delay={320}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-gray-200 pt-6 dark:border-gray-800 md:grid-cols-4">
          {META.map((m) => (
            <div key={m.k}>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-gray-400 dark:text-gray-500">
                {m.k}
              </dt>
              <dd className="mt-1 text-sm font-medium text-gray-900 dark:text-gray-100">{m.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>

    <Reveal delay={120}>
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
            {'// In production'}
          </div>
          <div className="font-mono text-xs text-gray-500 dark:text-gray-400">
            telecom · payments · health · AI
          </div>
        </div>
        <div className="grid grid-cols-1 gap-px bg-gray-200 dark:bg-gray-800 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((m) => (
            <div key={m.context} className="space-y-2 bg-white p-5 dark:bg-gray-950">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
                  {m.value}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">{m.label}</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{m.context}</p>
              <p className="font-mono text-[11px] text-gray-400 dark:text-gray-500">{m.stack}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  </section>
)

export default Hero
