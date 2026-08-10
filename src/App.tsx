import { useEffect, useState } from 'react'
import { site } from './data/site'
import { TopBanner } from './components/TopBanner'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { DataSection } from './components/DataSection'
import { SoftwareSection } from './components/SoftwareSection'
import { WritingSection } from './components/WritingSection'
import { Skills } from './components/Skills'
import { BottomRow } from './components/BottomRow'
import { Footer } from './components/Footer'
import { useReveal } from './hooks/useReveal'
import shellStyles from './components/HeaderShell.module.css'

export default function App() {
  useReveal()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.title = `${site.name} — Portfolio`
  }, [])

  return (
    <>
      <TopBanner />
      <div className={shellStyles.headerShell}>
        <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <Hero />
      </div>
      <main>
        <About />
        <DataSection />
        <SoftwareSection />
        <WritingSection />
        <Skills />
        <BottomRow />
      </main>
      <Footer />
    </>
  )
}
