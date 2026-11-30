import { skills } from '../data/skills'
import './Skills.css'

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section__inner">
        <span className="eyebrow">Skills</span>
        <h2 className="section__title">The tools I build with.</h2>

        <div className="skills__grid">
          {skills.map((group) => (
            <div
              key={group.title}
              className={`skill ${group.featured ? 'skill--featured' : ''}`}
            >
              <h3>{group.title}</h3>
              {group.note && <p className="skill__note">{group.note}</p>}
              <ul className="skill__chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills