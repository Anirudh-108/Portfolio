import { certifications } from '../data/content'
import {
  SectionHeader,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives'

export default function Certifications() {
  return (
    <section className="certifications section section--tinted" id="certifications">
      <div className="container">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Industry-recognized credentials spanning Agentic AI, cloud platforms, and core computer science."
        />

        <StaggerGroup className="certifications__grid" stagger={0.055}>
          {certifications.map((item) => (
            <StaggerItem key={item.title}>
              <SpotlightCard as="article" className="cert-card">
                <div className="cert-card__top">
                  <div className="cert-card__icon">
                    <i className={`bx ${item.icon}`} aria-hidden="true" />
                  </div>
                  <span className="cert-card__validity">{item.validity}</span>
                </div>

                <h3 className="cert-card__title">{item.title}</h3>
                <p className="cert-card__issuer">{item.issuer}</p>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="apple-link cert-card__link"
                >
                  <span>View Certificate</span>
                  <i className="bx bx-chevron-right" aria-hidden="true" />
                </a>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
