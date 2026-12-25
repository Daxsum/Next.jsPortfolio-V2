import { PageSEO } from '@/components/SEO'
import siteMetadata from '@/data/siteMetadata'
import { sortedBlogPost, allCoreContent } from '@/lib/utils/contentlayer'
import { InferGetStaticPropsType } from 'next'
import { allBlogs } from 'contentlayer/generated'
import Hero from '@/components/home/Hero'
import ExperienceSection from '@/components/home/ExperienceSection'
import ProjectsSection from '@/components/home/ProjectsSection'
import WritingSection from '@/components/home/WritingSection'
import {
  ContactSection,
  HowIWorkSection,
  ServicesSection,
  StackSection,
  TrackRecordSection,
} from '@/components/home/InfoSections'

export const getStaticProps = async () => {
  const sortedPosts = sortedBlogPost(allBlogs)
  const posts = allCoreContent(sortedPosts)

  return { props: { posts } }
}

export default function Home({ posts }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <PageSEO title={siteMetadata.title} description={siteMetadata.description} />
      <Hero />
      <ExperienceSection index="01" />
      <ProjectsSection index="02" />
      <ServicesSection index="03" />
      <StackSection index="04" />
      <HowIWorkSection index="05" />
      <TrackRecordSection index="06" />
      <WritingSection posts={posts.slice(0, 3)} index="07" />
      <ContactSection index="08" />
    </>
  )
}
