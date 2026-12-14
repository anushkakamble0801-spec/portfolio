
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './ArchitectureExplorer.css'

const architectures = {
  nano: {
    label: 'nanoGPT-v2',
    subtitle: 'A full-stack character-level GPT application',
    status: 'Implemented',
    description:
      'A full-stack application that connects a React interface to a PyTorch GPT model through a FastAPI backend.',
    nodes: [
      {
        id: 'frontend',
        number: '01',
        title: 'React Frontend',
        type: 'INTERFACE',
        tech: 'React · Vite · JavaScript',
        description:
          'The user interface where visitors enter a prompt, configure generation settings and view the generated text.',
        details: [
          'Accepts the input prompt.',
          'Collects generation parameters.',
          'Sends requests to the backend.',
          'Displays the generated response.',
        ],
      },
      {
        id: 'nginx',
        number: '02',
        title: 'Nginx & Docker',
        type: 'INFRASTRUCTURE',
        tech: 'Docker · Docker Compose · Nginx',
        description:
          'The frontend is served through Nginx inside its Docker container. Nginx forwards API requests to the backend service.',
        details: [
          'Serves the built React application.',
          'Routes /api/ requests to the backend.',
          'Docker Compose runs the frontend and backend services.',
          'Connects the application services through Docker networking.',
        ],
      },
      {
        id: 'backend',
        number: '03',
        title: 'FastAPI Backend',
        type: 'API LAYER',
        tech: 'Python · FastAPI',
        description:
          'The backend exposes the generation API, receives requests from the frontend and passes the generation input to the model.',
        details: [
          'Exposes the generation endpoint.',
          'Receives prompt and generation settings.',
          'Runs model inference.',
          'Returns generated text to the frontend.',
        ],
      },
      {
        id: 'model',
        number: '04',
        title: 'GPT Model',
        type: 'MODEL LAYER',
        tech: 'Python · PyTorch · Transformers',
        description:
          'A character-level GPT model trained on Shakespeare text. It uses transformer architecture to predict the next character.',
        details: [
          'Uses token embeddings and positional information.',
          'Processes input through transformer blocks.',
          'Predicts the next character.',
          'Generates text autoregressively.',
        ],
      },
      {
        id: 'output',
        number: '05',
        title: 'Generated Output',
        type: 'RESULT',
        tech: 'API Response · React UI',
        description:
          'The generated text is returned by the backend and displayed in the React application.',
        details: [
          'Receives the API response.',
          'Displays the generated text.',
          'Completes the user interaction cycle.',
        ],
      },
    ],
  },

  rag: {
    label: 'RAG System',
    subtitle: 'Exploring retrieval-augmented generation',
    status: 'In Development',
    description:
      'A learning project exploring how documents can be processed, represented as embeddings and retrieved to support context-aware generation.',
    nodes: [
      {
        id: 'documents',
        number: '01',
        title: 'Input Documents',
        type: 'DATA SOURCE',
        tech: 'Text · Documents',
        status: 'Next implementation',
        description:
          'The source material that will eventually be supplied to the RAG pipeline.',
        details: [
          'Provides the knowledge source.',
          'Documents will be processed before retrieval.',
        ],
      },
      {
        id: 'chunking',
        number: '02',
        title: 'Text Chunking',
        type: 'PREPROCESSING',
        tech: 'Python · Text Processing',
        status: 'Built',
        description:
          'Splits longer text into smaller overlapping chunks so that individual sections can be processed and retrieved.',
        details: [
          'Splits text into smaller sections.',
          'Uses a sliding-window approach.',
          'Demonstrates overlapping chunks.',
        ],
      },
      {
        id: 'embeddings',
        number: '03',
        title: 'Embeddings & Similarity',
        type: 'SEMANTIC REPRESENTATION',
        tech: 'Python · Sentence Transformers',
        status: 'Experiments started',
        description:
          'Explores sentence embeddings and similarity comparisons to understand how semantic relationships between pieces of text can be measured.',
        details: [
          'Generates sentence representations.',
          'Compares sentence similarity.',
          'Experiments with semantic relationships.',
        ],
      },
      {
        id: 'retrieval',
        number: '04',
        title: 'Vector Retrieval',
        type: 'RETRIEVAL',
        tech: 'Planned technology',
        status: 'Planned',
        description:
          'The planned retrieval stage will use a query to identify relevant document chunks.',
        details: [
          'Accepts a user query.',
          'Compares the query with stored document representations.',
          'Selects relevant chunks for context.',
        ],
      },
      {
        id: 'generation',
        number: '05',
        title: 'Context-aware Generation',
        type: 'GENERATION',
        tech: 'LLM · Prompting',
        status: 'Planned',
        description:
          'The planned final stage will combine retrieved context with a language model to generate a response grounded in the available documents.',
        details: [
          'Combines the query with retrieved context.',
          'Sends the context to a language model.',
          'Returns a context-aware response.',
        ],
      },
    ],
  },
}

