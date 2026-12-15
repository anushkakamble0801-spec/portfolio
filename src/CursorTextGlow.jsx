
import { useEffect } from 'react'
import './CursorTextGlow.css'

export default function CursorTextGlow() {
  useEffect(() => {
    const selector = [
      'h1', 'h2', 'h3',
      'a', 'button',
      '.section-label',
      '.contact-eyebrow',
      '.project-title'
    ].join(',')

    let activeElement = null

    const handleMove = (event) => {
      const target = event.target.closest(selector)

      if (target !== activeElement) {
        activeElement?.classList.remove('cursor-light-active')
        activeElement = target

        if (activeElement) {
          activeElement.style.setProperty(
            '--glow-base',
            getComputedStyle(activeElement).color
          )
          activeElement.classList.add('cursor-light-active')
        }
      }

      if (!activeElement) return

      const rect = activeElement.getBoundingClientRect()

      activeElement.style.setProperty(
        '--glow-x',
        `${event.clientX - rect.left}px`
      )

      activeElement.style.setProperty(
        '--glow-y',
        `${event.clientY - rect.top}px`
      )
    }

    const handleLeave = () => {
      activeElement?.classList.remove('cursor-light-active')
      activeElement = null
    }

    document.addEventListener('pointermove', handleMove)
    document.addEventListener('pointerleave', handleLeave)

    return () => {
      document.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', handleLeave)
      activeElement?.classList.remove('cursor-light-active')
    }
  }, [])

  return null
}
