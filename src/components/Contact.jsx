import './Contact.css'

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/palvikrant' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vikrant-pal-1b9055316/' },
]

function Contact() {
  return (
    <section id="contact">
      <div className="container contact__inner">
        <p className="eyebrow">05 — Contact</p>
        <h2 className="section-heading">Let's work together</h2>

        <p className="contact__text">
          I'm currently open to opportunities as a MERN Stack developer. Feel free to reach out — I usually
          reply within a day.
        </p>

        <div className="contact__details">
          <a href="mailto:vikrantgadariya303@gmail.com" className="contact__item">
            <span className="contact__label">Email</span>
            <span className="contact__value">vikrantgadariya303@gmail.com</span>
          </a>
          <a href="tel:+91-8130454977" className="contact__item">
            <span className="contact__label">Phone</span>
            <span className="contact__value">+91-8130454977</span>
          </a>
        </div>

        <div className="contact__social">
          {SOCIAL_LINKS.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="btn btn-ghost">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
