import { education } from '../data'
import styles from './Education.module.css'

export function Education() {
  const { university, professionalDevelopment, independentLearning } = education

  return (
    <section id="education" className={`${styles.section} band band--mocha`} aria-labelledby="education-title">
      <div className={styles.inner}>
        <header className={`${styles.header} reveal`}>
          <span className="section__label">Education</span>
          <h2 id="education-title" className="section__title">
            Academic foundation
          </h2>
        </header>

        <article className={`${styles.card} reveal`}>
          <p className={styles.period}>{university.period}</p>
          <h3 className={styles.title}>{university.qualification}</h3>
          <p className={styles.institution}>{university.institution}</p>
          <p className={styles.description}>{university.description}</p>
          <dl className={styles.meta}>
            <div>
              <dt>Degree awarded</dt>
              <dd>{university.awarded}</dd>
            </div>
            <div>
              <dt>Classification</dt>
              <dd>{university.classification}</dd>
            </div>
            <div>
              <dt>GPA</dt>
              <dd>{university.gpa}</dd>
            </div>
          </dl>
        </article>

        <div className={`${styles.dev} reveal`}>
          <h3 className={styles.devTitle}>Professional development</h3>
          {professionalDevelopment.map((item) => (
            <article key={item.title} className={styles.devCard}>
              <h4>{item.title}</h4>
              <p className={styles.provider}>{item.provider}</p>
              <ul>
                {item.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </article>
          ))}
          <p className={styles.independent}>{independentLearning}</p>
        </div>
      </div>
    </section>
  )
}
