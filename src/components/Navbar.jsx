import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { navLinks } from '../data/content'
import { useTheme } from '../hooks/useTheme'
import { asset } from '../utils/asset'
import { APPLE_EASE, APPLE_SPRING, ScrollProgressBar } from './MotionPrimitives'

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleNav = () => setMenuOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo" onClick={handleNav}>
          <img src={asset('img/logo.png')} alt="AS logo" className="navbar__logo-img" />
          <span className="navbar__brand">
            Anirudh
            <small>Software Engineer</small>
          </span>
        </a>

        <nav className="navbar__desktop" aria-label="Primary">
          <ul>
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`navbar__link ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="navbar__active-pill"
                        transition={APPLE_SPRING}
                      />
                    )}
                    <span className="navbar__link-text">{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a href="#contact" className="btn btn--primary btn--sm navbar__cta">
            Contact
          </a>

          <motion.button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            whileTap={{ scale: 0.9 }}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.i
                key={theme}
                className={`bx ${theme === 'dark' ? 'bx-sun' : 'bx-moon'}`}
                aria-hidden="true"
                initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.2, ease: APPLE_EASE }}
              />
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            className={`navbar__toggle ${menuOpen ? 'is-open' : ''}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="navbar__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              className="navbar__sheet"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.32, ease: APPLE_EASE }}
            >
              <ul>
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href.slice(1)
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.04 * idx,
                        ease: APPLE_EASE,
                      }}
                    >
                      <a
                        href={link.href}
                        className={isActive ? 'is-active' : ''}
                        onClick={handleNav}
                      >
                        <span>{link.label}</span>
                        <i className="bx bx-chevron-right" aria-hidden="true" />
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
              <motion.div
                className="navbar__sheet-cta"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.3, ease: APPLE_EASE }}
              >
                <a
                  href="#contact"
                  className="btn btn--primary btn--full"
                  onClick={handleNav}
                >
                  Contact
                </a>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
