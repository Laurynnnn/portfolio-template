import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import type { ProjectVisualId } from '../data'
import styles from './ProjectVisual.module.css'

interface ProjectVisualProps {
  id: ProjectVisualId
  title: string
}

interface EmrSlide {
  src: string
  caption: string
}

const EMR_SLIDES: EmrSlide[] = [
  { src: '/emr-emergency-queue.png', caption: 'Emergency queue' },
  { src: '/emr-emergency-triage.png', caption: 'Emergency triage' },
  { src: '/emr-emergency-observation.png', caption: 'Emergency observation' },
  { src: '/emr-emergency-burns.png', caption: 'Burns assessment' },
  { src: '/emr-immunisation-care.png', caption: 'Immunisation care' },
  { src: '/emr-immunisation-schedule.png', caption: 'Immunisation schedule' },
  { src: '/emr-immunisation-intake.png', caption: 'Infant intake' },
]

/** Conceptual diagram for a project. These are illustrations, not product screenshots. */
export function ProjectVisual({ id, title }: ProjectVisualProps) {
  if (id === 'emr') {
    return <EmrCarousel title={title} />
  }

  return (
    <figure className={styles.figure}>
      <div className={styles.canvas} aria-hidden="true">
        {id === 'analytics' && <AnalyticsVisual />}
        {id === 'mental-health' && <MentalHealthVisual />}
        {id === 'mindbridge' && <MindBridgeVisual />}
        {id === 'nft' && <NftVisual />}
      </div>
      <figcaption className={styles.caption}>Conceptual illustration for {title}</figcaption>
    </figure>
  )
}

/** Cycles fictional emergency and immunisation illustrations for the EMR project. */
function EmrCarousel({ title }: { title: string }) {
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const slide = EMR_SLIDES[index]
  const total = EMR_SLIDES.length

  /** Moves the visual carousel to a slide index, wrapping at both ends. */
  const goTo = (next: number) => {
    setIndex((next + total) % total)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(index - 1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(index + 1)
    }
  }

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current == null) return
    const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 40) return
    goTo(delta < 0 ? index + 1 : index - 1)
  }

  return (
    <figure
      className={styles.figure}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={`${title} illustrations`}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className={`${styles.canvas} ${styles.carouselCanvas}`}>
        <img className={styles.image} src={slide.src} alt="" />
        <button
          type="button"
          className={`${styles.nav} ${styles.prev}`}
          onClick={() => goTo(index - 1)}
          aria-label="Previous illustration"
        >
          ‹
        </button>
        <button
          type="button"
          className={`${styles.nav} ${styles.next}`}
          onClick={() => goTo(index + 1)}
          aria-label="Next illustration"
        >
          ›
        </button>
      </div>
      <figcaption className={styles.caption}>
        {slide.caption} · {index + 1} of {total}
      </figcaption>
    </figure>
  )
}

function AnalyticsVisual() {
  return (
    <img
      className={styles.image}
      src="/healthcare-analytics-mockup.png"
      alt=""
    />
  )
}

function MentalHealthVisual() {
  return (
    <svg viewBox="0 0 320 180" className={styles.svg}>
      <rect x="28" y="30" width="264" height="120" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <circle cx="92" cy="90" r="34" fill="none" stroke="#a65d45" strokeWidth="10" />
      <circle cx="92" cy="90" r="34" fill="none" stroke="#c9b8a8" strokeWidth="10" strokeDasharray="70 144" />
      <rect x="150" y="58" width="112" height="10" rx="2" fill="#a65d45" />
      <rect x="150" y="80" width="92" height="10" rx="2" fill="#c9b8a8" />
      <rect x="150" y="102" width="104" height="10" rx="2" fill="var(--band-ash)" />
    </svg>
  )
}

function MindBridgeVisual() {
  return (
    <svg viewBox="0 0 320 180" className={styles.svg}>
      <rect x="46" y="48" width="70" height="108" rx="10" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="58" y="64" width="46" height="68" rx="3" fill="var(--band-ash)" />
      <rect x="148" y="58" width="126" height="64" rx="18" fill="var(--surface)" stroke="#a65d45" strokeWidth="2" />
      <circle cx="186" cy="90" r="16" fill="var(--band-ash)" />
      <circle cx="236" cy="90" r="16" fill="var(--band-ash)" />
      <path d="M168 128h86" stroke="#c9b8a8" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

function NftVisual() {
  return (
    <svg viewBox="0 0 320 180" className={styles.svg}>
      <rect x="28" y="34" width="170" height="112" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="28" y="34" width="170" height="22" fill="#a65d45" />
      <rect x="44" y="70" width="90" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="44" y="88" width="120" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="44" y="106" width="76" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="214" y="54" width="78" height="92" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="228" y="72" width="50" height="8" rx="2" fill="#a65d45" />
      <rect x="228" y="90" width="42" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="228" y="108" width="48" height="8" rx="2" fill="var(--band-ash)" />
    </svg>
  )
}
