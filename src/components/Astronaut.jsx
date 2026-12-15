import './Astronaut.css'

export default function Astronaut() {
  return (
    <div className="astronaut-container">
      <div className="astronaut-tooltip">
        Exploring the universe of AI
      </div>

      <img
        src="/astronaut.png"
        alt="Floating astronaut mascot"
        className="astronaut-image"
      />
    </div>
  )
}