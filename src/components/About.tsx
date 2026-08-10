import { site } from '../data/site'
import styles from './About.module.css'

export function About() {
  return (
    <section id="about" className="split">
      <div className={`pane pane--ivory reveal ${styles.intro}`}>
        <span className="section__label">About</span>
        <h2 className="section__title">{site.about.heading}</h2>
      </div>
      <div className={`pane pane--ash reveal ${styles.body}`}>
        {site.about.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
