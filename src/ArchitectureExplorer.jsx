
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './ArchitectureExplorer.css'

const architectures = {
  nano: {
    label: 'nanoGPT-v2',
    number: '01',
    subtitle: 'A full-stack character-level GPT application',
    status: 'Implemented',
    statusTone: 'status-built',
    description:
      'A full-stack application connecting a React interface to a PyTorch GPT model through a FastAPI backend.',
    nodes: [
      {
        id: 'frontend',
        number: '01',
        title: 'React Frontend',
        type: 'INTERFACE',
        tech: 'React · Vite · JavaScript',
        description:
          'The interface where users enter prompts, configure generation settings and view generated text.',
        details: [
          'Accepts the input prompt.',
          'Collects generation parameters.',
          'Sends requests to the backend.',
          'Displays generated responses.',
        ],
      },
      {
        id: 'nginx',
        number: '02',
        title: 'Nginx & Docker',
        type: 'INFRASTRUCTURE',
        tech: 'Docker · Docker Compose · Nginx',
        description:
          'The frontend is served through Nginx inside its Docker container, which also forwards API requests.',
        details: [
          'Serves the built React application.',
          'Routes /api/ requests to the backend.',
          'Docker Compose runs both services.',
          'Connects services through Docker networking.',
        ],
      },
      {
        id: 'backend',
        number: '03',
        title: 'FastAPI Backend',
        type: 'API LAYER',
        tech: 'Python · FastAPI',
        description:
          'Receives generation requests and passes the input and configuration to the GPT model.',
        details: [
          'Exposes the generation endpoint.',
          'Receives prompts and settings.',
          'Runs model inference.',
          'Returns generated text.',
        ],
      },
      {
        id: 'model',
        number: '04',
        title: 'GPT Model',
        type: 'MODEL LAYER',
        tech: 'Python · PyTorch · Transformers',
        description:
          'A character-level GPT trained on Shakespeare text using transformer architecture.',
        details: [
          'Uses token and positional embeddings.',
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
          'Displays generated text.',
          'Completes the interaction cycle.',
        ],
      },
    ],
  },

  rag: {
    label: 'RAG System',
    number: '02',
    subtitle: 'Exploring retrieval-augmented generation',
    status: 'In Development',
    statusTone: 'status-progress',
    description:
      'A learning project exploring document processing, semantic representations and retrieval for context-aware generation.',
    nodes: [
      {
        id: 'documents',
        number: '01',
        title: 'Input Documents',
        type: 'DATA SOURCE',
        tech: 'Text · Documents',
        status: 'Next implementation',
        description:
          'The source material that will provide the knowledge for the RAG pipeline.',
        details: [
          'Provides the knowledge source.',
          'Documents are processed before retrieval.',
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
          'Splits longer text into smaller overlapping chunks for processing and retrieval.',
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
          'Explores sentence embeddings and similarity comparisons to understand semantic relationships.',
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
          'The planned retrieval stage will identify relevant document chunks using a user query.',
        details: [
          'Accepts a user query.',
          'Compares query and document representations.',
          'Selects relevant chunks.',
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
          'The planned final stage will combine retrieved context with a language model.',
        details: [
          'Combines query and retrieved context.',
          'Sends context to a language model.',
          'Returns a context-aware response.',
        ],
      },
    ],
  },

  kawach: {
    label: 'Kawach',
    number: '03',
    subtitle: 'AI-powered browser activity monitoring & online safety',
    status: 'Team Project',
    statusTone: 'status-neutral',
    description:
      'A browser security system combining a Chrome extension, backend analysis, machine-learning classification and LLM-assisted verification to identify potentially risky online activity.',
    nodes: [
      {
        id: 'extension',
        number: '01',
        title: 'Chrome Extension',
        type: 'BROWSER INTERFACE',
        tech: 'Chrome Manifest V3 · Vanilla JavaScript',
        description:
          'The browser extension monitors selected browser activities with user knowledge and consent, then communicates relevant activity to the backend.',
        details: [
          'Uses Chrome Manifest V3.',
          'Collects selected browser activity.',
          'Communicates with the backend API.',
          'Designed with privacy-conscious data collection.',
          'Does not capture passwords or keystrokes.',
        ],
      },
      {
        id: 'backend',
        number: '02',
        title: 'FastAPI Backend',
        type: 'BACKEND LAYER',
        tech: 'Python · FastAPI · SQLAlchemy · SQLite',
        description:
          'The backend receives activity information and coordinates processing, authentication, risk analysis and data management.',
        details: [
          'Receives extension activity.',
          'Processes incoming information.',
          'Uses SQLAlchemy with SQLite.',
          'Supports JWT-based authentication.',
          'Coordinates external service integrations.',
        ],
      },
      {
        id: 'analysis',
        number: '03',
        title: 'Activity & Threat Analysis',
        type: 'DETECTION LAYER',
        tech: 'Keyword Rules · Google Safe Browsing API',
        description:
          'The system analyses relevant activity using rule-based detection and external website safety checks.',
        details: [
          'Applies keyword-based detection rules.',
          'Checks website safety through Google Safe Browsing.',
          'Identifies potentially suspicious activity.',
          'Provides signals for risk assessment.',
        ],
      },
      {
        id: 'classifier',
        number: '04',
        title: 'ML Classification Engine',
        type: 'MACHINE LEARNING',
        tech: 'Python · Scikit-learn · TF-IDF · Linear SVM',
        description:
          'The machine-learning layer uses TF-IDF feature extraction and a Linear Support Vector Machine classifier to analyse activity patterns.',
        details: [
          'Transforms text into TF-IDF features.',
          'Uses a Linear SVM classifier.',
          'Produces classification results.',
          'Contributes to the system’s risk assessment.',
        ],
      },
      {
        id: 'risk',
        number: '05',
        title: 'Confidence & Risk Scoring',
        type: 'DECISION LAYER',
        tech: 'Confidence Gate · Weighted Scoring',
        description:
          'Classification results and activity signals contribute to a weighted risk assessment. A confidence gate helps determine when additional verification is needed.',
        details: [
          'Evaluates classifier confidence.',
          'Uses weighted scoring for activity risk.',
          'Combines relevant detection signals.',
          'Identifies tier-3 clusters for further verification.',
        ],
      },
      {
        id: 'llm',
        number: '06',
        title: 'LLM Verification',
        type: 'AI VERIFICATION',
        tech: 'Groq · Large Language Model',
        description:
          'The LLM verification layer rechecks tier-3 activity clusters to help reduce false positives before an alert is issued.',
        details: [
          'Receives tier-3 clusters for rechecking.',
          'Uses Groq-powered LLM verification.',
          'Helps identify potential false positives.',
          'Supports more informed alert decisions.',
        ],
      },
      {
        id: 'response',
        number: '07',
        title: 'Three-tier Response',
        type: 'RISK RESPONSE',
        tech: 'Graduated Risk Handling · Feedback Loop',
        description:
          'Kawach follows a graduated three-tier response model instead of relying on a simple block-or-allow decision.',
        details: [
          'Uses three levels of risk response.',
          'Applies graduated handling of detected activity.',
          'Uses per-child feedback to adjust sensitivity.',
          'Fails safe when external services are unavailable.',
        ],
      },
      {
        id: 'dashboard',
        number: '08',
        title: 'Parent Dashboard',
        type: 'MONITORING INTERFACE',
        tech: 'Next.js 16 · React 19 · Tailwind CSS',
        description:
          'The dashboard provides the parent-facing interface for monitoring and managing the system, supported by authenticated access.',
        details: [
          'Built using Next.js and React.',
          'Uses Tailwind CSS for styling.',
          'JWT-authenticated access.',
          'Uses ownership-scoped dashboard access.',
          'Supports scheduled tasks and email notifications.',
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
            aria-pressed={activeProject === key}
          >
            {project.label}
            <span>{project.number}</span>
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

        <span className={`architecture-status ${architecture.statusTone}`}>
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
