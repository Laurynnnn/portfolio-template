import type { CSSProperties } from 'react'
import type { Project } from '../data/site'
import styles from './ProjectGrid.module.css'

interface ProjectGridProps {
  id: string
  label: string
  title: string
  lead: string
  projects: Project[]
}

/** Three-column card grid for software projects. */
export function ProjectGrid({ id, label, title, lead, projects }: ProjectGridProps) {
  const items = projects.slice(0, 3)
  return (
    <section id={id} className={`${styles.section} reveal`}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className="section__label">{label}</span>
          <h2 className="section__title">{title}</h2>
          <p className={styles.lead}>{lead}</p>
        </header>

        <ul className={styles.grid}>
          {items.map((project, index) => (
            <li key={project.id}>
              <a
                href={project.link || '#'}
                className={styles.card}
                style={{ '--i': index } as CSSProperties}
                target={project.link?.startsWith('http') ? '_blank' : undefined}
                rel={project.link?.startsWith('http') ? 'noreferrer' : undefined}
              >
                <div className={styles.thumb} aria-hidden="true">
                  <span>{project.year}</span>
                </div>
                <div className={styles.body}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardDesc}>{project.description}</p>
                  <ul className={styles.tags}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
