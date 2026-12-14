
import { useState } from 'react'
import './TechnicalConstellation.css'

const clusters = [
  {
    id: 'engineering',
    title: 'Programming & Engineering',
    subtitle: '01 / FOUNDATIONS',
    color: '#8bd5ff',
    skills: ['Python', 'JavaScript', 'React', 'Vite', 'FastAPI', 'REST APIs', 'Git', 'GitHub'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning & Data',
    subtitle: '02 / INTELLIGENCE',
    color: '#b7a0ff',
    skills: ['Machine Learning', 'PyTorch', 'Embeddings', 'Similarity', 'Data Processing', 'Tokenization', 'Model Evaluation', 'Matplotlib'],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning & NLP',
    subtitle: '03 / NEURAL NETWORKS',
    color: '#83e6d0',
    skills: ['Deep Learning', 'Neural Networks', 'Transformers', 'Self-Attention', 'Multi-Head Attention', 'GPT', 'Language Models', 'Character-Level Modeling', 'Training Loops', 'Loss Tracking'],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI & Agentic AI',
    subtitle: '04 / GENERATIVE SYSTEMS',
    color: '#ffc58a',
    skills: ['Generative AI', 'RAG', 'Chunking', 'AI Agents', 'Multi-Agent Systems', 'Planning', 'Investigation', 'Root Cause Analysis', 'Critic Agent', 'Context Retrieval', 'LLMs'],
  },
  {
    id: 'infrastructure',
    title: 'Backend & Infrastructure',
    subtitle: '05 / DEPLOYMENT',
    color: '#ff9fc7',
    skills: ['Docker', 'Docker Compose', 'Nginx', 'Model Serving', 'API Integration', 'Frontend Integration', 'Full-Stack Development'],
  },
]

const positions = [
  [[12, 43], [25, 22], [39, 38], [53, 17], [67, 39], [83, 23], [76, 66], [40, 73]],
  [[13, 47], [27, 24], [42, 41], [58, 19], [74, 40], [86, 67], [53, 75], [29, 70]],
  [[10, 48], [22, 20], [35, 39], [48, 15], [62, 34], [77, 17], [88, 45], [72, 68], [48, 76], [25, 67]],
  [[10, 43], [22, 19], [35, 38], [48, 16], [61, 40], [76, 19], [88, 43], [76, 69], [57, 76], [38, 67], [22, 75]],
  [[13, 43], [28, 19], [43, 38], [59, 16], [76, 39], [86, 67], [48, 74]],
]

const projectEvidence = {
  Python: 'nanoGPT · RAG System',
  PyTorch: 'nanoGPT · Model Training',
  GPT: 'nanoGPT · Character-level language model',
  React: 'nanoGPT-v2 · Frontend',
  FastAPI: 'nanoGPT-v2 · Inference API',
  Docker: 'nanoGPT-v2 · Containerization',
  'Docker Compose': 'nanoGPT-v2 · Multi-container setup',
  Nginx: 'nanoGPT-v2 · Frontend routing',
  Transformers: 'Transformer Attention from Scratch',
  'Self-Attention': 'Transformer Attention from Scratch',
  'Multi-Head Attention': 'Transformer Attention from Scratch',
  Chunking: 'RAG System · In development',
  Embeddings: 'RAG System · Similarity experiments',
  Similarity: 'RAG System · Similarity experiments',
  RAG: 'RAG System · In development',
  'Multi-Agent Systems': 'DevSentinel · Group project',
  'AI Agents': 'DevSentinel · Group project',
}

export default function TechnicalConstellation() {
  const [selected, setSelected] = useState({
    name: 'PyTorch',
    cluster: 'Machine Learning & Data',
    evidence: projectEvidence.PyTorch,
  })

  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <span className="section-label">04 / TECHNICAL CONSTELLATION</span>
        <h2>My technology universe.</h2>
        <p>Every star represents a technology I've explored and built with.</p>
      </div>

      <div className="sky-legend">
        <span><i className="legend-star" /> Core technology</span>
        <span><i className="legend-line" /> Related concepts</span>
        <span>SELECT A STAR TO EXPLORE</span>
      </div>

      <div className="star-map">
        {clusters.map((cluster, clusterIndex) => {
          const coords = positions[clusterIndex]

          return (
            <div className={`star-constellation constellation-${cluster.id}`} key={cluster.id}>
              <div className="constellation-caption">
                <span>{cluster.subtitle}</span>
                <h3>{cluster.title}</h3>
              </div>

              <svg className="constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                {cluster.skills.slice(0, -1).map((skill, index) => {
                  const [x1, y1] = coords[index]
                  const [x2, y2] = coords[index + 1]
                  return (
                    <line
                      key={`${skill}-${index}`}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                    />
                  )
                })}
                {cluster.skills.length > 4 && (
                  <>
                    <line x1={coords[0][0]} y1={coords[0][1]} x2={coords[2][0]} y2={coords[2][1]} />
                    <line x1={coords[2][0]} y1={coords[2][1]} x2={coords[4][0]} y2={coords[4][1]} />
                  </>
                )}
              </svg>

              {cluster.skills.map((skill, index) => {
                const [x, y] = coords[index]
                const active = selected.name === skill

                return (
                  <button
                    key={skill}
                    className={`map-star ${active ? 'active' : ''} ${index === 0 ? 'major-star' : ''}`}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      '--star-color': cluster.color,
                      animationDelay: `${index * 0.16}s`,
                    }}
                    onClick={() => setSelected({
                      name: skill,
                      cluster: cluster.title,
                      evidence: projectEvidence[skill] || 'Explored through learning and project development.',
                    })}
                    aria-label={`Explore ${skill}`}
                  >
                    <span className="star-glow" />
                    <span className="star-core" />
                    <span className="star-name">{skill}</span>
                  </button>
                )
              })}
            </div>
          )
        })}
      </div>

      <div className="star-detail">
        <div className="detail-indicator" />
        <div>
          <span className="detail-label">SELECTED STAR / {selected.cluster}</span>
          <h3>{selected.name}</h3>
          <p>{selected.evidence}</p>
        </div>
        <span className="detail-symbol">✦</span>
      </div>
    </section>
  )
}
