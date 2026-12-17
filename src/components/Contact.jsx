import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '../data/content'
import {
  APPLE_EASE,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives'

const initial = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)
  const [copiedKey, setCopiedKey] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`
    )
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject || 'Portfolio inquiry'
    )}&body=${body}`
    setSent(true)
    setForm(initial)
  }

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section className="contact section section--tinted" id="contact">
      <div className="container">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let’s build something remarkable."
          subtitle="Have a project, role, or collaboration in mind? Reach out directly or drop a message below."
        />

        <div className="contact__grid">
          <Reveal className="contact__info-wrap">
            <SpotlightCard className="contact__panel">
              <h3 className="contact__heading">Direct Channels</h3>
              <p className="contact__intro">
                I&apos;m always open to discussing backend architecture, AI engineering, or new
                opportunities. Expect a prompt, thoughtful reply.
              </p>

              <ul className="contact__list">
                <li className="contact__item">
                  <div className="contact__icon">
                    <i className="bx bx-envelope" aria-hidden="true" />
                  </div>
                  <div className="contact__item-body">
                    <span>Email</span>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyValue('email', profile.email)}
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    <i
                      className={`bx ${copiedKey === 'email' ? 'bx-check' : 'bx-copy'}`}
                      aria-hidden="true"
                    />
                  </button>
                </li>

                <li className="contact__item">
                  <div className="contact__icon">
                    <i className="bx bx-phone" aria-hidden="true" />
                  </div>
                  <div className="contact__item-body">
                    <span>Phone</span>
                    <a href={`tel:${profile.phone}`}>{profile.phone}</a>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyValue('phone', profile.phone)}
                    aria-label="Copy phone number"
                    title="Copy phone"
                  >
                    <i
                      className={`bx ${copiedKey === 'phone' ? 'bx-check' : 'bx-copy'}`}
                      aria-hidden="true"
                    />
                  </button>
                </li>

                <li className="contact__item">
                  <div className="contact__icon">
                    <i className="bx bx-map" aria-hidden="true" />
                  </div>
                  <div className="contact__item-body">
                    <span>Location</span>
                    <p>{profile.location}</p>
                  </div>
                </li>

                <li className="contact__item">
                  <div className="contact__icon">
                    <i className="bx bxl-linkedin" aria-hidden="true" />
                  </div>
                  <div className="contact__item-body">
                    <span>LinkedIn</span>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      {profile.linkedinLabel}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="contact__social">
                <span>Follow on social</span>
                <div className="contact__social-links">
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
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightCard className="contact__panel">
              <form className="contact__form" onSubmit={onSubmit}>
                <div className="contact__row">
                  <div className="field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Jane Appleseed"
                      value={form.name}
                      onChange={onChange}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={onChange}
                      required
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project inquiry or opportunity"
                    value={form.subject}
                    onChange={onChange}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about what you’re building…"
                    value={form.message}
                    onChange={onChange}
                    required
                  />
                </div>

                <div className="contact__submit-row">
                  <button type="submit" className="btn btn--primary btn--lg">
                    <span>Send Message</span>
                    <i className="bx bx-send" aria-hidden="true" />
                  </button>

                  <AnimatePresence>
                    {sent && (
                      <motion.p
                        className="contact__note"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: APPLE_EASE }}
                      >
                        <i className="bx bx-check-circle" aria-hidden="true" />
                        Opening your email client…
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
