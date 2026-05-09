import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { blobMorph, beamSlide } from '../animations'

const ParticleCanvas = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.8,
      dx: (Math.random() - 0.5) * 0.25,
      dy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.35 + 0.15,
    }))

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(10, 77, 155, ${p.alpha})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 212, 0, ${p.alpha * 0.3})`
        ctx.fill()
      })
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
    />
  )
}

const blobs = [
  {
    className: 'absolute -top-48 -left-48 w-[30rem] h-[30rem] opacity-15 blur-3xl',
    bg: 'radial-gradient(circle at 30% 40%, #0A4D9B 0%, transparent 70%)',
    delay: 0,
  },
  {
    className: 'absolute -bottom-48 -right-48 w-[35rem] h-[35rem] opacity-12 blur-3xl',
    bg: 'radial-gradient(circle at 70% 60%, #FFD400 0%, transparent 70%)',
    delay: 5,
  },
  {
    className: 'absolute top-1/3 -left-32 w-80 h-80 opacity-10 blur-3xl',
    bg: 'radial-gradient(circle at 50% 50%, #0A4D9B 0%, transparent 70%)',
    delay: 3,
  },
  {
    className: 'absolute bottom-1/4 right-[10%] w-72 h-72 opacity-8 blur-3xl',
    bg: 'radial-gradient(circle at 50% 50%, #DCEEFF 0%, transparent 70%)',
    delay: 7,
  },
]

const GradientMesh = () => (
  <div className="absolute inset-0 z-[1] opacity-30">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(10, 77, 155, 0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 212, 0, 0.05) 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, rgba(220, 238, 255, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 90% 70%, rgba(10, 77, 155, 0.06) 0%, transparent 50%)
        `,
      }}
    />
  </div>
)

const beams = [
  { left: '15%', duration: 7, delay: 0, gradient: 'linear-gradient(to bottom, transparent, rgba(10,77,155,0.08), transparent)' },
  { left: '40%', duration: 9, delay: 2, gradient: 'linear-gradient(to bottom, transparent, rgba(255,212,0,0.06), transparent)' },
  { left: '65%', duration: 8, delay: 4, gradient: 'linear-gradient(to bottom, transparent, rgba(10,77,155,0.06), transparent)' },
  { left: '85%', duration: 10, delay: 1, gradient: 'linear-gradient(to bottom, transparent, rgba(220,238,255,0.08), transparent)' },
]

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-light-sky/30 via-white/80 to-light-sky/10" />
      <GradientMesh />
      <ParticleCanvas />
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={blob.className}
          style={{ background: blob.bg }}
          variants={blobMorph(blob.delay)}
          animate="animate"
        />
      ))}
      {beams.map((beam, i) => (
        <motion.div
          key={i}
          className="absolute top-0 w-px h-full z-[2]"
          style={{ left: beam.left, background: beam.gradient }}
          variants={beamSlide(beam.duration, beam.delay)}
          animate="animate"
        />
      ))}
    </div>
  )
}

export default AnimatedBackground
