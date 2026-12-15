
import './MyStar.css'

export default function MyStar() {
  return (
    <div className="my-star-container">
      <div className="my-star-orbit">
        <span className="star-spark spark-one">✦</span>
        <span className="star-spark spark-two">✧</span>

        <svg
          className="my-star"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="A star representing Anushka"
        >
          <defs>
            <radialGradient id="starGradient">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#fff3cf" />
              <stop offset="100%" stopColor="#c5a5ff" />
            </radialGradient>

            <filter id="starGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M50 5 L59 39 L94 50 L59 61 L50 95 L41 61 L6 50 L41 39 Z"
            fill="url(#starGradient)"
            filter="url(#starGlow)"
          />
        </svg>

        <div className="star-message">
          <span>ANUSHKA</span>
          <p>still becoming ✦</p>
        </div>
      </div>
    </div>
  )
}
