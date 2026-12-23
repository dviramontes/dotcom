import styles from './webring.module.css'

type Props = {
  className?: string
}

const RING_URL = 'https://xn--sr8hvo.ws'

const Webring = ({ className = '' }: Props) => {
  return (
    <nav aria-label="IndieWeb Ring" className={`my-4 pt-4 ${className}`}>
      <div className={styles.ring}>
        <a
          href={`${RING_URL}/previous`}
          className={styles.link}
          aria-label="Previous site in the ring"
        >
          <span aria-hidden="true">←</span>
          <span aria-hidden="true" className="hidden sm:inline">
            Prev
          </span>
        </a>
        <a href={RING_URL} className={`${styles.link} font-bold`}>
          <span aria-hidden="true">🕸💍</span>
          IndieWeb Ring
        </a>
        <a
          href={`${RING_URL}/random`}
          className={styles.link}
          aria-label="Random site in the ring"
        >
          <span aria-hidden="true">🎲</span>
          <span aria-hidden="true" className="hidden sm:inline">
            Random
          </span>
        </a>
        <a
          href={`${RING_URL}/next`}
          className={styles.link}
          aria-label="Next site in the ring"
        >
          <span aria-hidden="true" className="hidden sm:inline">
            Next
          </span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </nav>
  )
}

export default Webring
