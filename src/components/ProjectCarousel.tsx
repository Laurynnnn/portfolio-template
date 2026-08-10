import type { CSSProperties } from 'react'
import type { Project } from '../data/site'
import { useHorizontalScroll } from '../hooks/useHorizontalScroll'
import styles from './ProjectCarousel.module.css'

interface ProjectCarouselProps {
  id: string
  label: string
  title: string
  lead: string
  projects: Project[]
  tone?: 'dark' | 'light'
}

/** Horizontal card rail — inspired by editorial timeline layouts. */
export function ProjectCarousel({
  id,
  label,
  title,
  lead,
  projects,
  tone = 'dark',
}: ProjectCarouselProps) {
  const { ref, scrollLeft, scrollRight } = useHorizontalScroll()

  return (
    <section id={id} className={`${styles.section} ${styles[tone]} reveal`}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <span className="section__label">{label}</span>
            <h2 className="section__title">{title}</h2>
            <p className={styles.lead}>{lead}</p>
          </div>
          <div className={styles.nav}>
            <button type="button" className={styles.arrow} onClick={scrollLeft} aria-label="Scroll left">
              ←
            </button>
            <button type="button" className={styles.arrow} onClick={scrollRight} aria-label="Scroll right">
              →
            </button>
          </div>
        </header>

        <div ref={ref} className={styles.track} tabIndex={0}>
          {projects.map((project, index) => (
            <a
              key={project.id}
              href={project.link || '#'}
              className={styles.card}
              style={{ '--card-accent': `hsl(${28 + index * 18}, 35%, 42%)` } as CSSProperties}
              target={project.link?.startsWith('http') ? '_blank' : undefined}
              rel={project.link?.startsWith('http') ? 'noreferrer' : undefined}
            >
              <div className={styles.thumb} aria-hidden="true">
                <span className={styles.thumbLabel}>{project.tags[0]}</span>
              </div>
              <div className={styles.cardTop}>
                <span className={styles.year}>{project.year}</span>
                <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <div className={styles.rule} />
              <p className={styles.cardDesc}>{project.description}</p>
              <ul className={styles.tags}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
