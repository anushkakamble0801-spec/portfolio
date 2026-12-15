import { useState } from 'react'
import './AboutUniverse.css'

const sections = {
  about: {
    title: 'About Me',
    subtitle: 'THE PERSON BEHIND THE CODE',
    description:
      'I am Anushka Kamble, an Artificial Intelligence and Data Science engineering student focused on machine learning, deep learning, and building intelligent applications.',
    details: [
      'Artificial Intelligence',
      'Data Science',
      'Practical problem solving',
    ],
  },

  education: {
    title: 'Education',
    subtitle: 'MY ACADEMIC JOURNEY',
    description:
      'Bachelor of Engineering in Artificial Intelligence and Data Science at the University of Mumbai.',
    details: [
      'University of Mumbai',
      '2023 – 2027',
      'CGPA: 8.00+',
    ],
  },

  projects: {
    title: 'Projects',
    subtitle: 'THINGS I HAVE BUILT',
    description:
      'I enjoy understanding how intelligent systems work by implementing concepts and developing practical projects.',
    details: [
      'nanoGPT — Transformer from scratch',
      'RAG System — Retrieval and semantic search',
      'Satellite Image Classification',
    ],
  },

  interests: {
    title: 'Interests',
    subtitle: 'WHAT I EXPLORE',
    description:
      'My technical interests lie in understanding modern AI architectures and exploring how machine learning can solve real-world problems.',
    details: [
      'Machine Learning',
      'Deep Learning',
      'Transformers and NLP',
      'Retrieval-Augmented Generation',
    ],
  },

  goals: {
    title: 'Goals',
    subtitle: 'WHERE I AM HEADED',
    description:
      'I aim to grow as an AI engineer, strengthen my understanding of intelligent systems, and eventually explore deep learning research.',
    details: [
      'AI Engineering',
      'Advanced Deep Learning',
      'Research and experimentation',
    ],
  },
}

const planets = [
  {
    id: 'education',
    name: 'Education',
    className: 'planet-mercury',
    label: '01',
  },
  {
    id: 'projects',
    name: 'Projects',
    className: 'planet-earth',
    label: '02',
  },
  {
    id: 'interests',
    name: 'Interests',
    className: 'planet-neptune',
    label: '03',
  },
  {
    id: 'goals',
    name: 'Goals',
    className: 'planet-mars',
    label: '04',
  },
]

export default function AboutUniverse() {
  const [active, setActive] = useState('about')
  const content = sections[active]

  return (
    <section className="section about-section universe-section" id="about">

      <div className="section-label">
        01 / THE UNIVERSE WITHIN
      </div>

      <div className="universe-heading">
        <h2>
          A little about
          <span> my universe.</span>
        </h2>

        <p>
          Explore the different parts of my journey through the planets.
        </p>
      </div>

      <div className="universe-layout">

        <div className="universe-stage">

          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />

          <button
            type="button"
            className="sun-button"
            onClick={() => setActive('about')}
            aria-label="About me"
            aria-pressed={active === 'about'}
          >
            <span className="sun-glow" />
            <span className="sun-core" />
            <span className="sun-label">ANUSHKA</span>
          </button>

          {planets.map((planet) => (
            <button
              type="button"
              key={planet.id}
              className={`planet-button ${planet.className} ${
                active === planet.id ? 'planet-active' : ''
              }`}
              onClick={() => setActive(planet.id)}
              aria-label={`Explore ${planet.name}`}
              aria-pressed={active === planet.id}
            >
              <span className="planet-sphere" />
              <span className="planet-label">
                <small>{planet.label}</small>
                {planet.name}
              </span>
            </button>
          ))}

          <span className="universe-caption">
            SELECT A PLANET TO EXPLORE
          </span>

        </div>

        <div className="universe-info" aria-live="polite">

          <div className="info-topline">
            <span className="info-dot" />
            {content.subtitle}
          </div>

          <h3 key={active} className="info-title">
            {content.title}
          </h3>

          <p className="info-description" key={`${active}-description`}>
            {content.description}
          </p>

          <div className="info-details">
            {content.details.map((detail, index) => (
              <div className="info-detail" key={detail}>
                <span>0{index + 1}</span>
                <p>{detail}</p>
              </div>
            ))}
          </div>

          <div className="info-footer">
            <span>ANUSHKA KAMBLE</span>
            <span>19°04' N · 72°52' E</span>
          </div>

        </div>

      </div>
    </section>
  )
}
