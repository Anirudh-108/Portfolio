import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { asset } from '../utils/asset'

const TOTAL_DURATION_MS = 3100
const EXIT_DURATION_MS = 900

export default function IntroLoader({ onExitStart, onComplete }) {
  const [phase, setPhase] = useState('enter') // 'enter' | 'exit'
  const [progress, setProgress] = useState(0)
  const [morphStyle, setMorphStyle] = useState({})
  const hasFinishedRef = useRef(false)
  const logoRef = useRef(null)

  const [firstName, ...restName] = profile.name.split(' ')
  const lastName = restName.join(' ')

  const triggerExit = () => {
    if (hasFinishedRef.current) return
    hasFinishedRef.current = true
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

    // Measure exact distance from intro logo to navbar logo for seamless morph
    const introLogoEl = logoRef.current
    const navLogoEl = document.querySelector('.navbar__logo-img')
    if (introLogoEl && navLogoEl) {
      const from = introLogoEl.getBoundingClientRect()
      const to = navLogoEl.getBoundingClientRect()
      const fromCx = from.left + from.width / 2
      const fromCy = from.top + from.height / 2
      const toCx = to.left + to.width / 2
      const toCy = to.top + to.height / 2
      const dx = toCx - fromCx
      const dy = toCy - fromCy
      const scale = from.width > 0 ? to.width / from.width : 1
      setMorphStyle({
        '--morph-x': `${dx}px`,
        '--morph-y': `${dy}px`,
        '--morph-scale': scale,
      })
    }

    setPhase('exit')
    onExitStart?.()
    window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      onComplete?.()
    }, EXIT_DURATION_MS)
  }

  useEffect(() => {
    // Ensure page starts at the top and lock scroll while intro is active
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Respect reduced motion
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const duration = prefersReduced ? 900 : TOTAL_DURATION_MS

    // Smooth progress counter 0 -> 100
    const startTime = performance.now()
    let rafId = 0
    const tick = (now) => {
      const elapsed = now - startTime
      const ratio = Math.min(elapsed / (duration - 350), 1)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - ratio, 3)
      setProgress(Math.round(eased * 100))
      if (ratio < 1 && !hasFinishedRef.current) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)

    const exitTimer = window.setTimeout(() => {
      triggerExit()
    }, duration)

    return () => {
      document.body.style.overflow = prevOverflow
      cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className={`intro-loader ${phase === 'exit' ? 'is-exiting' : ''}`}
      role="status"
      aria-label={`Loading ${profile.name} portfolio`}
    >
      {/* Ambient background layers */}
      <div className="intro-grid" aria-hidden="true" />
      <div className="intro-orb intro-orb-1" aria-hidden="true" />
      <div className="intro-orb intro-orb-2" aria-hidden="true" />

      {/* Top bar controls */}
      <div className="intro-top-bar">
        <button
          type="button"
          className="intro-pill intro-skip"
          onClick={triggerExit}
        >
          <span>Skip</span>
          <i className="bx bx-right-arrow-alt" />
        </button>
      </div>

      {/* Center showcase */}
      <div className="intro-stage">
        {/* Logo Emblem */}
        <div className="intro-emblem" style={morphStyle} aria-hidden="true">
          <div className="intro-emblem-ring" />
          <div className="intro-emblem-ring intro-emblem-ring-outer" />
          <img
            ref={logoRef}
            src={asset('img/logo.png')}
            alt=""
            className="intro-emblem-logo"
          />
        </div>

        {/* Animated Name */}
        <div className="intro-name-wrap">
          <h1 className="intro-name">
            <span className="intro-name-row">
              {firstName.split('').map((char, i) => (
                <span
                  key={`f-${i}`}
                  className="intro-char"
                  style={{ '--char-i': i }}
                >
                  {char}
                </span>
              ))}
            </span>
            {lastName && (
              <span className="intro-name-row intro-name-accent">
                {lastName.split('').map((char, i) => (
                  <span
                    key={`l-${i}`}
                    className="intro-char"
                    style={{ '--char-i': firstName.length + i + 1 }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            )}
          </h1>
        </div>

        {/* Expanding gradient divider */}
        <div className="intro-divider" aria-hidden="true" />

        {/* Designation */}
        <div className="intro-designation">
          <span className="intro-designation-bracket">&lt;</span>
          <span className="intro-designation-text">{profile.title}</span>
          <span className="intro-designation-cursor" aria-hidden="true" />
          <span className="intro-designation-bracket">/&gt;</span>
        </div>

        {/* Progress bar */}
        <div className="intro-progress-wrap">
          <div className="intro-progress-track">
            <div
              className="intro-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="intro-progress-meta">
            <span className="intro-status-dot" />
            <span>Initializing Portfolio</span>
            <span className="intro-progress-pct">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
