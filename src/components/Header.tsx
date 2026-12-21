import { useEffect, useId, useRef, useState } from 'react'
import { moreNav, primaryNav, profile } from '../data'
import type { Theme } from '../hooks/useTheme'
import styles from './Header.module.css'

interface HeaderProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  theme: Theme
  onToggleTheme: () => void
}

export function Header({ menuOpen, setMenuOpen, theme, onToggleTheme }: HeaderProps) {
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)
  const moreMenuId = useId()

  const close = () => {
    setMenuOpen(false)
    setMoreOpen(false)
  }

  useEffect(() => {
    if (!moreOpen) return

    const onPointerDown = (event: MouseEvent) => {
      if (!moreRef.current?.contains(event.target as Node)) {
        setMoreOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMoreOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [moreOpen])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, setMenuOpen])

  return (
    <header className={styles.header}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand} onClick={close}>
          {profile.name}
        </a>

        <div className={styles.tools}>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>

          <button
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Primary"
        >
          {primaryNav.slice(0, 4).map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}

          <div className={styles.more} ref={moreRef}>
            <button
              type="button"
              className={styles.moreButton}
              aria-expanded={moreOpen}
              aria-controls={moreMenuId}
              onClick={() => setMoreOpen((open) => !open)}
            >
              More
            </button>
            <div
              id={moreMenuId}
              className={`${styles.moreMenu} ${moreOpen ? styles.moreMenuOpen : ''}`}
              hidden={!moreOpen && !menuOpen}
            >
              {moreNav.map((link) => (
                <a key={link.href} href={link.href} onClick={close}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <a href="#contact" onClick={close}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
