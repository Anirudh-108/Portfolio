import { navLinks, profile } from '../data/content'
import { asset } from '../utils/asset'
import { Reveal } from './MotionPrimitives'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <Reveal>
          <div className="footer__grid">
            <div className="footer__brand">
              <a href="#home" className="navbar__logo">
                <img
                  src={asset('img/logo.png')}
                  alt="AS logo"
                  className="navbar__logo-img"
                />
                <span className="navbar__brand">
                  Anirudh
                  <small>Software Engineer</small>
                </span>
              </a>
              <p className="footer__desc">
                Designing and engineering resilient backend systems, cloud-native workflows, and
                intelligent digital experiences.
              </p>
            </div>

            <div className="footer__col">
              <h4>Explore</h4>
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h4>Capabilities</h4>
              <ul>
                <li>Backend Engineering</li>
                <li>Microservices &amp; Kafka</li>
                <li>Cloud &amp; DevOps (Azure)</li>
                <li>Agentic AI &amp; RAG</li>
                <li>Frontend Engineering</li>
              </ul>
            </div>

            <div className="footer__col">
              <h4>Connect</h4>
              <ul>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={profile.leetcode} target="_blank" rel="noreferrer">
                    LeetCode
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`}>Email</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <p>
              Copyright © {year} {profile.name}. All rights reserved.
            </p>
            <a href="#home" className="footer__top" aria-label="Back to top">
              <span>Back to top</span>
              <i className="bx bx-up-arrow-alt" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
