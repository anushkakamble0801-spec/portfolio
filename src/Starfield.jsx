
import { useEffect, useRef } from 'react'
import './Starfield.css'

export default function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width = 0
    let height = 0
    let animationFrame

    const mouse = { x: 0, y: 0 }
    const smoothMouse = { x: 0, y: 0 }
    const stars = []

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = width * dpr
      canvas.height = height * dpr

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      stars.length = 0

      const count = Math.min(
        Math.floor((width * height) / 900),
        1800
      )

      for (let i = 0; i < count; i++) {
        const isBright = Math.random() > 0.94

        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isBright
            ? Math.random() * 1.5 + 1
            : Math.random() * 0.9 + 0.25,
          speed: Math.random() * 1.2 + 0.4,
          alpha: Math.random() * 0.65 + 0.2,
          twinkle: Math.random() * 0.012 + 0.003,
          bright: isBright,
        })
      }
    }

    function handleMouseMove(e) {
      mouse.x = (e.clientX / width - 0.5) * 2
      mouse.y = (e.clientY / height - 0.5) * 2
    }

    function animate() {
      ctx.clearRect(0, 0, width, height)

      smoothMouse.x += (mouse.x - smoothMouse.x) * 0.08
      smoothMouse.y += (mouse.y - smoothMouse.y) * 0.08

      const scrollOffset = window.scrollY * 0.035

      stars.forEach((star) => {
        star.y += star.speed

        if (star.y > height) {
          star.y = 0
          star.x = Math.random() * width
        }

        star.alpha += star.twinkle

        if (star.alpha > 0.9 || star.alpha < 0.15) {
          star.twinkle *= -1
        }

        const x = star.x + smoothMouse.x * star.radius * 9

        const y =
          star.y +
          smoothMouse.y * star.radius * 9 -
          scrollOffset * star.speed

        const adjustedY = ((y % height) + height) % height

        ctx.beginPath()
        ctx.arc(x, adjustedY, star.radius, 0, Math.PI * 2)

        ctx.fillStyle = star.bright
          ? `rgba(205, 220, 255, ${star.alpha})`
          : `rgba(190, 210, 255, ${star.alpha})`

        ctx.fill()

        if (star.bright) {
          ctx.beginPath()
          ctx.arc(x, adjustedY, star.radius * 3, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(145, 175, 255, ${star.alpha * 0.12})`
          ctx.fill()
        }
      })

      // Minimal Mumbai location marker
      const markerX = width * 0.72
      const markerY = height * 0.43

      // Soft outer glow
      const glow = ctx.createRadialGradient(
        markerX, markerY, 0,
        markerX, markerY, 13
      )

      glow.addColorStop(0, 'rgba(100, 220, 255, 0.22)')
      glow.addColorStop(1, 'rgba(100, 220, 255, 0)')

      ctx.beginPath()
      ctx.arc(markerX, markerY, 13, 0, Math.PI * 2)
      ctx.fillStyle = glow
      ctx.fill()

      // Tiny glowing center
      ctx.beginPath()
      ctx.arc(markerX, markerY, 2.2, 0, Math.PI * 2)
      ctx.fillStyle = '#b9f1ff'
      ctx.shadowBlur = 10
      ctx.shadowColor = '#65dfff'
      ctx.fill()
      ctx.shadowBlur = 0

      // Location label
      ctx.font = '10px monospace'
      ctx.fillStyle = 'rgba(185, 225, 240, 0.8)'
      ctx.textAlign = 'left'
      ctx.fillText(
        'MUMBAI, INDIA',
        markerX + 13,
        markerY + 3
      )

      animationFrame = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="starfield" />
}
