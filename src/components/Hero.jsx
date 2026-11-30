import photo from '../assets/photo.jpg'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__text">
          <span className="hero__eyebrow">Frontend Developer</span>
          <h1>
            Raneen
            <span> Abdelfattah</span>
          </h1>
          <p className="hero__lede">
            I build responsive React interfaces, connect them to Node.js and
            MongoDB backends, and document the work so a team can pick it up.
          </p><p className="hero__lede">
  I build responsive, component-based React interfaces with clean
  semantic markup, and I care about how they look and feel on every screen.
</p>
          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">See my projects</a>
            <a href="#contact" className="btn">Get in touch</a>
          </div>
          <ul className="hero__facts">
            <li>Final year, MSA University</li>
            <li>Graduating 2027</li>
            <li>Giza, Egypt</li>
          </ul>
        </div>

        <div className="hero__photo">
          <img src={photo} alt="Portrait of Raneen Abdelfattah" />
        </div>
      </div>
    </section>
  )
}

export default Hero