import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'

export const APPLE_EASE = [0.22, 1, 0.36, 1]
export const APPLE_SPRING = { stiffness: 380, damping: 32, mass: 0.8 }
export const VIEWPORT_CONFIG = { once: true, amount: 0.14 }

/**
 * Hairline scroll progress bar pinned to the bottom of the frosted navbar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}

/**
 * Apple-style smooth reveal container (fade + gentle vertical rise).
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  scale = 1,
  duration = 0.72,
  as = 'div',
  ...rest
}) {
  const Component = motion[as] || motion.div

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: APPLE_EASE }}
      {...rest}
    >
      {children}
    </Component>
  )
}

/**
 * Masked editorial headline reveal inspired by Apple keynote typography.
 */
export function TextReveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
}) {
  const Component = motion[as] || motion.div

  return (
    <span className={`text-reveal-mask ${className}`}>
      <Component
        className="text-reveal-inner"
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.82, delay, ease: APPLE_EASE }}
      >
        {children}
      </Component>
    </span>
  )
}

/**
 * Coordinated stagger parent & child for cards, lists, and grids.
 */
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.075,
  delayChildren = 0.05,
  as = 'div',
  ...rest
}) {
  const Component = motion[as] || motion.div

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      {...rest}
    >
      {children}
    </Component>
  )
}

export function StaggerItem({
  children,
  className = '',
  y = 26,
  as = 'div',
  ...rest
}) {
  const Component = motion[as] || motion.div

  return (
    <Component
      className={className}
      variants={{
        hidden: { opacity: 0, y, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.68, ease: APPLE_EASE },
        },
      }}
      {...rest}
    >
      {children}
    </Component>
  )
}

/**
 * Subtle scroll-linked parallax wrapper using GPU transform only.
 */
export function ParallaxLayer({
  children,
  className = '',
  offset = 36,
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Apple-style elevated card with subtle pointer-tracking radial specular light.
 */
export function SpotlightCard({
  children,
  className = '',
  as = 'div',
  onClick,
  ...rest
}) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  const Component = as

  return (
    <Component
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      {...rest}
    >
      {children}
    </Component>
  )
}

/**
 * Smooth animated count-up metric for coding stats (e.g. "300+" -> counts 0..300+).
 */
export function CountUpMetric({ value, duration = 1200 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const match = String(value).match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : null
  const suffix = match ? match[2] : ''
  const [display, setDisplay] = useState(target !== null ? `0${suffix}` : value)

  useEffect(() => {
    if (!inView || target === null) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplay(value)
      return
    }

    let rafId = 0
    const start = performance.now()
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * target)
      setDisplay(`${current}${suffix}`)
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, target, suffix, value, duration])

  return <span ref={ref}>{display}</span>
}

/**
 * Standardized Apple section header with eyebrow, display title, and subtitle.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  return (
    <Reveal className={`section-head section-head--${align} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </Reveal>
  )
}
