import { useEffect, useState } from 'react'
import { profile } from './data'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { Interests } from './components/Interests'
import { Leadership } from './components/Leadership'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useReveal } from './hooks/useReveal'
import { useTheme } from './hooks/useTheme'

export default function App() {
  useReveal()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.title = profile.seo.title
  }, [])

  return (
    <>
      <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <Hero />
      <main id="main">
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Interests />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
