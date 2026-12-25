import siteMetadata from '@/data/siteMetadata'
import { PageSEO } from '@/components/SEO'
import Reveal from '@/components/Reveal'
import { Section, SectionHeading } from '@/components/ui'
import ProjectsSection from '@/components/home/ProjectsSection'
import ProjectCard from '@/components/home/ProjectCard'
import { earlierBuilds } from '@/data/projectsData'

export default function Projects() {
  return (
    <>
      <PageSEO title={`Projects - ${siteMetadata.author}`} description={siteMetadata.description} />
      <ProjectsSection index="01" />
      <Section id="earlier">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Earlier builds"
            title={'Company sites,\nSaaS and experiments.'}
            description="Work from before the current roles, kept here for the record."
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {earlierBuilds.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 60} className="h-full">
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
