import { services } from '../data/content'
import {
  SectionHeader,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives'

export default function Services() {
  return (
    <section className="services section section--tinted" id="services">
      <div className="container">
        <SectionHeader
          eyebrow="Capabilities"
          title="What I Offer"
          subtitle="Full-stack engineering, cloud architecture, and AI-powered systems tailored for modern products."
        />

        <StaggerGroup className="services__grid" stagger={0.07}>
          {services.map((service, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0')
            return (
              <StaggerItem key={service.title}>
                <SpotlightCard as="article" className="service-card">
                  <div className="service-card__top">
                    <div className="service-card__icon" aria-hidden="true">
                      <i className={`bx ${service.icon}`} />
                    </div>
                    <span className="service-card__index">{indexLabel}</span>
                  </div>

                  <div className="service-card__body">
                    <h3 className="service-card__title">{service.title}</h3>
                    <p className="service-card__desc">{service.description}</p>
                  </div>

                  <div className="service-card__tags">
                    {service.points.map((point) => (
                      <span key={point} className="tag-pill">
                        {point}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
      </div>
    </section>
  )
}
