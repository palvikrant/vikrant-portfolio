import './Projects.css'


const PROJECTS = [
  {
    title: 'Front-end Website - Velmora',
    description:
      'A responsive product website for a flavored makhana brand, allowing users to explore products, learn about the brand, and connect through an intuitive shopping experience..',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://playful-salmiakki-57ecfcfrontend.netlify.app/',
    codeUrl: 'https://github.com/palvikrant/Velmora',
  },
  {
    title: 'Portfolio Website',
    description:
      'A modern and responsive personal portfolio website to showcase my technical skills, projects, resume, and contact information.',
    tech: ['React', 'Vite' , 'CSS'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Cloud Deployment Dashboard',
    description:
      'A dashboard to monitor and manage AWS EC2 instances — start/stop instances, view live resource usage, and track basic cost estimates.',
    tech: ['React', 'Node.js', 'AWS SDK', 'MongoDB'],
    liveUrl: '#',
    codeUrl: '#',
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <p className="eyebrow">04 — Projects</p>
        <h2 className="section-heading">Selected work</h2>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <article className="project-card" key={project.title}>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>

              <ul className="project-card__tech">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div className="project-card__links">
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live demo →
                </a>
                <a href={project.codeUrl} target="_blank" rel="noreferrer">
                  Source code →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
