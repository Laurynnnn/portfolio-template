import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import type { Project } from '../data'
import { ProjectCard } from './ProjectCard'
import styles from './Projects.module.css'

interface ProjectPagesProps {
  projects: Project[]
  label: string
}

/** Two rows are shown at a time, with one project on each row. */
const PAGE_SIZE = 2

export function ProjectPages({ projects, label }: ProjectPagesProps) {
  const [page, setPage] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const pages = useMemo(() => {
    const chunks: Project[][] = []
    for (let index = 0; index < projects.length; index += PAGE_SIZE) {
      chunks.push(projects.slice(index, index + PAGE_SIZE))
    }
    return chunks
  }, [projects])

  const total = pages.length
  const current = pages[Math.min(page, Math.max(total - 1, 0))] ?? []
  const canPage = total > 1

  useEffect(() => {
    setPage((currentPage) => Math.min(currentPage, Math.max(total - 1, 0)))
  }, [total])

  /** Moves to another project page, wrapping at both ends. */
  const goTo = (next: number) => {
    if (!canPage) return
    setPage((next + total) % total)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!canPage) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(page - 1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(page + 1)
    }
  }

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!canPage || touchStartX.current == null) return
    const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 40) return
    goTo(delta < 0 ? page + 1 : page - 1)
  }

  if (projects.length === 0) {
    return <p className={styles.empty}>Personal project details will be added here.</p>
  }

  return (
    <div
      className={styles.pages}
      role={canPage ? 'region' : undefined}
      aria-roledescription={canPage ? 'carousel' : undefined}
      aria-label={canPage ? label : undefined}
      tabIndex={canPage ? 0 : undefined}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {canPage ? (
        <div className={styles.toolbar}>
          <p className={styles.count} aria-live="polite">
            {page + 1} of {total}
          </p>
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.navButton}
              onClick={() => goTo(page - 1)}
              aria-label={`Previous ${label}`}
            >
              ‹
            </button>
            <button
              type="button"
              className={styles.navButton}
              onClick={() => goTo(page + 1)}
              aria-label={`Next ${label}`}
            >
              ›
            </button>
          </div>
        </div>
      ) : null}

      <div className={styles.grid}>
        {current.map((project, index) => (
          <div key={project.id} className="reveal">
            <ProjectCard project={project} flip={(page * PAGE_SIZE + index) % 2 === 0} />
          </div>
        ))}
      </div>
    </div>
  )
}
