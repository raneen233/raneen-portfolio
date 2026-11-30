import { experience } from '../data/experience'
import './Experience.css'

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section__inner">
        <span className="eyebrow">Experience</span>
        <h2 className="section__title">Training and programs.</h2>

        <ul className="timeline">
          {experience.map((item) => (
            <li key={item.role}>
              <span className="timeline__period">{item.period}</span>
              <div>
                <h3>{item.role}</h3>
                <p className="timeline__org">{item.org}</p>
                <ul className="timeline__points">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Experience