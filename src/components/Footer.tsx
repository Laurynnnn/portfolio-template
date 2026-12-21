import { profile } from '../data'
import styles from './Footer.module.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <p className={styles.name}>
        © {year} {profile.name}
      </p>
      <p className={styles.role}>{profile.title}</p>
    </footer>
  )
}
