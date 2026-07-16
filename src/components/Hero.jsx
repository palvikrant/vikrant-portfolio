import { useEffect, useState } from 'react'
import './Hero.css'

const ROLE_STRINGS = ['Software Developer', 'MERN Stack Developer', 'Cloud & Linux Enthusiast']

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = ROLE_STRINGS[roleIndex]
    const speed = isDeleting ? 40 : 90

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, displayText.length + 1)
        setDisplayText(next)
        if (next === currentRole) {
          setTimeout(() => setIsDeleting(true), 1400)
        }
      } else {
        const next = currentRole.slice(0, displayText.length - 1)
        setDisplayText(next)
        if (next === '') {
          setIsDeleting(false)
          setRoleIndex((i) => (i + 1) % ROLE_STRINGS.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <p className="eyebrow">Hello, I'm</p>

        <h1 className="hero__name">Vikrant Pal</h1>

        <p className="hero__role">
          <span className="hero__role-prefix">{'>'}</span> {displayText}
          <span className="hero__cursor">|</span>
        </p>

        <p className="hero__bio">
          B.Tech (ECE) graduate, 2025 — building with a solid foundation in{' '}
          <span className="hero__highlight"> MERN stack</span>, <span className="hero__highlight">Linux</span>,{' '}
          <span className="hero__highlight">Networking</span>, <span className="hero__highlight">Python </span> 
          and <span className="hero__highlight">AWS Cloud Services</span>.
        </p>

        <div className="hero__actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
