
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Stars,
  Float,
  OrbitControls,
  Sparkles,
} from '@react-three/drei'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Mail,
  ArrowDown,
} from 'lucide-react'
import './App.css'

function Planet() {
  const planetRef = useRef()
  const ringRef = useRef()

  useFrame((state, delta) => {
    if (!planetRef.current || !ringRef.current) return

    planetRef.current.rotation.y += delta * 0.12
    ringRef.current.rotation.z += delta * 0.08

    planetRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.04
  })

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
      <group>
        <mesh ref={planetRef}>
          <sphereGeometry args={[1.65, 96, 96]} />
          <meshPhysicalMaterial
            color="#526db8"
            roughness={0.65}
            metalness={0.18}
            clearcoat={0.5}
            clearcoatRoughness={0.3}
          />
        </mesh>

        <mesh scale={1.045}>
          <sphereGeometry args={[1.65, 64, 64]} />
          <meshBasicMaterial
            color="#668cff"
            transparent
            opacity={0.09}
            side={2}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[1.25, 0.15, -0.3]}>
          <ringGeometry args={[2.05, 2.42, 128]} />
          <meshBasicMaterial
            color="#a6baff"
            transparent
            opacity={0.65}
            side={2}
          />
        </mesh>

        <mesh rotation={[1.25, 0.15, -0.3]}>
          <ringGeometry args={[2.44, 2.49, 128]} />
          <meshBasicMaterial
            color="#647fff"
            transparent
            opacity={0.3}
            side={2}
          />
        </mesh>
      </group>
    </Float>
  )
}

function SpaceScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />

      <directionalLight
        position={[4, 4, 5]}
        intensity={3}
        color="#c4d5ff"
      />

      <pointLight
        position={[-4, -2, -3]}
        intensity={25}
        color="#686bff"
      />

      <Stars
        radius={90}
        depth={55}
        count={1800}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />

      <Sparkles
        count={80}
        scale={9}
        size={2}
        speed={0.3}
        color="#9bbaff"
      />

      <Planet />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.35}
      />
    </Canvas>
  )
}

const projects = [
  {
    number: '01',
    title: 'Satellite Image Classification',
    category: 'Computer Vision',
    description:
      'Deep learning model for land-use and land-cover classification using the EuroSAT dataset. Achieved approximately 84.43% accuracy.',
    stack: 'Python · TensorFlow · Pandas',
  },
  {
    number: '02',
    title: 'Kawach',
    category: 'AI / Cybersecurity',
    description:
      'Contributed to the machine learning component of an AI-powered cybersecurity and threat detection system.',
    stack: 'Python · Machine Learning',
  },
  {
    number: '03',
    title: 'Society Complaint Portal',
    category: 'Full Stack Development',
    description:
      'A web application for residents to submit, manage and track society-related complaints.',
    stack: 'React · Node.js · MongoDB',
  },
  {
    number: '04',
    title: 'nanoGPT',
    category: 'Deep Learning',
    description:
      'A character-level GPT implementation built from scratch, exploring transformer architecture and model training.',
    stack: 'Python · PyTorch',
  },
  {
    number: '05',
    title: 'RAG System',
    category: 'Generative AI',
    description:
      'An exploration of document chunking, embeddings and semantic similarity for retrieval-based AI systems.',
    stack: 'Python · Embeddings',
  },
]

const skills = {
  Programming: ['Python', 'Java', 'C++', 'C', 'JavaScript', 'SQL'],

  'AI & Machine Learning': [
    'Machine Learning',
    'Deep Learning',
    'Computer Vision',
    'NLP',
    'LLMs',
    'RAG',
    'Agentic AI',
    'Embeddings',
  ],

  Frameworks: [
    'NumPy',
    'Pandas',
    'Matplotlib',
    'Scikit-learn',
    'TensorFlow',
    'PyTorch',
    'FastAPI',
    'Flask',
    'Streamlit',
  ],

  Tools: ['Git', 'GitHub', 'Google Colab', 'REST APIs'],
}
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
function App() {
  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo">
          ANUSHKA<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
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
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Exploring the
            <br />
            universe of
            <br />
            <span>intelligence.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            I'm Anushka Kamble, an aspiring AI Engineer
            passionate about machine learning, deep
            learning and building intelligent systems.
          </motion.p>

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
          <SpaceScene />
        </div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-label">01 / THE RESEARCHER</div>

        <h2>
          Curiosity drives
          <span> discovery.</span>
        </h2>

        <p className="section-description">
          I'm pursuing a Bachelor of Engineering in
          Artificial Intelligence and Data Science at
          the University of Mumbai (2023–2027).
          My interests span machine learning, computer
          vision, deep learning and generative AI.
        </p>

        <div className="education-card">
          <span>EDUCATION</span>
          <h3>Bachelor of Engineering</h3>
          <p>Artificial Intelligence and Data Science</p>
          <p>University of Mumbai · 2023–2027</p>
          <strong>CGPA: 8.00+</strong>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-label">02 / MISSION ARCHIVE</div>

        <h2>
          Things I've <span>built.</span>
        </h2>

        <p className="section-description">
          A collection of experiments, implementations
          and engineering projects.
        </p>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number}</span>
                <ArrowUpRight size={20} />
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-stack">
                {project.stack}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-label">
          03 / TECHNICAL CONSTELLATION
        </div>

        <h2>
          My technology <span>universe.</span>
        </h2>

        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div className="skill-card" key={category}>
              <h3>{category}</h3>

              <div className="skill-tags">
                {items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-label">
          04 / FINAL TRANSMISSION
        </div>

        <h2>
          Let's build something
          <span> intelligent.</span>
        </h2>

        <p className="section-description">
          Interested in AI, engineering, research
          opportunities or meaningful collaborations?
          Let's connect.
        </p>

        <a
          href="mailto:anushkakamble0801@gmail.com"
          className="primary-btn"
        >
          <Mail size={17} /> Get in touch
        </a>

        <div className="social-links">
  <a
    href="https://github.com/anushkakamble0801-spec"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    <GithubLogo />
  </a>

  <a
    href="https://www.linkedin.com/in/anushka-kamble-6265a12b7"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    <LinkedinLogo />
  </a>
</div>
      </section>

      <footer>
        <a href="#home" className="logo">
          ANUSHKA<span>.</span>
        </a>

        <span>Designed among the stars · 2026</span>
      </footer>
    </main>
  )
}

export default App
