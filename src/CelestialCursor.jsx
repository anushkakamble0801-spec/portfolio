
import { useEffect, useRef } from 'react'
import './CelestialCursor.css'

export default function CelestialCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let currentX = mouseX
    let currentY = mouseY
    let frame

    const move = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
    }

    const hover = (event) => {
      cursor.classList.toggle(
        'cursor-hover',
        Boolean(event.target.closest('a, button, input, textarea, select'))
      )
    }

    const animate = () => {
      currentX += (mouseX - currentX) * 0.18
      currentY += (mouseY - currentY) * 0.18

      cursor.style.transform =
        `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`

      frame = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', move)
    document.addEventListener('mouseover', hover)

    frame = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', hover)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={cursorRef} className="celestial-cursor" aria-hidden="true">
      <svg
        className="target-square"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Four targeting corners */}
        <path
          className="target-corners"
          d="
            M5 17V5H17
            M31 5H43V17
            M43 31V43H31
            M17 43H5V31
          "
        />

        {/* Centre star */}
        <path
          className="target-star"
          d="
            M24 15
            L27 21
            L33 24
            L27 27
            L24 33
            L21 27
            L15 24
            L21 21
            Z
          "
        />

        <circle className="target-dot" cx="24" cy="24" r="1.5" />
      </svg>
    </div>
  )
}
