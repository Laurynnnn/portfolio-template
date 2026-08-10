import { site } from '../data/site'
import { SocialIcon } from './SocialIcon'
import styles from './BottomRow.module.css'

/** Template · Contact · Connect — one compact three-column row at the bottom. */
export function BottomRow() {
  const { template, contact } = site

  return (
    <section className={styles.row} aria-label="Template, contact, and social links">
      <div className={`${styles.grid} reveal`}>
        <article id="template" className={`${styles.col} ${styles.template}`}>
          <span className="section__label">Template</span>
          <h2 className={styles.title}>{template.heading}</h2>
          <p className={styles.body}>{template.body}</p>
          <p className={styles.hint}>{template.priceHint}</p>
          <a href={template.ctaHref} className={`btn btn--primary ${styles.cta}`}>
            {template.ctaLabel}
          </a>
        </article>

        <article id="contact" className={`${styles.col} ${styles.contact}`}>
          <span className="section__label">Contact</span>
          <h2 className={styles.title}>{contact.heading}</h2>
          <p className={styles.body}>{contact.body}</p>
          <a href={`mailto:${site.email}`} className={`btn btn--primary ${styles.cta}`}>
            {site.email}
          </a>
        </article>

        <article className={`${styles.col} ${styles.connect}`} aria-label={site.hero.connectLabel}>
          <span className="section__label">{site.hero.connectLabel}</span>
          <h2 className={styles.title}>Find me online</h2>
          <p className={styles.body}>Follow along or reach out on any of these platforms.</p>
          <ul className={styles.socials}>
            {site.socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon id={social.id} />
                </a>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
