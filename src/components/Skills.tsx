import { site } from '../data/site'
import { useHorizontalScroll } from '../hooks/useHorizontalScroll'
import styles from './Skills.module.css'

export function Skills() {
  const { ref, scrollLeft, scrollRight } = useHorizontalScroll()

  return (
    <section className={`${styles.section} reveal`} aria-labelledby="skills-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <span className="section__label">Skills</span>
            <h2 id="skills-title" className="section__title">
              Tools I reach for
            </h2>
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
          {site.skills.map((group) => (
            <div key={group.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{group.title}</h3>
              <ul className={styles.items}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
