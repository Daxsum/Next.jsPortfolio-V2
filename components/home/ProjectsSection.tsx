import Reveal from '@/components/Reveal'
import Link from '@/components/Link'
import { Section, SectionHeading } from '@/components/ui'
import ProjectCard from '@/components/home/ProjectCard'
import { aiProducts, clientProjects, systemsWork } from '@/data/portfolio'
import siteMetadata from '@/data/siteMetadata'

const Group = ({ label, count }: { label: string; count: number }) => (
  <div className="flex items-center gap-4">
    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
      {label}
    </h3>
    <span className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
    <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
      {String(count).padStart(2, '0')}
    </span>
  </div>
)

const ProjectsSection = ({ index = '02' }: { index?: string }) => (
  <Section id="projects">
    <Reveal>
      <SectionHeading
        index={index}
        eyebrow="Projects"
        title={'Products, platforms,\nproduction systems.'}
        description="AI products I founded, platforms I built or integrated for clients, and the systems behind them."
      />
    </Reveal>

    <div className="space-y-6">
      <Group label="AI products" count={aiProducts.length} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {aiProducts.map((p, i) => (
          <Reveal key={p.name} delay={i * 70} className="h-full">
            <ProjectCard p={p} featured />
          </Reveal>
        ))}
      </div>
    </div>

    <div className="space-y-6">
      <Group label="Client & product work" count={clientProjects.length} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clientProjects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 70} className="h-full">
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </div>

    <div className="space-y-6">
      <Group label="Systems at scale" count={systemsWork.length} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {systemsWork.map((p, i) => (
          <Reveal key={p.name} delay={i * 60} className="h-full">
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </div>

    <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
      <Link href="/projects" className="text-gray-900 hover:text-primary-600 dark:text-gray-100 dark:hover:text-primary-400">
        Earlier builds →
      </Link>
      <Link href={siteMetadata.github} className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
        More on GitHub ↗
      </Link>
    </div>
  </Section>
)

export default ProjectsSection
