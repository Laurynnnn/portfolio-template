import { site } from '../data/site'
import styles from './TopBanner.module.css'

export function TopBanner() {
  const { banner } = site
  if (!banner.enabled) return null

  return (
    <div className={styles.banner} role="region" aria-label="Announcement">
      <div className={styles.inner}>
        <p className={styles.message}>{banner.message}</p>
        <a href={banner.ctaHref} className={styles.cta}>
          {banner.ctaLabel}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  )
}
