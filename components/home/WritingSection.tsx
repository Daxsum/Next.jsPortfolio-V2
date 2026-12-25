import Link from '@/components/Link'
import Reveal from '@/components/Reveal'
import { Section, SectionHeading } from '@/components/ui'
import formatDate from '@/lib/utils/formatDate'
import { CoreContent } from '@/lib/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'

interface Props {
  posts: CoreContent<Blog>[]
  index?: string
}

const WritingSection = ({ posts, index = '07' }: Props) => {
  if (!posts.length) return null

  return (
    <Section id="writing">
      <Reveal>
        <SectionHeading
          index={index}
          eyebrow="From the blog"
          title={'Notes from\nthe keyboard.'}
          description="Write-ups of what I learn while building."
        />
      </Reveal>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {posts.map((post, i) => {
          const { slug, date, title, summary, readingTime } = post as CoreContent<Blog> & {
            readingTime?: { text: string }
          }
          return (
            <Reveal key={slug} delay={i * 80} className="h-full">
              <Link
                href={`/blog/${slug}`}
                className="group flex h-full flex-col gap-3 rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-900 dark:border-gray-800 dark:hover:border-gray-500"
              >
                <div className="flex gap-3 font-mono text-[11px] uppercase tracking-widest text-gray-400 dark:text-gray-500">
                  <time dateTime={date}>{formatDate(date)}</time>
                  {readingTime?.text && <span>· {readingTime.text}</span>}
                </div>
                <h3 className="text-lg font-semibold leading-snug text-gray-900 dark:text-gray-50">
                  {title}
                </h3>
                <p className="line-clamp-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {summary}
                </p>
                <span className="mt-auto pt-2 font-mono text-xs text-gray-900 group-hover:text-primary-600 dark:text-gray-100 dark:group-hover:text-primary-400">
                  Read post →
                </span>
              </Link>
            </Reveal>
          )
        })}
      </div>
      <Link
        href="/blog"
        className="inline-block font-mono text-sm text-gray-900 hover:text-primary-600 dark:text-gray-100 dark:hover:text-primary-400"
      >
        All articles →
      </Link>
    </Section>
  )
}

export default WritingSection
