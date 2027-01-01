import { useEffect, useRef } from 'react'
import { particleSettings as settings } from './settings.ts'

type Particle = {
  x: number
  y: number
  radius: number
  speed: number
  alpha: number
  color: string
}

function makeParticles(width: number, height: number): Particle[] {
  const count =
    width < settings.mobileBreakpoint
      ? settings.smallScreenCount
      : settings.wideScreenCount
  return Array.from({ length: count }, (_, i) => ({
    x: (0.16 + Math.random() * 0.84) * width,
    y: Math.random() * height,
    radius: 0.45 + Math.random() * 1.35,
    speed: settings.speedMin + Math.random() * settings.speedRange,
    alpha: 0.16 + Math.random() * (settings.maxAlpha - 0.16),
    color: settings.palette[i % settings.palette.length] ?? settings.palette[0],
  }))
}

export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || typeof requestAnimationFrame !== 'function') return
    const context = canvas.getContext('2d')
    if (!context) return

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0
    let previous = 0

    function resize() {
      if (!canvas || !context) return
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(
        settings.maxPixelRatio,
        window.devicePixelRatio || 1,
      )
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      particles = makeParticles(width, height)
    }

    function draw(now: number) {
      frame = requestAnimationFrame(draw)
      if (
        !context ||
        width === 0 ||
        height === 0 ||
        now - previous < settings.frameMs
      )
        return
      const delta = Math.min((now - previous) / 1000, 0.075)
      previous = now
      context.clearRect(0, 0, width, height)
      for (const particle of particles) {
        particle.x = (particle.x + delta * particle.speed * 0.45) % width
        particle.y = (particle.y - delta * particle.speed + height) % height
        context.globalAlpha = particle.alpha
        context.fillStyle = particle.color
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      }
    }

    resize()
    const observer =
      typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null
    if (observer) observer.observe(canvas)
    else window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      if (!observer) window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas className="particle-field" ref={ref} aria-hidden="true" />
}
