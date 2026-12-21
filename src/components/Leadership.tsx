import { leadership } from '../data'
import styles from './Leadership.module.css'

export function Leadership() {
  return (
    <section id="leadership" className={`${styles.section} band band--mocha`} aria-labelledby="leadership-title">
      <div className={styles.inner}>
        <header className={`${styles.header} reveal`}>
          <span className="section__label">Leadership</span>
          <h2 id="leadership-title" className="section__title">
            Community and coordination
          </h2>
          <p className="section__lead">{leadership.intro}</p>
        </header>

        <article className={`${styles.card} reveal`}>
          <h3 className={styles.org}>{leadership.organisation}</h3>
          <p className={styles.membership}>{leadership.membership}</p>
          <ul className={styles.roles}>
            {leadership.roles.map((role) => (
              <li key={role.title}>
                <strong>{role.title}</strong>
                {'period' in role && role.period ? <span> · {role.period}</span> : null}
              </li>
            ))}
          </ul>

          <div className={styles.projects}>
            {leadership.projects.map((project) => (
              <div key={project.title} className={styles.project}>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                {project.contributions.length > 0 ? (
                  <ul>
                    {project.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>

          <h4 className={styles.activitiesTitle}>Rotaract activities and leadership</h4>
          <ul className={styles.activities}>
            {leadership.activities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
