import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { experience } from '../data/content'
import {
  APPLE_EASE,
  Reveal,
  SpotlightCard,
} from './MotionPrimitives'

export default function Experience() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 65%'],
  })
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="story-split">
          <div className="story-split__sticky">
            <Reveal>
              <p className="eyebrow">Career</p>
              <h2 className="section-title">Work Experience</h2>
              <p className="section-sub">
                Building reliable backend systems, cloud workflows, and agentic AI solutions at
                Hexaware Technologies.
              </p>

              <div className="story-metrics">
                <div className="story-metric">
                  <strong>40%</strong>
                  <span>Performance Gain</span>
                </div>
                <div className="story-metric">
                  <strong>30%</strong>
                  <span>Automation Boost</span>
                </div>
                <div className="story-metric">
                  <strong>30+</strong>
                  <span>Critical Fixes</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="experience__timeline" ref={timelineRef}>
            <div className="experience__rail" aria-hidden="true">
              <motion.div
                className="experience__rail-fill"
                style={{ scaleY: lineScaleY }}
              />
            </div>

            {experience.map((job, idx) => (
              <motion.div
                key={`${job.role}-${job.period}`}
                className="exp-item"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.72,
                  delay: idx * 0.06,
                  ease: APPLE_EASE,
                }}
              >
                <div className="exp-item__dot" aria-hidden="true">
                  <span />
                </div>

                <SpotlightCard as="article" className="exp-card">
                  <div className="exp-card__top">
                    <div>
                      <p className="exp-card__company">{job.company}</p>
                      <h3 className="exp-card__role">{job.role}</h3>
                    </div>
                    <div className="exp-card__meta">
                      <span className="pill-badge">{job.period}</span>
                      <span className="exp-card__location">
                        <i className="bx bx-map-pin" aria-hidden="true" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <ul className="exp-card__list">
                    {job.points.map((point) => (
                      <li key={point}>
                        <i className="bx bx-check" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
