import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { profile } from '../data/content'
import { asset } from '../utils/asset'
import { APPLE_EASE } from './MotionPrimitives'

function RotatingWords({ words }) {
  const containerRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const wordEls = Array.from(root.querySelectorAll('.word'))
    wordEls.forEach((word, index) => {
      const letters = words[index].split('')
      word.textContent = ''
      letters.forEach((letter) => {
        const span = document.createElement('span')
        span.textContent = letter === ' ' ? '\u00a0' : letter
        span.className = 'letter'
        word.append(span)
      })
    })

    let currentWordIndex = 0
    wordEls[0].style.opacity = '1'
    setReady(true)

    const changeText = () => {
      const currentWord = wordEls[currentWordIndex]
      const nextIndex =
        currentWordIndex === wordEls.length - 1 ? 0 : currentWordIndex + 1
      const nextWord = wordEls[nextIndex]

      Array.from(currentWord.children).forEach((letter, i) => {
        setTimeout(() => {
          letter.className = 'letter out'
        }, i * 80)
      })

      nextWord.style.opacity = '1'
      Array.from(nextWord.children).forEach((letter, i) => {
        letter.className = 'letter behind'
        setTimeout(() => {
          letter.className = 'letter in'
        }, 340 + i * 80)
      })

      currentWordIndex = nextIndex
    }

    const interval = setInterval(changeText, 3000)
    return () => clearInterval(interval)
  }, [words])

  return (
    <div className={`change-text ${ready ? 'is-ready' : ''}`} ref={containerRef}>
      <h3>I&apos;m a&nbsp;</h3>
      <h3 className="change-text__words">
        {words.map((word) => (
          <span className="word" key={word}>
            {word}
          </span>
        ))}
      </h3>
    </div>
  )
}

export default function Hero({ introDone = true }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const visualY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 24])
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0])

  const animateState = introDone ? 'visible' : 'hidden'

  return (
    <section className="hero section" id="home" ref={sectionRef}>
      <div className="hero__backdrop" aria-hidden="true" />

      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          style={{ y: contentY }}
          initial="hidden"
          animate={animateState}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.05 },
            },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: APPLE_EASE },
              },
            }}
          >
            <span className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              {profile.availability}
            </span>
          </motion.div>

          <motion.p
            className="hero__greeting"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: APPLE_EASE },
              },
            }}
          >
            Hey there! I&apos;m
          </motion.p>

          <motion.h1
            className="hero__title"
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.75, ease: APPLE_EASE },
              },
            }}
          >
            <span>{profile.name}</span>
          </motion.h1>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: APPLE_EASE },
              },
            }}
          >
            <RotatingWords words={profile.roles} />
          </motion.div>

          <motion.p
            className="hero__lead"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.68, ease: APPLE_EASE },
              },
            }}
          >
            {profile.heroTagline}
          </motion.p>

          <motion.div
            className="hero__tags"
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.64, ease: APPLE_EASE },
              },
            }}
          >
            {profile.techTags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.div
            className="hero__actions"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.64, ease: APPLE_EASE },
              },
            }}
          >
            <a href="#projects" className="btn btn--primary btn--lg">
              <span>View My Work</span>
              <i className="bx bx-chevron-right" aria-hidden="true" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="btn btn--glass btn--lg"
            >
              <span>Resume</span>
              <i className="bx bx-link-external" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            className="hero__social"
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.62, ease: APPLE_EASE },
              },
            }}
          >
            <span className="hero__social-label">Follow me:</span>
            <div className="hero__social-links">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="icon-pill"
              >
                <i className="bx bxl-linkedin" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="icon-pill"
              >
                <i className="bx bxl-github" />
              </a>
              <a
                href={profile.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="icon-pill"
              >
                <i className="bx bxl-twitter" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="hero__visual" style={{ y: visualY }}>
          <div className="glowing-circle">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <div className="glowing-circle__image">
              <img src={asset('img/profile-image.png')} alt={profile.name} />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll-cue"
        style={{ opacity: scrollCueOpacity }}
        aria-label="Scroll to About section"
      >
        <span className="hero__scroll-mouse">
          <span className="hero__scroll-wheel" />
        </span>
        <span className="hero__scroll-text">Scroll to explore</span>
      </motion.a>
    </section>
  )
}
