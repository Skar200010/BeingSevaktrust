import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Heart, Target, Eye, Quote, ArrowRight, Sparkles,
  UtensilsCrossed, TreePine, Users,
  HandHelping,
} from 'lucide-react'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
})

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const AnimatedCounter = ({ value, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return
    let start = 0
    const end = value
    const step = Math.ceil(end / (duration * 60))
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [hasStarted, value, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

const ImpactItem = ({ icon: Icon, value, suffix, label, delay, color }) => (
  <motion.div
    className="text-center"
    variants={fadeUp(delay)}
  >
    <motion.div
      className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3"
      style={{ background: `${color}15` }}
      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
      transition={{ duration: 0.4 }}
    >
      <Icon className="w-5 h-5" style={{ color }} />
    </motion.div>
    <span className="block text-2xl sm:text-3xl font-extrabold text-dark-navy">
      <AnimatedCounter value={value} suffix={suffix} />
    </span>
    <span className="block text-xs sm:text-sm text-gray-400 mt-0.5 font-medium">{label}</span>
  </motion.div>
)

const VisionMissionCard = ({ icon: Icon, title, desc, gradient, delay }) => (
  <motion.div
    variants={fadeUp(delay)}
    className="group relative"
  >
    <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{
        background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
        filter: 'blur(1px)',
      }}
    />
    <motion.div
      className="relative h-full rounded-2xl bg-white/80 backdrop-blur-xl border border-white/50 p-6 md:p-7 overflow-hidden"
      whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(10,77,155,0.1)' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <motion.div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${gradient[0]}15` }}
        whileHover={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Icon className="w-5 h-5" style={{ color: gradient[0] }} />
      </motion.div>
      <h3 className="text-lg font-bold text-dark-navy mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: `linear-gradient(90deg, ${gradient[0]}, ${gradient[1]})` }}
      />
    </motion.div>
  </motion.div>
)

const ImageCollage = () => {
  const images = [
    { emoji: '📚', label: 'Education', x: 5, y: 5, w: 55, h: 48, color: '#0A4D9B', delay: 0 },
    { emoji: '🍲', label: 'Food', x: 42, y: 12, w: 35, h: 30, color: '#FFD400', delay: 0.3 },
    { emoji: '🌿', label: 'Environment', x: 8, y: 52, w: 38, h: 38, color: '#10b981', delay: 0.6 },
    { emoji: '👩‍👧', label: 'Empowerment', x: 50, y: 48, w: 45, h: 40, color: '#8b5cf6', delay: 0.9 },
  ]

  return (
    <div className="relative w-full aspect-[4/3]">
      <motion.div
        className="absolute inset-0 rounded-3xl"
        style={{
          background: 'radial-gradient(circle at 40% 40%, rgba(10,77,155,0.06), transparent 70%)',
        }}
        animate={{ scale: [1, 1.02, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute top-[2%] left-[15%] w-32 h-32 rounded-full border border-dashed border-primary/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      {images.map((img, i) => (
        <motion.div
          key={img.label}
          className="absolute rounded-2xl overflow-hidden cursor-pointer"
          style={{
            left: `${img.x}%`, top: `${img.y}%`,
            width: `${img.w}%`, height: `${img.h}%`,
          }}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + img.delay, duration: 0.6, ease: 'easeOut' }}
        >
          <motion.div
            className="w-full h-full relative group"
            animate={{ y: [0, -(3 + (i % 4)), 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: img.delay }}
            whileHover={{ scale: 1.03 }}
          >
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: `linear-gradient(135deg, ${img.color}20, ${img.color}05)`,
                border: `1px solid ${img.color}20`,
                backdropFilter: 'blur(2px)',
              }}
            />
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                boxShadow: `inset 0 0 30px ${img.color}20`,
              }}
            />
            <div className="relative h-full flex flex-col items-center justify-center gap-1.5 p-3">
              <motion.span
                className="text-2xl sm:text-3xl md:text-4xl leading-none"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                {img.emoji}
              </motion.span>
              <span className="text-[10px] sm:text-xs font-semibold text-dark-navy/70 text-center leading-tight">
                {img.label}
              </span>
            </div>
            <div
              className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full opacity-60"
              style={{ background: `linear-gradient(90deg, transparent, ${img.color}, transparent)` }}
            />
          </motion.div>
        </motion.div>
      ))}

      {[{ x: 68, y: 8, s: 8 }, { x: 62, y: 44, s: 6 }, { x: 82, y: 60, s: 7 }].map((dot, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-accent/15"
          style={{
            left: `${dot.x}%`, top: `${dot.y}%`,
            width: `${dot.s}px`, height: `${dot.s}px`,
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}
    </div>
  )
}

const FounderQuote = () => (
  <motion.div
    className="relative rounded-3xl overflow-hidden"
    variants={fadeUp(0.2)}
    style={{
      background: 'linear-gradient(135deg, rgba(10,77,155,0.04), rgba(255,212,0,0.03), rgba(10,77,155,0.02))',
      border: '1px solid rgba(255,212,0,0.08)',
    }}
  >
    <motion.div
      className="absolute -top-6 -left-6 text-primary/5"
      animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.02, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <Quote className="w-20 h-20" />
    </motion.div>
    <motion.div
      className="absolute -bottom-8 -right-8 text-accent/5 rotate-180"
      animate={{ rotate: [180, 185, 175, 180], scale: [1, 1.02, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <Quote className="w-16 h-16" />
    </motion.div>

    <div className="relative p-7 md:p-10">
      <motion.p
        className="text-base sm:text-lg md:text-xl text-dark-navy font-medium leading-relaxed italic"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        &ldquo;We believe that every small act of kindness can create a ripple of hope that transforms entire communities. Our mission is to be the hands that uplift, the hearts that care, and the voices that speak for those in need.&rdquo;
      </motion.p>
      <motion.div
        className="mt-5 flex items-center gap-3"
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-dark-navy flex items-center justify-center text-white text-xs font-bold">
          BS
        </div>
        <div>
          <h4 className="text-sm font-bold text-dark-navy">Being Sevak</h4>
          <p className="text-xs text-gray-400">Founder &amp; Chairperson</p>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,212,0,0.3), rgba(10,77,155,0.3), transparent)',
        }}
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  </motion.div>
)

const CTAButton = ({ children, href, variant = 'primary' }) => {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState([])

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    setPosition({
      x: (e.clientX - rect.left - rect.width / 2) * 0.3,
      y: (e.clientY - rect.top - rect.height / 2) * 0.3,
    })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
    setRipples([])
  }

  const handleClick = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setRipples((prev) => [...prev, { x, y, id }])
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 800)
  }

  const base = variant === 'primary'
    ? 'bg-accent text-dark-navy font-bold shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40'
    : 'bg-white/10 backdrop-blur-sm border border-primary/30 text-primary font-semibold hover:bg-primary/10 hover:border-primary/60'

  return (
    <motion.a
      ref={ref}
      href={href}
      className={`relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl overflow-hidden cursor-pointer transition-colors duration-300 text-sm ${base}`}
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 350, damping: 12 }}
    >
      <motion.span
        className="absolute inset-0 rounded-xl"
        animate={variant === 'primary' ? {
          boxShadow: [
            '0 0 0 0 rgba(255,212,0,0.4)',
            '0 0 0 14px rgba(255,212,0,0)',
            '0 0 0 0 rgba(255,212,0,0.4)',
          ],
        } : {
          boxShadow: [
            '0 0 0 0 rgba(10,77,155,0.15)',
            '0 0 0 10px rgba(10,77,155,0)',
            '0 0 0 0 rgba(10,77,155,0.15)',
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: r.x - 12, top: r.y - 12, width: 24, height: 24,
            background: variant === 'primary' ? 'rgba(6,43,91,0.25)' : 'rgba(10,77,155,0.2)',
          }}
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 25, opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.a>
  )
}

