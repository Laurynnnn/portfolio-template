import { useMemo, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { experience } from '../data'
import styles from './Experience.module.css'

interface ExperienceSlide {
  id: string
  organisation: string
  location?: string
  industry?: string
  overview: string
  note?: string
  title: string
  period: string
  summary?: string
  responsibilities: string[]
  technologies?: string[]
}

/** Shows the Streamline overlap note only on the two roles that shared the same period. */
function shouldShowOverlapNote(note: string | undefined, title: string) {
  return Boolean(
    note && (title === 'Intern Software Developer' || title === 'Junior BI Analyst Intern'),
  )
}

/** Flattens organisation groups into one carousel slide per role, newest first. */
function buildSlides(): ExperienceSlide[] {
  return experience.flatMap((org) =>
    [...org.roles].reverse().map((role) => ({
      id: `${org.id}-${role.title}`,
      organisation: org.organisation,
      location: org.location,
      industry: org.industry,
      overview: org.overview,
      note: shouldShowOverlapNote(org.note, role.title) ? org.note : undefined,
      title: role.title,
      period: role.period,
      summary: role.summary,
      responsibilities: role.responsibilities,
      technologies: role.technologies,
    })),
  )
}

export function Experience() {
  const slides = useMemo(() => buildSlides(), [])
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const slide = slides[index]
  const total = slides.length

  /** Moves the carousel to a slide index, wrapping at both ends. */
  const goTo = (next: number) => {
    setIndex((next + total) % total)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(index - 1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(index + 1)
    }
  }

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current == null) return
    const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 40) return
    goTo(delta < 0 ? index + 1 : index - 1)
  }

  return (
    <section id="experience" className={`${styles.section} band band--mocha`} aria-labelledby="experience-title">
      <div className={styles.inner}>
        <header className={`${styles.header} reveal`}>
          <span className="section__label">Experience</span>
          <h2 id="experience-title" className="section__title">
            Professional experience
          </h2>
          <p className="section__lead">
            Work across software development, business intelligence and digital health products. Use
            the arrows to move through each role.
          </p>
        </header>

        <div
          className={`${styles.carousel} reveal`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Professional experience"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className={styles.toolbar}>
            <p className={styles.count} aria-live="polite">
              {index + 1} of {total}
            </p>
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.navButton}
                onClick={() => goTo(index - 1)}
                aria-label="Previous experience"
              >
                ‹
              </button>
              <button
                type="button"
                className={styles.navButton}
                onClick={() => goTo(index + 1)}
                aria-label="Next experience"
              >
                ›
              </button>
            </div>
          </div>

          <article className={styles.card} aria-labelledby={`experience-role-${slide.id}`}>
            <header className={styles.orgHeader}>
              <h3 className={styles.orgName}>{slide.organisation}</h3>
              <p className={styles.meta}>
                {[slide.location, slide.industry].filter(Boolean).join(' · ')}
              </p>
            </header>
            <p className={styles.overview}>{slide.overview}</p>
            {slide.note ? <p className={styles.note}>{slide.note}</p> : null}

            <div className={styles.role}>
              <div className={styles.roleHead}>
                <h4 id={`experience-role-${slide.id}`} className={styles.roleTitle}>
                  {slide.title}
                </h4>
                <p className={styles.period}>{slide.period}</p>
              </div>
              {slide.summary ? <p className={styles.summary}>{slide.summary}</p> : null}
              <ul className={styles.responsibilities}>
                {slide.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {slide.technologies ? (
                <ul className={styles.tags}>
                  {slide.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>

          <div className={styles.dots} role="tablist" aria-label="Experience roles">
            {slides.map((item, slideIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={slideIndex === index}
                aria-label={`${item.title}, ${item.organisation}`}
                className={`${styles.dot} ${slideIndex === index ? styles.dotActive : ''}`}
                onClick={() => goTo(slideIndex)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
