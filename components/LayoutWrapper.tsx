import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import SectionContainer from './SectionContainer'
import Footer from './Footer'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import { Button } from './ui'
import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

const LayoutWrapper = ({ children }: Props) => {
  return (
    <SectionContainer>
      <div className="flex min-h-screen flex-col justify-between">
        <header className="sticky top-0 z-20 -mx-4 flex items-center justify-between border-b border-gray-200 bg-white/80 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 dark:border-gray-800 dark:bg-gray-950/80">
          <Link href="/" aria-label="Kalab Tenadeg, home" className="flex items-center gap-3">
            <img
              width={32}
              height={32}
              src="/static/images/logo.png"
              alt=""
              className="h-8 w-8 rounded-full"
            />
            <span className="font-mono text-sm font-medium text-gray-900 dark:text-gray-100">
              kalab<span className="text-primary-500">.</span>dev
            </span>
          </Link>
          <div className="flex items-center gap-2 text-base leading-5">
            <div className="hidden items-center gap-1 md:flex">
              {headerNavLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm text-gray-600 transition-colors duration-150 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                >
                  {link.title}
                </Link>
              ))}
            </div>
            <Button href="/#contact" className="hidden !px-4 !py-2 sm:inline-flex">
              Hire me
            </Button>
            <ThemeSwitch />
            <MobileNav />
          </div>
        </header>
        <main className="mb-auto">{children}</main>
        <Footer />
      </div>
    </SectionContainer>
  )
}

export default LayoutWrapper
