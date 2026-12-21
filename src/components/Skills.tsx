import { skills } from '../data'
import styles from './Skills.module.css'

export function Skills() {
  return (
    <section id="skills" className={`${styles.section} band band--ivory`} aria-labelledby="skills-title">
      <div className={styles.inner}>
        <header className={`${styles.header} reveal`}>
          <span className="section__label">Skills</span>
          <h2 id="skills-title" className="section__title">
            Technical capabilities
          </h2>
          <p className="section__lead">
            Grouped by the kind of work they support. Professional experience is listed separately
            from areas I am still exploring.
          </p>
        </header>

        <div className={styles.grid}>
          {skills.map((group) => (
            <article
              key={group.id}
              className={`${styles.card} ${group.emerging ? styles.emerging : ''} reveal`}
            >
              {group.emerging ? <p className={styles.badge}>Ongoing development</p> : null}
              <h3 className={styles.cardTitle}>{group.title}</h3>
              {group.note ? <p className={styles.note}>{group.note}</p> : null}
              <ul className={styles.items}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