function ArchitectureExplorer() {
  const [activeProject, setActiveProject] = useState('nano')
  const [selectedNode, setSelectedNode] = useState('frontend')

  const architecture = architectures[activeProject]

  const selected =
    architecture.nodes.find((node) => node.id === selectedNode) ||
    architecture.nodes[0]

    const selectedIndex = architecture.nodes.findIndex(
  (node) => node.id === selected.id
)

  function changeProject(project) {
    setActiveProject(project)
    setSelectedNode(architectures[project].nodes[0].id)
  }

  return (
    <section className="architecture-section" id="architecture">
      <div className="architecture-heading">
        <div className="section-label">
          03 / SYSTEM BLUEPRINTS
        </div>

        <h2>
          Under the <span>hood.</span>
        </h2>

        <p>
          Explore how my projects work, how their components
          communicate and how data flows through each system.
        </p>
      </div>

      <div className="architecture-tabs">
        {Object.entries(architectures).map(([key, project]) => (
          <button
            key={key}
            className={`architecture-tab ${
              activeProject === key ? 'active' : ''
            }`}
            onClick={() => changeProject(key)}
          >
            {project.label}
            <span>
              {key === 'nano' ? '01' : '02'}
            </span>
          </button>
        ))}
      </div>

      <div className="architecture-project-info">
        <div>
          <span className="architecture-overline">
            SELECTED SYSTEM
          </span>
          <h3>{architecture.label}</h3>
          <p>{architecture.description}</p>
        </div>

        <span className={`architecture-status ${
          activeProject === 'nano' ? 'status-built' : 'status-progress'
        }`}>
          <span />
          {architecture.status}
        </span>
      </div>

      <div className="architecture-workspace">
        <div className="architecture-flow">
          <div className="flow-heading">
            <span>DATA FLOW</span>
            <span>SELECT A COMPONENT</span>
          </div>

          {architecture.nodes.map((node, index) => (
            <div className="flow-step" key={node.id}>
              <motion.button
                className={`architecture-node ${
                  selectedNode === node.id ? 'selected' : ''
                }`}
                onClick={() => setSelectedNode(node.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                aria-pressed={selectedNode === node.id}
              >
                <span className="node-number">
                  {node.number}
                </span>

                <span className="node-main">
                  <span className="node-type">{node.type}</span>
                  <strong>{node.title}</strong>
                  <span className="node-tech">{node.tech}</span>
                </span>

                <span className="node-indicator">
                  {selectedNode === node.id ? '●' : '○'}
                </span>
              </motion.button>

              {index !== architecture.nodes.length - 1 && (
                <div
  className={`flow-connector ${
    index < selectedIndex ? 'flow-connector-active' : ''
  }`}
>
  <span className="flow-line" />
  <span className="flow-arrow">↓</span>
</div>
              )}
            </div>
          ))}
        </div>

        <div className="architecture-details">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeProject}-${selected.id}`}
              className="details-content"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <span className="details-overline">
                COMPONENT {selected.number}
              </span>

              <h3>{selected.title}</h3>

              <span className="details-type">
                {selected.type}
              </span>

              <p className="details-description">
                {selected.description}
              </p>

              <div className="details-divider" />

              <h4>WHAT HAPPENS HERE</h4>

              <ul>
                {selected.details.map((detail, index) => (
                  <li key={index}>
                    <span>↗</span>
                    {detail}
                  </li>
                ))}
              </ul>

              <div className="details-tech">
                <span>TECHNOLOGIES</span>
                <p>{selected.tech}</p>
              </div>

              {selected.status && (
                <div className="details-status">
                  <span>IMPLEMENTATION STATUS</span>
                  <strong>{selected.status}</strong>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="architecture-footer">
        <span>
          <span className="legend-dot legend-active" />
          Selected component
        </span>
        <span>
          <span className="legend-dot legend-flow" />
          Data flow direction
        </span>
        <span>Built to explain, not just decorate.</span>
      </div>
    </section>
  )
}

export default ArchitectureExplorer
