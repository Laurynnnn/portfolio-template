import { profile } from '../data'
import styles from './About.module.css'

export function About() {
  return (
    <section id="about" className={`${styles.section} band band--mocha`} aria-labelledby="about-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={`reveal ${styles.intro}`}>
            <span className="section__label">About</span>
            <h2 id="about-title" className="section__title">
              {profile.about.heading}
            </h2>
            <p className={styles.background}>{profile.about.background}</p>
          </div>
          <div className={`reveal ${styles.body}`}>
            {profile.about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className={`${styles.outside} reveal`}>
          <span className="section__label">Outside work</span>
          <h3 className={styles.outsideTitle}>{profile.outsideWork.heading}</h3>
          <p className={styles.outsideIntro}>{profile.outsideWork.intro}</p>
          <ul className={styles.outsideList}>
            {profile.outsideWork.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
