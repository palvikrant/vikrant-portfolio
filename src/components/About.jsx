import './About.css'

function About() {
  return (
    <section id="about">
      <div className="container about__inner">
        <div>
          <p className="eyebrow">01 — About</p>
          <h2 className="section-heading">A bit about me</h2>
        </div>

        <div className="about__content">
          <p>
            I'm Vikrant Pal, a 2025 B.Tech graduate in Electronics &amp; Communication Engineering. Over the
            course of my degree I built a strong, hands-on foundation across cloud infrastructure, networking
            fundamentals, and full-stack web development.
          </p>
          <p>
            I enjoy working close to the system — whether that's configuring a Linux server, understanding how
            packets move across a network, or wiring up a MERN application end-to-end. I'm comfortable with{' '}
            <strong>AWS Services</strong>, <strong>Linux</strong>, <strong>Networking</strong>, <strong>Python</strong>, 
            <strong> MERN stack</strong> (MongoDB, Express.js, React.js, Node.js), and <strong>MySQL</strong>,
            I'm always looking to go deeper into cloud and backend engineering.
          </p>

          <div className="about__facts">
            <div className="about__fact">
              <span className="about__fact-label">Graduation</span>
              <span className="about__fact-value">2025</span>
            </div>
            <div className="about__fact">
              <span className="about__fact-label">Degree</span>
              <span className="about__fact-value">B.Tech, ECE</span>
            </div>
            <div className="about__fact">
              <span className="about__fact-label">Based in</span>
              <span className="about__fact-value">Noida, Uttar Pradesh</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
