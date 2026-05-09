import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, HandHelping, ArrowRight } from 'lucide-react'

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

    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 100,
      r: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 0.4 + 0.15,
      drift: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.4 + 0.1,
    }))

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.y -= p.speed
        p.x += p.drift
        if (p.y + p.r < 0) {
          p.y = canvas.height + p.r
          p.x = Math.random() * canvas.width
        }
        if (p.x < -p.r) p.x = canvas.width + p.r
        if (p.x > canvas.width + p.r) p.x = -p.r

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 212, 0, ${p.alpha})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 212, 0, ${p.alpha * 0.2})`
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

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-[1]" />
}

const LightBeams = () => (
  <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
    <motion.div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(255,212,0,0.06) 0%, transparent 70%)',
      }}
      animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute top-0 left-[15%] w-px h-full"
      style={{
        background: 'linear-gradient(to bottom, transparent, rgba(255,212,0,0.06), transparent)',
      }}
      animate={{ y: ['-100%', '100%'] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'linear', delay: 0 }}
    />
    <motion.div
      className="absolute top-0 left-[40%] w-px h-full"
      style={{
        background: 'linear-gradient(to bottom, transparent, rgba(255,212,0,0.04), transparent)',
      }}
      animate={{ y: ['-100%', '100%'] }}
      transition={{ duration: 13, repeat: Infinity, ease: 'linear', delay: 3 }}
    />
    <motion.div
      className="absolute top-0 left-[65%] w-px h-full"
      style={{
        background: 'linear-gradient(to bottom, transparent, rgba(255,212,0,0.05), transparent)',
      }}
      animate={{ y: ['-100%', '100%'] }}
      transition={{ duration: 11, repeat: Infinity, ease: 'linear', delay: 6 }}
    />
    <motion.div
      className="absolute top-0 left-[85%] w-px h-full"
      style={{
        background: 'linear-gradient(to bottom, transparent, rgba(255,212,0,0.03), transparent)',
      }}
      animate={{ y: ['-100%', '100%'] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear', delay: 2 }}
    />
  </div>
)

const ImpactMetric = ({ value, label, delay }) => (
  <motion.div
    className="text-center"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5, ease: 'easeOut' }}
  >
    <span className="block text-2xl sm:text-3xl font-extrabold text-accent tabular-nums">{value}</span>
    <span className="block text-xs sm:text-sm text-white/50 mt-0.5 font-medium">{label}</span>
  </motion.div>
)

const DonationCTA = () => {
  const buttonRef = useRef(null)
  const [ripples, setRipples] = useState([])

  const handleClick = (e) => {
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setRipples((prev) => [...prev, { x, y, id }])
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 1000)
  }

  return (
    <section id="donate" className="relative py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-dark-navy via-[#0A2A4A] to-primary" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/60 via-transparent to-primary/20" />

      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(255,212,0,0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(10,77,155,0.15) 0%, transparent 50%)
          `,
        }}
      />

      <ParticleCanvas />
      <LightBeams />

      <div className="absolute inset-0 z-[3] pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.span
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <motion.span
                className="relative flex w-2 h-2"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <span className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
                <span className="relative w-2 h-2 bg-accent rounded-full" />
              </motion.span>
              Make a Difference
            </motion.span>
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] sm:leading-[1.15] max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Your Small Contribution{' '}
            <span className="text-accent">Can Change Lives</span>
          </motion.h2>

          <motion.p
            className="text-white/60 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-4 sm:mt-5 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
          >
            Every contribution, no matter how small, brings hope to those who need it most.
            Your support funds education, healthcare, food, and dignity for thousands of families.
          </motion.p>

          <motion.div
            className="flex justify-center mt-8 sm:mt-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45, duration: 0.5, ease: 'easeOut' }}
          >
            <motion.button
              ref={buttonRef}
              onClick={handleClick}
              className="relative inline-flex items-center gap-3 px-10 py-4 sm:px-12 sm:py-5 bg-accent text-dark-navy font-bold text-lg sm:text-xl rounded-2xl overflow-hidden cursor-pointer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.span
                className="absolute inset-0 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, #FFD400, #fbbf24, #FFD400)',
                  backgroundSize: '200% 200%',
                }}
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.span
                className="absolute -inset-1 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,212,0,0.4), rgba(255,212,0,0))',
                  filter: 'blur(8px)',
                  zIndex: -1,
                }}
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.03, 1],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              />

              <motion.span
                className="absolute inset-0 rounded-2xl"
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(255,212,0,0.5)',
                    '0 0 0 20px rgba(255,212,0,0)',
                    '0 0 0 0 rgba(255,212,0,0.5)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />

              <AnimatePresence>
                {ripples.map((ripple) => (
                  <motion.span
                    key={ripple.id}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                      left: ripple.x - 12,
                      top: ripple.y - 12,
                      width: 24,
                      height: 24,
                      background: 'rgba(6, 43, 91, 0.25)',
                    }}
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 40, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                ))}
              </AnimatePresence>

              <span className="relative flex items-center gap-2.5">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-dark-navy" />
                <span>Donate Now</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.span>
              </span>
            </motion.button>
          </motion.div>

          <motion.div
            className="mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <p className="text-white/30 text-xs sm:text-sm flex items-center justify-center gap-2">
              <HandHelping className="w-3.5 h-3.5" />
              100% of your donation goes directly to our missions
              <HandHelping className="w-3.5 h-3.5" />
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-14 sm:mt-16 md:mt-20 flex items-center justify-center gap-8 sm:gap-12 md:gap-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }}
        >
          <ImpactMetric value="10K+" label="Lives Impacted" delay={0.65} />
          <div className="w-px h-10 bg-white/10" />
          <ImpactMetric value="25+" label="Active Projects" delay={0.7} />
          <div className="w-px h-10 bg-white/10" />
          <ImpactMetric value="500+" label="Volunteers" delay={0.75} />
        </motion.div>
      </div>
    </section>
  )
}

export default DonationCTA