const values = [
  { icon: Heart, title: 'Compassion', desc: 'Every action we take is rooted in genuine care and empathy for those we serve.', colors: ['#e74c3c', '#f39c12'] },
  { icon: Target, title: 'Integrity', desc: 'We uphold the highest standards of transparency, honesty, and accountability.', colors: ['#0A4D9B', '#2980b9'] },
  { icon: Users, title: 'Community', desc: 'We believe in the power of collective action and community-driven change.', colors: ['#8b5cf6', '#6366f1'] },
]

const impactData = [
  { icon: Heart, value: 10, suffix: 'K+', label: 'Lives Impacted', color: '#e74c3c' },
  { icon: UtensilsCrossed, value: 5000, suffix: '+', label: 'Meals Served', color: '#f39c12' },
  { icon: TreePine, value: 1000, suffix: '+', label: 'Trees Planted', color: '#10b981' },
  { icon: Users, value: 200, suffix: '+', label: 'Volunteers', color: '#0A4D9B' },
]

const AboutSection = () => {
  return (
    <section id="about" className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-gradient-to-b from-light-sky/20 via-white to-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-32 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-14 md:mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4"
            variants={fadeUp()}
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
              <span className="relative w-2 h-2 bg-accent rounded-full" />
            </span>
            Who We Are
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-dark-navy leading-[1.1]"
            variants={fadeUp(0.1)}
          >
            Driven By{' '}
            <span className="relative inline-block">
              <span className="relative text-primary z-10">Compassion</span>
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-2 bg-accent/20 rounded-full"
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
              />
            </span>
            , United For{' '}
            <span className="text-accent">Change</span>
          </motion.h2>

          <motion.p
            className="text-gray-500 text-sm sm:text-base md:text-lg leading-relaxed mt-4 max-w-2xl mx-auto"
            variants={fadeUp(0.2)}
          >
            For years, Being Sevak Charitable Trust has been a beacon of hope for underserved communities. 
            We work tirelessly to provide education, healthcare, food security, environmental sustainability, 
            and dignity to thousands of families across India.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <ImageCollage />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <motion.span
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4"
              variants={fadeUp()}
            >
              <Sparkles className="w-3 h-3" />
              Our Story
            </motion.span>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-dark-navy mb-4">
              Building Hope,{' '}
              <span className="text-primary">One Life at a Time</span>
            </h3>

            <div className="space-y-4 text-gray-500 text-sm sm:text-base leading-relaxed">
              <p>
                What started as a small group of passionate individuals has grown into a 
                movement of thousands. From remote villages to urban slums, we reach the 
                most vulnerable communities with life-changing support.
              </p>
              <p>
                Our holistic approach addresses not just immediate needs but creates 
                sustainable pathways out of poverty through education, skill development, 
                healthcare access, and environmental action.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-8">
              {impactData.map((item) => (
                <ImpactItem key={item.label} {...item} delay={0.1 * impactData.indexOf(item)} />
              ))}
            </div>

            <motion.div className="flex flex-wrap items-center gap-3 mt-8" variants={fadeUp(0.4)}>
              <CTAButton href="#volunteer" variant="primary">
                <HandHelping className="w-4 h-4" />
                Join Our Mission
                <ArrowRight className="w-4 h-4" />
              </CTAButton>
              <CTAButton href="#donate" variant="secondary">
                <Heart className="w-4 h-4" />
                Donate Now
              </CTAButton>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-20 md:mb-28"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <VisionMissionCard
            icon={Target}
            title="Our Mission"
            desc="To empower underserved communities through education, healthcare, skill development, and environmental action — creating sustainable change that lasts generations."
            index={0}
            gradient={['#0A4D9B', '#2980b9']}
            delay={0.1}
          />
          <VisionMissionCard
            icon={Eye}
            title="Our Vision"
            desc="A world where every individual has access to basic necessities, dignity, and the opportunity to build a better future for themselves and their communities."
            index={1}
            gradient={['#FFD400', '#f39c12']}
            delay={0.2}
          />
          <VisionMissionCard
            icon={Heart}
            title="Our Values"
            desc="Compassion, integrity, transparency, and community-driven action guide everything we do — ensuring every effort creates meaningful, lasting impact."
            index={2}
            gradient={['#10b981', '#059669']}
            delay={0.3}
          />
        </motion.div>

        <div className="max-w-4xl mx-auto mb-20 md:mb-28">
          <FounderQuote />
        </div>

        <motion.div
          className="text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 className="text-2xl sm:text-3xl font-extrabold text-dark-navy mb-3" variants={fadeUp()}>
            What We Stand For
          </motion.h3>
          <motion.p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto mb-8" variants={fadeUp(0.1)}>
            Our core values shape every decision we make and every community we serve.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="relative p-6 rounded-2xl bg-white/50 border border-gray-100 text-center group cursor-default"
                variants={fadeUp(0.15 * i)}
              >
                <motion.div
                  className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${v.colors[0]}10` }}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <v.icon className="w-5 h-5" style={{ color: v.colors[0] }} />
                </motion.div>
                <h4 className="text-base font-bold text-dark-navy mb-1.5">{v.title}</h4>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div className="flex flex-wrap items-center justify-center gap-3" variants={fadeUp(0.3)}>
            <CTAButton href="#volunteer" variant="primary">
              <HandHelping className="w-4 h-4" />
              Join Our Mission
              <ArrowRight className="w-4 h-4" />
            </CTAButton>
            <CTAButton href="#donate" variant="secondary">
              <Heart className="w-4 h-4" />
              Support Us
            </CTAButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
