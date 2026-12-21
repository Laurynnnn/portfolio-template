import { profile } from '../data'
import styles from './Interests.module.css'

export function Interests() {
  return (
    <section id="interests" className={`${styles.section} band band--ivory`} aria-labelledby="interests-title">
      <div className={styles.inner}>
        <header className={`${styles.header} reveal`}>
          <span className="section__label">Direction</span>
          <h2 id="interests-title" className="section__title">
            {profile.interests.heading}
          </h2>
          <p className="section__lead">{profile.interests.intro}</p>
        </header>

        <div className={styles.grid}>
          {profile.interests.items.map((item) => (
            <article key={item.title} className={`${styles.card} reveal`}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <p className={`${styles.note} reveal`}>{profile.interests.note}</p>
      </div>
    </section>
  )
}
