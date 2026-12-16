
import { useState } from 'react'
import './AboutUniverse.css'

const sections = {
  about: {
    title: 'About Me',
    subtitle: 'THE PERSON BEHIND THE SYSTEMS',
    description:
      "I'm an Artificial Intelligence and Data Science engineering student interested in understanding how intelligent systems work — from the underlying mathematics and architectures to their practical implementation. I enjoy breaking complex problems into smaller pieces, analysing how they work, and building solutions through experimentation.",
    details: [
      'AI & Data Science Engineering',
      'Problem-solving through implementation',
      'Learning by building',
    ],
  },

  education: {
    title: 'Education',
    subtitle: 'MY ACADEMIC FOUNDATION',
    description:
      'Pursuing a Bachelor of Engineering in Artificial Intelligence and Data Science at the University of Mumbai, with a focus on building strong foundations in computing and intelligent systems.',
    details: [
      'University of Mumbai',
      'Bachelor of Engineering',
      '2023 – 2027 · CGPA: 8.00+',
    ],
  },

  projects: {
    title: 'Projects',
    subtitle: 'IDEAS TURNED INTO IMPLEMENTATIONS',
    description:
      'I learn by building. My projects explore how machine learning and modern AI architectures work, with an emphasis on understanding the concepts behind each implementation.',
    details: [
      'nanoGPT — Character-level GPT built from scratch',
      'nanoGPT-v2 — Full-stack GPT application',
      'RAG System — Semantic search and document chunking',
      'Satellite Image Classification — Deep learning',
    ],
  },

  interests: {
    title: 'Interests',
    subtitle: 'AREAS I LIKE TO EXPLORE',
    description:
      "I'm particularly interested in the architectures and techniques behind modern AI systems, and in understanding how they can be developed into useful applications.",
    details: [
      'Deep Learning and Neural Networks',
      'Transformers and Natural Language Processing',
      'Retrieval-Augmented Generation',
      'AI Agents and LLM Engineering',
    ],
  },

  goals: {
    title: 'Goals',
    subtitle: "THE DIRECTION I'M WORKING TOWARDS",
    description:
      'My goal is to grow as an AI engineer with a strong understanding of machine learning and deep learning. Over time, I want to move beyond using existing tools and develop the ability to design, understand, and experiment with intelligent systems.',
    details: [
      'AI Engineering',
      'Advanced Deep Learning',
      'Building intelligent applications',
      'Long-term interest in research',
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
    <section
      className="section about-section universe-section"
      id="about"
    >
      <div className="section-label">
        01 / THE UNIVERSE WITHIN
      </div>

      <div className="universe-heading">
        <h2>
          A little about
          <span> my universe.</span>
        </h2>

        <p>
          The ideas, interests, and work that shape how I approach AI.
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

          <p
            className="info-description"
            key={`${active}-description`}
          >
            {content.description}
          </p>

          <div className="info-details">
            {content.details.map((detail, index) => (
              <div className="info-detail" key={detail}>
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>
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
