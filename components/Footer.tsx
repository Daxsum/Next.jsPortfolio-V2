import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import SocialIcon from '@/components/social-icons'
import { profile } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-gray-200 py-10 dark:border-gray-800">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="font-mono text-xs text-gray-500 dark:text-gray-400">
          {profile.name} · {profile.location} · © {new Date().getFullYear()}
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
          {headerNavLinks.map((link) => (
            <Link key={link.title} href={link.href} className="hover:text-gray-900 dark:hover:text-gray-100">
              {link.title}
            </Link>
          ))}
        </nav>
        <div className="flex gap-4">
          <SocialIcon kind="github" href={siteMetadata.github} size={5} />
          <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
          <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={5} />
        </div>
      </div>
    </footer>
  )
}
