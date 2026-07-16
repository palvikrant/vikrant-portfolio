import './Education.css'

const EDUCATION = [
  {
    year: '2021 — 2025',
    title: 'B.Tech, Electronics & Communication Engineering',
    place: 'Inderprastha Engineering College, AKTU',
  },
  {
    year: '2019 — 2020',
    title: 'Class XII',
    place: 'Police Modern School, CBSE',
  },
  {
    year: '2017 — 2018',
    title: 'Class X',
    place: 'Police Modern School, CBSE',
  },
]

function Education() {
  return (
    <section id="education">
      <div className="container">
        <p className="eyebrow">03 — Education</p>
        <h2 className="section-heading">Academic background</h2>

        <div className="education__timeline">
          {EDUCATION.map((entry) => (
            <div className="education__item" key={entry.title}>
              <span className="education__year">{entry.year}</span>
              <div className="education__dot" />
              <div className="education__details">
                <h3>{entry.title}</h3>
                <p>{entry.place}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
