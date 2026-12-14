import { useEffect, useState } from 'react'
import IntroLoader from './components/IntroLoader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Services from './components/Services'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useActiveSection } from './hooks/useScroll'

const SECTIONS = [
  'home',
  'about',
  'experience',
  'services',
  'education',
  'certifications',
  'projects',
  'contact',
]

export default function App() {
  const activeSection = useActiveSection(SECTIONS)
  const [introState, setIntroState] = useState('active') // 'active' | 'exiting' | 'done'

  useEffect(() => {
    const handleContactClick = (e) => {
      const link = e.target.closest('a[href="#contact"]')
      if (!link) return
      const target = document.getElementById('contact')
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
      window.history.replaceState(null, '', '#contact')
    }

    document.addEventListener('click', handleContactClick)
    return () => document.removeEventListener('click', handleContactClick)
  }, [])

  return (
    <div className={`app is-intro-${introState}`}>
      <div className="app-bg" aria-hidden="true">
        <div className="app-bg-grid" />
        <div className="app-bg-orb app-bg-orb-1" />
        <div className="app-bg-orb app-bg-orb-2" />
        <div className="app-bg-orb app-bg-orb-3" />
      </div>
      {introState !== 'done' && (
        <IntroLoader
          onExitStart={() => setIntroState('exiting')}
          onComplete={() => setIntroState('done')}
        />
      )}
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Services />
        <Education />
        <Certifications />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
