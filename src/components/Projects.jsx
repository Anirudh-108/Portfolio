import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { projectFilters, projects } from '../data/content'
import {
  APPLE_EASE,
  APPLE_SPRING,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives'

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  useEffect(() => {
    if (!selectedProject) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Production-grade microservices, RAG assistants, and interactive applications crafted with precision."
        />

        <Reveal delay={0.08} className="segmented-wrap">
          <div
            className="segmented-control"
            role="tablist"
            aria-label="Project filters"
          >
            {projectFilters.map((item) => {
              const isActive = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`segmented-control__btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setFilter(item.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="segmented-control__pill"
                      transition={APPLE_SPRING}
                    />
                  )}
                  <span className="segmented-control__label">{item.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <motion.div layout className="projects__grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: APPLE_EASE,
                }}
              >
                <SpotlightCard as="article" className="project-card">
                  <div
                    className="project-card__media"
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Quick look ${project.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedProject(project)
                      }
                    }}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="project-card__img"
                    />
                    <div className="project-card__scrim" aria-hidden="true" />
                    <div className="project-card__tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="project-card__quicklook">
                      <i className="bx bx-expand-alt" aria-hidden="true" />
                      Quick Look
                    </span>
                  </div>

                  <div className="project-card__body">
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__desc">{project.description}</p>

                    <div className="project-card__footer">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="apple-link"
                      >
                        <span>View Project</span>
                        <i className="bx bx-chevron-right" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        className="project-card__detail-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Apple-style Quick Look Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-sheet"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.36, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-sheet__close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <i className="bx bx-x" aria-hidden="true" />
              </button>

              <div className="modal-sheet__media">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>

              <div className="modal-sheet__content">
                <div className="modal-sheet__tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 id="project-modal-title" className="modal-sheet__title">
                  {selectedProject.title}
                </h3>
                <p className="modal-sheet__desc">{selectedProject.description}</p>

                <div className="modal-sheet__actions">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary"
                  >
                    <span>Open Project</span>
                    <i className="bx bx-link-external" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="btn btn--glass"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
