import { primarySocials, profile } from '../data'
import { SocialIcon } from './SocialIcon'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-name">
      <div className={`container ${styles.shell}`}>
        <div className={`${styles.copy} band band--dark`}>
          <p className={styles.role}>{profile.title}</p>
          <h1 id="hero-name" className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.headline}>{profile.headline}</p>
          {profile.intro.map((paragraph) => (
            <p key={paragraph} className={styles.intro}>
              {paragraph}
            </p>
          ))}

          <ul className={styles.labels}>
            {profile.hero.labels.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>

          <ul className={styles.outside}>
            {profile.outsideWork.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className={styles.actions}>
            <a href={profile.hero.ctaPrimary.href} className={styles.btnPrimary}>
              {profile.hero.ctaPrimary.label}
            </a>
            <a href={profile.hero.ctaSecondary.href} className={styles.btnSecondary}>
              {profile.hero.ctaSecondary.label}
            </a>
            {profile.cv ? (
              <a href={profile.cv} className={styles.btnSecondary} download>
                Download CV
              </a>
            ) : null}
          </div>

          <ul className={styles.socials}>
            {primarySocials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <SocialIcon id={social.id} />
                  <span>{social.label}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
                <SocialIcon id="email" />
                <span>Email</span>
              </a>
            </li>
          </ul>
        </div>

        <figure className={styles.portrait}>
          <img src={profile.photo} alt={profile.photoAlt} width={1286} height={1321} />
        </figure>
      </div>
    </section>
  )
}
