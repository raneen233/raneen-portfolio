import './Contact.css'

const contacts = [
  {
    label: 'Email',
    value: 'raneenabdelfattah1@gmail.com',
    href: 'mailto:raneenabdelfattah1@gmail.com',
  },
  {
    label: 'Phone',
    value: '+201553906090',
    href: 'tel:+201553906090',
  },
  {
    label: 'GitHub',
    value: 'github.com/raneen233',
    href: 'https://github.com/raneen233',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/raneen-abdelfattah5110',
    href: 'https://www.linkedin.com/in/raneen-abdelfattah5110',
  },
]

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section__inner">
        <div className="contact">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="section__title">Let's build something.</h2>
          
          </div>

          <ul className="contact__list">
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span className="contact__label">{c.label}</span>
                  <span className="contact__value">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Contact