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
            <Link
              href="/about"
              className="border border-white px-8 py-3 hover:bg-white hover:text-stone-900 focus-visible:bg-white focus-visible:text-stone-900"
            >
              About
            </Link>
            <Link href="/" className="hover:underline">
              Blog
            </Link>
            <Link href="/til" className="hover:underline">
              TIL
            </Link>
            <Link href="/tools" className="hover:underline">
              Tools
            </Link>
            <Link href="/colophon" className="hover:underline">
              Colophon
            </Link>
            <a
              rel="me"
              target="_blank"
              href="https://github.com/dviramontes"
              className="hover:underline"
            >
              GitHub
            </a>
            <a
              target="_blank"
              href="https://www.linkedin.com/in/davidviramontes/"
              className="hover:underline"
            >
              LinkedIn
            </a>
            <a
              target="_blank"
              href="https://dviramontes.bsky.social/"
              className="hover:underline"
            >
              Bluesky
            </a>
            <a href="/feed.xml" target="_blank" className="hover:underline">
              RSS
            </a>
          </nav>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
