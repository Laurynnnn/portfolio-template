import styles from './Header.module.css'

const links = [
  { href: '#about', label: 'About' },
  { href: '#data', label: 'Data' },
  { href: '#software', label: 'Software' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
]

interface HeaderProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

export function Header({ menuOpen, setMenuOpen }: HeaderProps) {
  const close = () => setMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button
          className={styles.toggle}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a href="#template" className={styles.templateLink} onClick={close}>
            Get template
          </a>
        </nav>
      </div>
    </header>
  )
}
