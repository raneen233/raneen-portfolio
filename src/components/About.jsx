import './About.css'

const details = [
  { label: 'Studying', value: 'Software Engineering, MSA University' },
  { label: 'Graduation', value: '2027' },
  { label: 'Focus', value: 'React, responsive UI' },
  { label: 'Languages', value: 'Arabic (native), English (very good), German (good)' },
  { label: 'Based in', value: '6th of October City, Giza' },
]

function About() {
  return (
    <section id="about" className="section">
      <div className="section__inner">
        <span className="eyebrow">About</span>
        <h2 className="section__title">
          Software engineering student who ships complete features.
        </h2>

        <div className="about__grid">
          <div className="about__copy">
  <p>
    I study Software Engineering at MSA University and focus on the
    frontend: component-based React, clean semantic markup and layouts
    that hold up from phone to desktop.
  </p>
  <p>
    I completed the React Frontend Web Developer track run by the
    Ministry of Communications and Information Technology, and built
    React interfaces for an e-commerce store, an e-waste recycling
    platform and a beauty storefront.
  </p>
</div>
          <dl className="about__details">
            {details.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About