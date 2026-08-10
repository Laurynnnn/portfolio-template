import { site } from '../data/site'
import styles from './Hero.module.css'
import type { CSSProperties } from 'react'

export function Hero() {
  const hasPhoto = Boolean(site.photo)
  const style = hasPhoto
    ? ({ '--hero-image': `url(${site.photo})` } as CSSProperties)
    : undefined

  return (
    <section
      id="top"
      className={`${styles.hero} ${hasPhoto ? styles.hasPhoto : styles.noPhoto}`}
      style={style}
      aria-label="Introduction"
    >
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.role}>{site.role}</p>
        <h1 className={styles.name}>{site.name}</h1>
        <p className={styles.tagline}>{site.tagline}</p>

        <div className={styles.actions}>
          <a href={site.hero.ctaPrimary.href} className={styles.btnPrimary}>
            {site.hero.ctaPrimary.label}
          </a>
          <a href={site.hero.ctaSecondary.href} className={styles.btnSecondary}>
            {site.hero.ctaSecondary.label}
          </a>
        </div>
      </div>

      {!hasPhoto && (
        <p className={styles.photoHint}>
          Add your portrait: set <code>photo</code> in <code>src/data/site.ts</code>
        </p>
      )}
    </section>
  )
}
