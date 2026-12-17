import { education } from '../data/content'
import {
  SectionHeader,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives'

function parseResult(result) {
  const parts = String(result).trim().split(/\s+/)
  if (parts.length >= 2) {
    return { label: parts[0], value: parts.slice(1).join(' ') }
  }
  return { label: 'Result', value: result }
}

export default function Education() {
  return (
    <section className="education section" id="education">
      <div className="container">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education"
          subtitle="A strong computer science and engineering foundation supporting continuous growth."
        />

        <StaggerGroup className="education__grid" stagger={0.09}>
          {education.map((item, idx) => {
            const { label, value } = parseResult(item.result)
            const indexLabel = String(idx + 1).padStart(2, '0')
            return (
              <StaggerItem key={item.title}>
                <SpotlightCard as="article" className="edu-card">
                  <div className="edu-card__head">
                    <div className="edu-card__icon" aria-hidden="true">
                      <i className={`bx ${item.icon}`} />
                    </div>
                    <div className="edu-card__meta">
                      <span className="pill-badge">{item.period}</span>
                      <span className="edu-card__index">{indexLabel}</span>
                    </div>
                  </div>

                  <div className="edu-card__body">
                    <h3 className="edu-card__title">{item.title}</h3>
                    <p className="edu-card__school">
                      <i className="bx bx-buildings" aria-hidden="true" />
                      <span>{item.school}</span>
                    </p>
                  </div>

                  <div className="edu-card__footer">
                    <span className="edu-card__result-label">{label}</span>
                    <span className="edu-card__result-value">{value}</span>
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
