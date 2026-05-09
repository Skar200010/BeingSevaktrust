import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MagneticButton = ({
  children,
  href,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState([])

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPosition({ x: x * 0.35, y: y * 0.35 })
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
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 800)
  }

  const baseClasses =
    variant === 'primary'
      ? 'bg-accent text-dark-navy font-bold shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40'
      : 'bg-white/10 backdrop-blur-sm border border-primary/30 text-primary font-semibold hover:bg-primary/10 hover:border-primary/60'

  return (
    <motion.a
      ref={ref}
      href={href}
      className={`relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full overflow-hidden cursor-pointer transition-colors duration-300 ${baseClasses} ${className}`}
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 350, damping: 12 }}
      {...props}
    >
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
              background:
                variant === 'primary'
                  ? 'rgba(6, 43, 91, 0.25)'
                  : 'rgba(10, 77, 155, 0.2)',
            }}
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 25, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>
      <motion.span
        className="absolute inset-0 rounded-full"
        animate={
          variant === 'primary'
            ? {
                boxShadow: [
                  '0 0 0 0 rgba(255, 212, 0, 0.4)',
                  '0 0 0 14px rgba(255, 212, 0, 0)',
                  '0 0 0 0 rgba(255, 212, 0, 0.4)',
                ],
              }
            : {
                boxShadow: [
                  '0 0 0 0 rgba(10, 77, 155, 0.15)',
                  '0 0 0 10px rgba(10, 77, 155, 0)',
                  '0 0 0 0 rgba(10, 77, 155, 0.15)',
                ],
              }
        }
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </motion.a>
  )
}

export default MagneticButton
