import { navigationLinks } from './navigation-links'
import Container from './container'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="border-t border-stone-300/70 bg-[#171717] text-white dark:border-stone-800 dark:bg-black">
      <Container>
        <div className="py-10 flex flex-col lg:flex-row items-center">
          <h3 className="text-4xl lg:text-[2.5rem] font-bold tracking-tighter leading-tight text-center lg:text-left mb-10 lg:mb-0 lg:pr-4 lg:mr-8">
            <Link href="/">
              <span className="hover:underline">~/</span>
            </Link>
          </h3>
          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center lg:ml-auto items-center gap-x-5 gap-y-4 font-bold"
          >
            {navigationLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={
                  href === '/about'
                    ? 'border border-white px-8 py-3 hover:bg-white hover:text-stone-900 focus-visible:bg-white focus-visible:text-stone-900'
                    : 'hover:underline'
                }
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
