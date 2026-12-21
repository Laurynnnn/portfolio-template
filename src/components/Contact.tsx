import { profile } from '../data'
import { SocialIcon } from './SocialIcon'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section id="contact" className={`${styles.section} band band--dark`} aria-labelledby="contact-title">
      <div className={`${styles.inner} reveal`}>
        <div className={styles.copy}>
          <span className="section__label">Contact</span>
          <h2 id="contact-title" className="section__title">
            {profile.contact.heading}
          </h2>
          <p className={styles.body}>{profile.contact.body}</p>
        </div>

        <ul className={styles.socials}>
          <li>
            <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
              <SocialIcon id="email" />
              <span>Email</span>
            </a>
          </li>
          {profile.socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon id={social.id} />
                <span>{social.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
