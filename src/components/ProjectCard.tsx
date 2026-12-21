import { useId, useState } from 'react'
import type { Project } from '../data'
import { ProjectVisual } from './ProjectVisual'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
  /** Places the illustration on the right and the details on the left. */
  flip?: boolean
}

export function ProjectCard({ project, flip = false }: ProjectCardProps) {
  const [open, setOpen] = useState(false)
  const detailsId = useId()

  return (
    <article className={`${styles.card} ${flip ? styles.flip : ''}`} id={`project-${project.id}`}>
      <ProjectVisual id={project.visual} title={project.title} />
      <div className={styles.body}>
        <p className={styles.category}>{project.category}</p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <p className={styles.metaLabel}>My contribution</p>
        <ul className={styles.contrib}>
          {project.contributions.slice(0, open ? project.contributions.length : 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className={styles.tags}>
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <p className={styles.availability}>{project.availability}</p>

        <button
          type="button"
          className={styles.details}
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Hide details' : 'View details'}
        </button>

        <div id={detailsId} className={styles.expanded} hidden={!open}>
          {project.context ? <p>{project.context}</p> : null}
          <p className={styles.metaLabel}>What this work demonstrates</p>
          <ul className={styles.contrib}>
            {project.demonstrates.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
