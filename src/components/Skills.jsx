import './Skills.css'

const SKILL_GROUPS = [
  {
    title: 'Cloud & Infrastructure',
    items: ['AWS', 'Linux', 'Networking'],
  },
  {
    title: 'Languages',
    items: ['Python', 'JavaScript'],
  },
  {
    title: 'Web Development',
    items: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    title: 'Databases',
    items: ['MySQL'],
  },
]

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <p className="eyebrow">02 — Skills</p>
        <h2 className="section-heading">What I work with</h2>

        <div className="skills__grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skills__card" key={group.title}>
              <h3 className="skills__card-title">{group.title}</h3>
              <ul className="skills__tags">
                {group.items.map((item) => (
                  <li key={item} className="skills__tag">
                    {item}
                  </li>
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
