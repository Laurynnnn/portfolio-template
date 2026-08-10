import type { CSSProperties } from 'react'
import { site } from '../data/site'
import { useHorizontalScroll } from '../hooks/useHorizontalScroll'
import styles from './WritingSection.module.css'

type WritingItem =
  | { kind: 'article'; id: string; title: string; excerpt: string; meta: string; url: string }
  | { kind: 'project'; id: string; title: string; excerpt: string; meta: string; url: string }

/** Compact writing rail — always last among craft sections. */
export function WritingSection() {
  const { writing } = site.sections
  const { ref, scrollLeft, scrollRight } = useHorizontalScroll()

  const writingProjects = site.projects.filter((p) => p.category === 'writing')

  const items: WritingItem[] = [
    ...site.articles.map((a) => ({
      kind: 'article' as const,
      id: a.id,
      title: a.title,
      excerpt: a.excerpt,
      meta: `${a.source} · ${a.date}`,
      url: a.url,
    })),
    ...writingProjects.map((p) => ({
      kind: 'project' as const,
      id: p.id,
      title: p.title,
      excerpt: p.description,
      meta: `Project · ${p.year}`,
      url: p.link || '#',
    })),
  ]

  return (
    <section id="writing" className={`${styles.section} reveal`}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <span className="section__label">{writing.label}</span>
            <h2 className="section__title">{writing.title}</h2>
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

        <div ref={ref} className={styles.track}>
          {items.map((item, index) => (
            <a
              key={item.id}
              href={item.url}
              className={styles.card}
              style={{ '--i': index } as CSSProperties}
              target={item.url.startsWith('http') ? '_blank' : undefined}
              rel={item.url.startsWith('http') ? 'noreferrer' : undefined}
            >
              <span className={styles.meta}>{item.meta}</span>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.excerpt}>{item.excerpt}</p>
              <span className={styles.read}>{item.kind === 'article' ? 'Read →' : 'View →'}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
