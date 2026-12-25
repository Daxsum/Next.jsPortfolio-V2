import { ReactNode } from 'react'
import Link from '@/components/Link'
import { PageSEO } from '@/components/SEO'
import { Chip } from '@/components/ui'
import Reveal from '@/components/Reveal'
import siteMetadata from '@/data/siteMetadata'
import {
  aiProducts,
  certifications,
  education,
  experience,
  languages,
  profile,
  stack,
  systemsWork,
} from '@/data/portfolio'

const Block = ({ label, children }: { label: string; children: ReactNode }) => (
  <Reveal>
    <section className="grid grid-cols-1 gap-4 border-t border-gray-200 py-10 dark:border-gray-800 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
        {label}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  </Reveal>
)

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-1.5 text-sm leading-6 text-gray-600 dark:text-gray-300">
    {items.map((b) => (
      <li key={b} className="flex gap-3">
        <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" />
        <span>{b}</span>
      </li>
    ))}
  </ul>
)

export default function Resume() {
  return (
    <>
      <PageSEO
        title={`Resume - ${siteMetadata.author}`}
        description={`${profile.title}: ${profile.focus}. ${profile.location}.`}
      />

      <div className="space-y-6 pt-16 pb-10 sm:pt-24">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
            {'// Resume'}
          </div>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-6xl">
            {profile.name}
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {profile.title}: {profile.focus}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-gray-500 dark:text-gray-400">
            <span>{profile.location}</span>
            <Link href={`mailto:${profile.email}`} className="hover:text-gray-900 dark:hover:text-gray-100">
              {profile.email}
            </Link>
            <Link href={profile.linkedin} className="hover:text-gray-900 dark:hover:text-gray-100">
              linkedin.com/in/kalabtenadeg ↗
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="text-gray-900 underline-offset-4 hover:underline print:hidden dark:text-gray-100"
            >
              Print / save as PDF
            </button>
          </div>
        </Reveal>
      </div>

      <Block label="Profile">
        <p className="leading-7 text-gray-700 dark:text-gray-300">
          Software engineer with {profile.years} years of experience, currently Technical Lead at
          Playstream Interactive and Integration Expert at ePay. Experienced in building AI-powered
          products, backend APIs and high-traffic platforms, with hands-on DevOps across Linux,
          Docker, CI/CD and cloud. Work includes telecom value-added services (VAS) with more than
          10 million users, payment and banking platforms, and health software, including a clinic
          management system and LDAN, a national healthcare crowdfunding system. Builder of
          Brixa.io, FillMate and Eisler, three AI products that turn plain language into working
          results.
        </p>
      </Block>

      <Block label="Experience">
        <div className="space-y-8">
          {experience.map((e) => (
            <div key={`${e.company}-${e.role}`} className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                  {e.role} <span className="font-normal text-gray-500 dark:text-gray-400">· {e.company}</span>
                </h3>
                <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                  {e.period} · {e.location}
                </span>
              </div>
              <Bullets items={e.bullets} />
            </div>
          ))}
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-semibold text-gray-900 dark:text-gray-50">Professional development</h3>
              <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                Dec 2024 – May 2025
              </span>
            </div>
            <Bullets
              items={[
                'Career break for backend, DevOps and AI study; launched SaaS apps and contributed to open source.',
              ]}
            />
          </div>
        </div>
      </Block>

      <Block label="AI products">
        <div className="space-y-5">
          {aiProducts.map((p) => (
            <div key={p.name} className="space-y-1">
              <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                <Link href={p.href} className="hover:text-primary-600 dark:hover:text-primary-400">
                  {p.name} ↗
                </Link>
              </h3>
              <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">{p.description}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block label="Selected projects">
        <Bullets items={systemsWork.map((p) => `${p.name}: ${p.description}`)} />
        <p className="mt-4 text-sm">
          <Link href="/#projects" className="font-mono text-gray-900 hover:text-primary-600 dark:text-gray-100 dark:hover:text-primary-400">
            All projects →
          </Link>
        </p>
      </Block>

      <Block label="Technical skills">
        <div className="space-y-4">
          {stack.map((g) => (
            <div key={g.group} className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
              <div className="w-32 flex-shrink-0 text-sm font-medium text-gray-900 dark:text-gray-100">
                {g.group}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <Chip key={it}>{it}</Chip>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
            <div className="w-32 flex-shrink-0 text-sm font-medium text-gray-900 dark:text-gray-100">
              Practices
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['Git', 'Unit testing', 'Code review', 'Agile / Scrum', 'JIRA', 'Confluence'].map((it) => (
                <Chip key={it}>{it}</Chip>
              ))}
            </div>
          </div>
        </div>
      </Block>

      <Block label="Education">
        <h3 className="font-semibold text-gray-900 dark:text-gray-50">{education.degree}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {education.school} · {education.year}
        </p>
      </Block>

      <Block label="Certifications">
        <div className="space-y-4">
          <div>
            <h3 className="mb-2 text-sm font-medium text-gray-900 dark:text-gray-100">
              KodeKloud advanced and exam-preparation courses
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {certifications.kodekloud.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>
          </div>
          <Bullets items={certifications.other} />
        </div>
      </Block>

      <Block label="Languages">
        <p className="text-gray-700 dark:text-gray-300">{languages.join(', ')}</p>
      </Block>

      <Block label="References">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Available on request.{' '}
          <Link href="/references" className="text-gray-900 hover:text-primary-600 dark:text-gray-100 dark:hover:text-primary-400">
            Read a testimonial →
          </Link>
        </p>
      </Block>
    </>
  )
}
