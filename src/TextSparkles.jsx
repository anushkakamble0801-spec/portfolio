
import { useEffect } from 'react'
import './TextSparkles.css'

export default function TextSparkles() {
  useEffect(() => {
    const selector = [
      'h1', 'h2', 'h3',
      'p', 'a', 'button',
      '.section-label',
      '.contact-eyebrow',
      '.project-title',
      '.planet-label',
      '.sun-label',
      '.info-title',
      '.info-description',
      '.info-detail'
    ].join(',')

    let activeElement = null
    let lastSparkle = 0

    const handleMove = (event) => {
      const target = event.target.closest(selector)

      if (target !== activeElement) {
        activeElement?.classList.remove('stardust-active')
        activeElement = target
        activeElement?.classList.add('stardust-active')
      }

      if (!activeElement) return

      const now = performance.now()

      // Control sparkle frequency
      if (now - lastSparkle < 65) return
      lastSparkle = now

      const sparkle = document.createElement('span')
      sparkle.className = 'cursor-sparkle'

      const size = Math.random() * 4 + 3
      const offset = 7

      sparkle.style.left = `${event.clientX + (Math.random() - 0.5) * offset}px`
      sparkle.style.top = `${event.clientY + (Math.random() - 0.5) * offset}px`
      sparkle.style.setProperty('--sparkle-size', `${size}px`)
      sparkle.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 30}px`)
      sparkle.style.setProperty('--drift-y', `${-Math.random() * 30 - 8}px`)

      document.body.appendChild(sparkle)

      sparkle.addEventListener('animationend', () => sparkle.remove(), {
        once: true
      })
    }

    const handleLeave = () => {
      activeElement?.classList.remove('stardust-active')
      activeElement = null
    }

    document.addEventListener('pointermove', handleMove)
    document.addEventListener('pointerleave', handleLeave)

    return () => {
      document.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', handleLeave)
      activeElement?.classList.remove('stardust-active')
      document.querySelectorAll('.cursor-sparkle').forEach(el => el.remove())
    }
  }, [])

  return null
}
