import Link from 'next/link'
import { RefObject, useRef, useState } from 'react'
import styles from './subintro.module.css'

const SubIntro = ({ portrait }: { portrait: RefObject<HTMLAnchorElement> }) => {
  const horse = useRef<HTMLSpanElement>(null)
  const [showStory, setShowStory] = useState(false)
  const [running, setRunning] = useState(false)

  function trot() {
    setShowStory(true)
    if (
      running ||
      !portrait.current ||
      !horse.current?.animate ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    const start = horse.current.getBoundingClientRect()
    const end = portrait.current.getBoundingClientRect()
    const x = end.left + end.width / 2 - start.left - start.width / 2
    const y = end.top + end.height / 2 - start.top - start.height / 2
    const behind = `translate(${x}px, ${y}px)`
    const peek = `translate(${x + end.width / 2 + 4}px, ${y}px)`
    setRunning(true)
    const trip = horse.current.animate(
      [
        { transform: 'none' },
        { transform: behind, offset: 0.35 },
        { transform: peek, offset: 0.45 },
        { transform: peek, offset: 0.63 },
        { transform: behind, offset: 0.73 },
        { transform: behind + ' scaleX(-1)', offset: 0.74 },
        { transform: 'scaleX(-1)', offset: 0.98 },
        { transform: 'none' },
      ],
      { duration: 2400 },
    )
    trip.onfinish = trip.oncancel = () => setRunning(false)
  }

  return (
    <div className="relative mt-2 flex items-center justify-center gap-1 text-[clamp(0.875rem,4.2vw,1rem)] text-stone-700 dark:text-stone-300 sm:justify-start md:text-lg">
      <span>Software developer / NYC</span>
      <button
        type="button"
        aria-label="Play the horse animation and reveal its story"
        aria-expanded={showStory}
        className="shrink-0 rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        onClick={trot}
      >
        <span ref={horse} className="pointer-events-none block">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 20"
            width="30"
            height="25"
            shapeRendering="crispEdges"
            fill="currentColor"
            className={running ? styles.running : undefined}
          >
            <g className={styles.far} opacity=".6">
              <path d="M7 11h2v5h2v2H8v-2H7zm8 0h2v4h-2v3h-2v-4h2z" />
            </g>
            <g className={styles.near}>
              <path d="M5 11h3v4H6v3H3v-2h2zm9 0h2v3h2v2h2v2h-3v-2h-2v-1h-1z" />
            </g>
            <path d="M1 10h1V8h2V7h10V4h1V2h2V0h1v2h2v2h1v1h2v4h-4V8h-2v4h-2v1H6v-1H5V9H4v3H2v2H0v-2h1z" />
            <path fill="#459b78" d="M9 7h5v3H9zm4-2h2v2h-2zm2-3h2v2h-2z" />
            <path className={styles.eye} d="M18 4h1v1h-1z" />
          </svg>
        </span>
      </button>
      {showStory && (
        <Link
          href="/about#why-a-horse"
          className="absolute top-full mt-1 text-sm text-emerald-800 underline underline-offset-4 dark:text-emerald-300"
        >
          Why a horse?
        </Link>
      )}
    </div>
  )
}

export default SubIntro
