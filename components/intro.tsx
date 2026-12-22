import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import SubIntro from './subintro'

const Intro = ({ isHome }: { isHome: boolean }) => {
  const portrait = useRef<HTMLAnchorElement>(null)
  const Name = isHome ? 'h1' : 'p'
  return (
    <div className="flex flex-col-reverse items-center justify-center gap-5 pb-12 pt-16 text-center sm:flex-row sm:gap-8 sm:text-left">
      <div>
        <Name className="text-[clamp(1.75rem,6vw,3rem)] font-bold leading-tight tracking-tighter">
          <Link href="/">David Viramontes</Link>
        </Name>
        <SubIntro portrait={portrait} />
      </div>
      <Link
        ref={portrait}
        href="/about"
        aria-label="About David Viramontes"
        className="relative z-10 rounded-full"
      >
        <Image
          src="/assets/blog/authors/david.webp"
          alt="David Viramontes"
          width={128}
          height={128}
          priority
          className="h-28 w-28 rounded-full border-2 border-[#0f1115] sm:h-32 sm:w-32 dark:border-0"
        />
      </Link>
    </div>
  )
}

export default Intro
