import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -6
    const rotateY = ((x - centerX) / centerX) * 6
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.05 * index, duration: 0.5, ease: 'easeOut' }}
      className="h-full px-1 py-2"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-full rounded-2xl bg-white border border-gray-100 shadow-lg overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-2xl group"
        style={{ transformStyle: 'preserve-3d', transition: 'transform 0.1s ease-out' }}
      >
        {/* Glow border on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(10,77,155,0.15), rgba(255,212,0,0.1), rgba(10,77,155,0.15))',
            margin: '-1px',
          }}
        />

        {/* Image */}
        <div className="relative h-44 sm:h-48 overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-110"
            style={{ background: project.gradient }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4">
            <span className="text-xs font-semibold text-white/80 bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
              {project.tag}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5" style={{ transform: 'translateZ(20px)' }}>
          <h3 className="text-base sm:text-lg font-bold text-dark-navy mb-1.5 leading-snug">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
            {project.desc}
          </p>
          <a
            href="#donate"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-accent text-dark-navy text-xs sm:text-sm font-bold rounded-full hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 group/btn"
          >
            <Heart className="w-3.5 h-3.5 fill-dark-navy group-hover/btn:scale-110 transition-transform" />
            <span>Donate Now</span>
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard
