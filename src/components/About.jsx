import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { profile } from '../data/content'
import {
  APPLE_EASE,
  CountUpMetric,
  Reveal,
  SectionHeader,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives'

const coreStrengths = [
  {
    index: '01',
    icon: 'bx-code-alt',
    title: 'Full Stack',
    subtitle: 'End-to-end architecture from APIs to responsive UIs.',
    tags: ['Java', 'Node.js', 'React'],
  },
  {
    index: '02',
    icon: 'bx-rocket',
    title: 'Fast Delivery',
    subtitle: 'Clean, maintainable systems engineered for production speed.',
    tags: ['CI/CD', 'Clean Code', 'Scalable'],
  },
  {
    index: '03',
    icon: 'bx-chip',
    title: 'GenAI Ready',
    subtitle: 'Autonomous workflows, retrieval pipelines, and LLM orchestration.',
    tags: ['RAG', 'LLMs', 'Agents'],
  },
]

function SkillBar({ name, percent, index, inView }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__meta">
        <span>{name}</span>
        <span className="skill-bar__pct">{percent}%</span>
      </div>
      <div className="skill-bar__track">
        <motion.div
          className="skill-bar__fill"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: percent / 100 } : { scaleX: 0 }}
          transition={{
            duration: 1.05,
            delay: 0.1 + index * 0.08,
            ease: APPLE_EASE,
          }}
        />
      </div>
    </div>
  )
}

export default function About() {
  const skillsRef = useRef(null)
  const skillsInView = useInView(skillsRef, { once: true, amount: 0.25 })

  return (
    <section className="about section section--tinted" id="about">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Engineered for scale. Built with craft."
          subtitle="Backend-focused software engineer delivering scalable enterprise applications, cloud systems, and agentic AI workflows."
        />

        <div className="bento-grid">
          {/* Primary Narrative Tile */}
          <Reveal className="bento-span-7">
            <SpotlightCard className="bento-card bento-card--story">
              <div className="bento-card__eyebrow">Overview</div>
              <h3 className="bento-card__heading">
                I&apos;m {profile.name}, a{' '}
                <span className="text-accent">Software Engineer</span>
              </h3>
              <p className="bento-card__text">{profile.aboutIntro}</p>
              <p className="bento-card__text">{profile.aboutBody}</p>

              <div className="bento-card__actions">
                <a href="#contact" className="btn btn--primary">
                  <span>Hire Me</span>
                  <i className="bx bx-chevron-right" aria-hidden="true" />
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--glass"
                >
                  <span>Download Resume</span>
                  <i className="bx bx-download" aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* macOS Code Window Tile */}
          <Reveal className="bento-span-5" delay={0.1}>
            <SpotlightCard className="bento-card bento-card--code">
              <div className="macos-window">
                <div className="macos-window__bar">
                  <div className="macos-window__dots" aria-hidden="true">
                    <span className="dot dot--red" />
                    <span className="dot dot--yellow" />
                    <span className="dot dot--green" />
                  </div>
                  <span className="macos-window__title">developer.js</span>
                </div>
                <pre className="macos-window__body">
                  <code>{`const developer = {
  name: "${profile.firstName}",
  role: "${profile.title}",
  location: "${profile.location}",
  skills: [
    "Java", "Spring Boot",
    "Agentic AI", "Azure"
  ],
  passion: Infinity
};`}</code>
                </pre>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Coding Stats Row — Apple Spec Callout Cards */}
          <StaggerGroup className="bento-span-12 bento-stats-row" stagger={0.08}>
            {profile.codingStats.map((stat) => (
              <StaggerItem key={stat.platform}>
                <SpotlightCard className="bento-card bento-card--stat">
                  <div className="bento-stat__header">
                    <span className="bento-stat__platform">{stat.platform}</span>
                    <span className="bento-stat__icon" aria-hidden="true">
                      <i className={`bx ${stat.icon}`} />
                    </span>
                  </div>
                  <div className="bento-stat__value">
                    <CountUpMetric value={stat.value} />
                  </div>
                  <p className="bento-stat__label">{stat.label}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Skill Proficiency Tile */}
          <Reveal className="bento-span-7" delay={0.08}>
            <SpotlightCard className="bento-card bento-card--skills">
              <div ref={skillsRef}>
                <div className="bento-card__eyebrow">Technical Proficiency</div>
                <h3 className="bento-card__subheading">Core Capabilities</h3>
                <div className="skill-bars">
                  {profile.skillBars.map((skill, idx) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      percent={skill.percent}
                      index={idx}
                      inView={skillsInView}
                    />
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Core Strengths Column — Apple Feature Highlight Cards */}
          <StaggerGroup className="bento-span-5 bento-strengths-col" stagger={0.08}>
            {coreStrengths.map((item) => (
              <StaggerItem key={item.title}>
                <SpotlightCard className="bento-card bento-card--strength">
                  <div className="bento-strength__top">
                    <div className="bento-strength__head">
                      <div className="bento-strength__icon" aria-hidden="true">
                        <i className={`bx ${item.icon}`} />
                      </div>
                      <strong>{item.title}</strong>
                    </div>
                    <span className="bento-strength__index">{item.index}</span>
                  </div>
                  <p className="bento-strength__desc">{item.subtitle}</p>
                  <div className="bento-strength__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  )
}
