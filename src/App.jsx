

import MyStar from './MyStar'
import TextSparkles from './TextSparkles'
import CursorTextGlow from './CursorTextGlow'
import Astronaut from './components/Astronaut'
import { motion } from 'framer-motion'
import { Suspense, lazy, useEffect, useState } from 'react'
import Starfield from './Starfield'
import {
  ArrowUpRight,
  Mail,
  ArrowDown,
} from 'lucide-react'
const ArchitectureExplorer = lazy(
  () => import('./ArchitectureExplorer')
)

const TechnicalConstellation = lazy(
  () => import('./TechnicalConstellation')
)

const SpaceScene = lazy(
  () => import('./SpaceScene')
)
import AboutUniverse from './AboutUniverse'
import CelestialCursor from './CelestialCursor'








const projects = [
  {
    number: '01',
    title: 'Satellite Image Classification',
    category: 'Computer Vision',
    description:
      'Deep learning model for land-use and land-cover classification using the EuroSAT dataset. Achieved approximately 84.43% accuracy.',
    stack: ['Python', 'TensorFlow', 'Pandas'],
    theme: 'satellite',
  },
  {
    number: '02',
    title: 'Kawach',
    category: 'AI / Cybersecurity',
    description:
      'Contributed to the machine learning component of an AI-powered cybersecurity and threat detection system.',
    stack: ['Python', 'Machine Learning'],
    theme: 'security',
  },
  {
    number: '03',
    title: 'Society Complaint Portal',
    category: 'Full Stack Development',
    description:
      'A web application for residents to submit, manage and track society-related complaints.',
    stack: ['React', 'Node.js', 'MongoDB'],
    theme: 'portal',
  },
  {
    number: '04',
    title: 'nanoGPT',
    category: 'Deep Learning',
    description:
      'A character-level GPT implementation built from scratch, exploring transformer architecture and model training.',
    stack: ['Python', 'PyTorch'],
    theme: 'neural',
    github: 'https://github.com/anushkakamble0801-spec/nanogpt-v2',
  },
  {
    number: '05',
    title: 'RAG System',
    category: 'Generative AI',
    description:
      'An exploration of document chunking, embeddings and semantic similarity for retrieval-based AI systems.',
    stack: ['Python', 'Embeddings'],
    theme: 'rag',
    github: 'https://github.com/anushkakamble0801-spec/rag-system',
  },
]



function GithubLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.58A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

function LinkedinLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.96V9h2.97v9.5ZM6.45 7.7a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM19 18.5h-2.96v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.7H9.78V9h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.54 1.97 3.54 4.53v5.21Z" />
    </svg>
  )
}
function LiveClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
      )
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <span className="profile-value clock-value">
      {time || '--:--:--'} <span>IST</span>
    </span>
  )
}

function App() {
  return (
   <>
      <Starfield />
      <CelestialCursor />
      <CursorTextGlow />
      <TextSparkles />
      <Astronaut />
        <MyStar />

      <main>
        <nav className="navbar">
          <a href="#home" className="logo">
  <img
    src="/memoji.png"
    alt="Anushka's Memoji"
    className="nav-memoji"
  />
</a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <a href="#architecture">Architecture</a>
          </div>

          <a href="#contact" className="nav-cta">
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>

        <section className="hero" id="home">
          <div className="hero-content">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="status-dot" />
              AI & DATA SCIENCE ENGINEERING
            </motion.div>

            
<motion.h1
  className="hero-title"
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.25,
      },
    },
  }}
>
  <motion.span
    className="title-line"
    variants={{
      hidden: { opacity: 0, y: 35, filter: 'blur(10px)' },
      visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.9, ease: 'easeOut' },
      },
    }}
  >
    Anushka
  </motion.span>

  <motion.span
    className="title-line title-highlight"
    variants={{
      hidden: { opacity: 0, y: 35, filter: 'blur(10px)' },
      visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.9, ease: 'easeOut' },
      },
    }}
  >
    Kamble.
  </motion.span>
</motion.h1>

<motion.div
  className="hero-profile"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.9, duration: 1 }}
>
  <div className="profile-heading">
    <span className="profile-line" />
    <span>PERSONAL TRANSMISSION</span>
  </div>

  <div className="profile-grid">
    <div className="profile-item">
      <span className="profile-label">UNIVERSITY</span>
      <span className="profile-value">
  University of Mumbai <span className="graduation-year">’27</span>
