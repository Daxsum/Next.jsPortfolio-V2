import Image from '@/components/Image'
import Link from '@/components/Link'
import Reveal from '@/components/Reveal'
import SocialIcon from '@/components/social-icons'
import { Button, Chip, Section, SectionHeading } from '@/components/ui'
import { howIWork, profile, services, stack, trackRecord } from '@/data/portfolio'
import testimonialData from '@/data/testimonialData'

export const ServicesSection = ({ index = '03' }: { index?: string }) => (
  <Section id="services">
    <Reveal>
      <SectionHeading
        index={index}
        eyebrow="What I do"
        title={'Four things,\ndone properly.'}
        description="Where I'm most useful, end to end."
      />
    </Reveal>
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 dark:border-gray-800 dark:bg-gray-800 md:grid-cols-2">
      {services.map((s, i) => (
        <Reveal key={s.title} delay={i * 70} className="h-full">
          <div className="flex h-full flex-col gap-4 bg-white p-7 dark:bg-gray-950 sm:p-8">
            <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
              {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
            </span>
            <h3 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
              {s.title}
            </h3>
            <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">{s.body}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {s.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)

export const StackSection = ({ index = '04' }: { index?: string }) => (
  <Section id="stack">
    <Reveal>
      <SectionHeading
        index={index}
        eyebrow="Stack"
        title={'Tools I reach\nfor daily.'}
        description="Used in production, not just tutorials."
      />
    </Reveal>
    <div className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
      {stack.map((g, i) => (
        <Reveal key={g.group} delay={i * 40}>
          <div className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-[180px_1fr] sm:items-center">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
              {g.group}
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="rounded-md border border-gray-200 px-2.5 py-1 text-sm text-gray-700 dark:border-gray-800 dark:text-gray-300"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)

export const HowIWorkSection = ({ index = '05' }: { index?: string }) => (
  <Section id="how-i-work">
    <Reveal>
      <SectionHeading
        index={index}
        eyebrow="How I work"
        title={'No surprises,\nno chasing.'}
        description="What working together looks like, start to finish."
      />
    </Reveal>
    <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {howIWork.map((h, i) => (
        <Reveal key={h.label} delay={(i % 3) * 70}>
          <div className="space-y-3 border-t border-gray-900 pt-4 dark:border-gray-200">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-gray-900 dark:text-gray-100">
              {h.label}
            </div>
            <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">{h.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)

export const TrackRecordSection = ({ index = '06' }: { index?: string }) => {
  const t = testimonialData[0]
  return (
    <Section id="track-record">
      <Reveal>
        <SectionHeading index={index} eyebrow="Track record" title={'What the work\nadds up to.'} />
      </Reveal>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 dark:border-gray-800 dark:bg-gray-800 md:grid-cols-3">
        {trackRecord.map((s, i) => (
          <Reveal key={s.label} delay={i * 70} className="h-full">
            <div className="flex h-full flex-col justify-between gap-6 bg-white p-7 dark:bg-gray-950">
              <div
                className={`font-bold tracking-tight text-gray-900 dark:text-gray-50 ${
                  s.value.length > 12 ? 'text-xl leading-snug' : 'text-4xl sm:text-5xl'
                }`}
              >
                {s.value}
              </div>
              <div className="font-mono text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
                {s.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      {t && (
        <Reveal delay={120}>
          <figure className="space-y-6 rounded-2xl border border-gray-200 p-7 dark:border-gray-800 sm:p-10">
            <div className="font-mono text-xs text-gray-400 dark:text-gray-500">{'// testimonial'}</div>
            <blockquote className="text-lg leading-8 text-gray-800 dark:text-gray-200 sm:text-xl">
              &ldquo;{t.message.replace(/\.(?=[A-Z])/g, '. ')}&rdquo;
            </blockquote>
            <figcaption className="flex items-center gap-4">
              <Image
                src={t.avatar}
                alt={t.name}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <div className="font-semibold text-gray-900 dark:text-gray-50">{t.name}</div>
                <div className="font-mono text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
                  {t.occupation.trim()} · {t.company.replace('@', '')}
                </div>
              </div>
              <Link
                href={t.linkedin}
                className="ml-auto hidden font-mono text-xs text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 sm:block"
              >
                LinkedIn ↗
              </Link>
            </figcaption>
          </figure>
        </Reveal>
      )}
    </Section>
  )
}

export const ContactSection = ({ index = '08' }: { index?: string }) => (
  <Section id="contact" className="border-t border-gray-200 dark:border-gray-800">
    <Reveal>
      <SectionHeading
        index={index}
        eyebrow="Start"
        title={'Ready when\nyou are.'}
        description="Tell me what you're building. I'll tell you honestly whether I'm the right person for it."
      />
    </Reveal>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Reveal className="h-full">
        <Link
          href={`mailto:${profile.email}`}
          className="group flex h-full flex-col gap-3 rounded-xl border border-gray-200 p-7 transition-colors hover:border-gray-900 dark:border-gray-800 dark:hover:border-gray-500"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
            Email
          </span>
          <span className="break-all text-xl font-semibold text-gray-900 dark:text-gray-50">
            {profile.email}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Project inquiries. Reply within 24 hours.
          </span>
        </Link>
      </Reveal>
      <Reveal delay={80} className="h-full">
        <Link
          href={profile.linkedin}
          className="group flex h-full flex-col gap-3 rounded-xl border border-gray-200 p-7 transition-colors hover:border-gray-900 dark:border-gray-800 dark:hover:border-gray-500"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
            LinkedIn
          </span>
          <span className="text-xl font-semibold text-gray-900 dark:text-gray-50">
            in/kalabtenadeg ↗
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            For roles, intros and anything else.
          </span>
        </Link>
      </Reveal>
    </div>
    <Reveal delay={120}>
      <div className="flex flex-wrap items-center gap-4">
        <Button href="/about">Send a project brief</Button>
        <Button href="/resume" variant="outline">
          View resume
        </Button>
        <div className="ml-auto flex gap-4">
          <SocialIcon kind="github" href={profile.github} size={5} />
          <SocialIcon kind="linkedin" href={profile.linkedin} size={5} />
          <SocialIcon kind="mail" href={`mailto:${profile.email}`} size={5} />
        </div>
      </div>
    </Reveal>
  </Section>
)
