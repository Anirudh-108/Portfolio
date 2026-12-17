import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { profile } from '../data/content'
import { asset } from '../utils/asset'
import { APPLE_EASE } from './MotionPrimitives'

const TOTAL_DURATION_MS = 1900
const EXIT_DURATION_MS = 680

export default function IntroLoader({ onExitStart, onComplete }) {
  const [phase, setPhase] = useState('enter') // 'enter' | 'exit'
  const [progress, setProgress] = useState(0)
  const hasFinishedRef = useRef(false)

  const triggerExit = () => {
    if (hasFinishedRef.current) return
    hasFinishedRef.current = true
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    setPhase('exit')
    onExitStart?.()
    window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      onComplete?.()
    }, EXIT_DURATION_MS)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const duration = prefersReduced ? 550 : TOTAL_DURATION_MS
    const startTime = performance.now()
    let rafId = 0

    const tick = (now) => {
      const elapsed = now - startTime
      const ratio = Math.min(elapsed / Math.max(duration - 220, 200), 1)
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
    <motion.div
      className={`intro-loader ${phase === 'exit' ? 'is-exiting' : ''}`}
      role="status"
      aria-label={`Loading ${profile.name} portfolio`}
      initial={{ opacity: 1 }}
      animate={
        phase === 'exit'
          ? { opacity: 0, scale: 1.03, filter: 'blur(8px)' }
          : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      transition={{ duration: EXIT_DURATION_MS / 1000, ease: APPLE_EASE }}
    >
      <div className="intro-loader__glow" aria-hidden="true" />

      <div className="intro-loader__top">
        <button
          type="button"
          className="intro-loader__skip"
          onClick={triggerExit}
        >
          <span>Skip</span>
          <i className="bx bx-chevron-right" aria-hidden="true" />
        </button>
      </div>

      <div className="intro-loader__stage">
        <motion.div
          className="intro-loader__emblem"
          initial={{ opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: APPLE_EASE }}
        >
          <div className="intro-loader__ring" aria-hidden="true" />
          <div className="intro-loader__ring intro-loader__ring--outer" aria-hidden="true" />
          <img
            src={asset('img/logo.png')}
            alt=""
            className="intro-loader__logo"
          />
        </motion.div>

        <motion.h1
          className="intro-loader__name"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.18, ease: APPLE_EASE }}
        >
          {profile.name}
        </motion.h1>

        <motion.p
          className="intro-loader__role"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: APPLE_EASE }}
        >
          {profile.title}
        </motion.p>

        <motion.div
          className="intro-loader__bar-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.38 }}
        >
          <div className="intro-loader__bar-track">
            <div
              className="intro-loader__bar-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="intro-loader__pct">{progress}%</span>
        </motion.div>
      </div>
    </motion.div>
  )
}