</span>
    </div>

    <div className="profile-item">
      <span className="profile-label">LOCATION</span>
      <span className="profile-value">Mumbai, India</span>
    </div>

    <div className="profile-item profile-email">
      <span className="profile-label">EMAIL</span>
      <a className="profile-value" href="mailto:anushkakamble0801@gmail.com">
        anushkakamble0801@gmail.com
        <ArrowUpRight size={13} />
      </a>
    </div>

    <div className="profile-item">
      <span className="profile-label">LOCAL TIME</span>
      <LiveClock />
    </div>
  </div>
</motion.div>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="secondary-btn">
                Discover my story
              </a>
            </div>

            <div className="hero-meta">
              <span>01 — ARTIFICIAL INTELLIGENCE</span>
              <span>MUMBAI, INDIA</span>
            </div>
          </div>

          <div className="planet-container">
  <Suspense fallback={null}>
    <SpaceScene />
  </Suspense>
</div>

          <a href="#about" className="scroll-indicator">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
        </section>

        <AboutUniverse />

        <section className="section projects-section" id="projects">
          <div className="section-label">02 / MISSION ARCHIVE</div>

          <h2>
            Things I've <span>built.</span>
          </h2>

          <p className="section-description">
            A collection of experiments, implementations
            and engineering projects.
          </p>

          
<div className="mission-grid">
  {projects.map((project) => (
    <article
      className={`mission-card mission-${project.theme}`}
      key={project.number}
    >
      <div className="mission-card-top">
        <span className="mission-number">
          MISSION / {project.number}
        </span>

        <span className="mission-status">
          <span className="status-dot" />
          COMPLETED
        </span>
      </div>

      <div className="mission-art">
  <div className="art-grid" />

  <div className="art-visual">
    <div className="art-panel" />
    <div className="art-core" />

    <span className="art-node node-one" />
    <span className="art-node node-two" />
    <span className="art-node node-three" />
    <span className="art-node node-four" />
  </div>

  <span className="mission-art-label">
    {project.number}
  </span>

  <span className="mission-art-caption">
    {project.category.toUpperCase()}
  </span>
</div>

      <div className="mission-content">
        <span className="mission-category">
          {project.category}
        </span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="mission-stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>

      <div className="mission-bottom">
        <span className="mission-author">
          ANUSHKA KAMBLE
        </span>

        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
          >
            <GithubLogo />
            <span>EXPLORE REPOSITORY</span>
            <ArrowUpRight size={15} />
          </a>
        ) : (
          <span className="mission-entry-label">
            PROJECT ENTRY
          </span>
        )}
      </div>
    </article>
  ))}
</div>
        

        </section>

        <Suspense fallback={<div className="section-loading">Loading technical showcase...</div>}>
  <ArchitectureExplorer />
  <TechnicalConstellation />
</Suspense>



        
<section className="section contact-section" id="contact">
  <div className="contact-inner">
    <div className="section-label">
      05 / ESTABLISH CONNECTION
    </div>

    <p className="contact-eyebrow">
      HAVE A PROJECT OR OPPORTUNITY?
    </p>

    <h2>
      Let's build something
      <span> intelligent.</span>
    </h2>

    <p className="contact-description">
      I'm interested in machine learning, deep learning,
      AI engineering, research and meaningful collaborations.
      If you'd like to connect or discuss an idea, feel free
      to reach out.
    </p>

    <div className="contact-actions">
      <a
        href="mailto:anushkakamble0801@gmail.com"
        className="contact-email-btn"
      >
        <Mail size={17} />
        <span>Send me an email</span>
        <ArrowUpRight size={16} />
      </a>
    </div>

    <div className="contact-socials">
      <a
        href="https://github.com/anushkakamble0801-spec"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit GitHub profile"
      >
        <GithubLogo />
        <span>GitHub</span>
        <ArrowUpRight size={14} />
      </a>

      <a
        href="https://www.linkedin.com/in/anushka-kamble-6265a12b7"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit LinkedIn profile"
      >
        <LinkedinLogo />
        <span>LinkedIn</span>
        <ArrowUpRight size={14} />
      </a>
    </div>

    <div className="contact-location">
      <span className="status-dot" />
      BASED IN MUMBAI, INDIA
    </div>
  </div>
</section>


        
<footer className="site-footer">
  <a href="#home" className="logo">
    ANUSHKA<span>.</span>
  </a>

  <span className="footer-note">
    Designed and developed by Anushka Kamble.
  </span>

  <a href="#home" className="back-to-top">
    BACK TO TOP <ArrowUpRight size={14} />
  </a>
</footer>

      </main>
    </>
  )
}






export default App
