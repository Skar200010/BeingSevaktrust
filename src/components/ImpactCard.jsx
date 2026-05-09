import { motion } from 'framer-motion'
import AnimatedCounter from './AnimatedCounter'

const ImpactCard = ({ icon: Icon, value, suffix, label, desc, index }) => {
  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: 0.1 * index, duration: 0.5, ease: 'easeOut' }}
    >
      <div className="relative h-full rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary" />

        <div className="p-5 sm:p-6 text-center">
          {/* Icon */}
          <div className="mx-auto mb-3 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
          </div>

          {/* Counter */}
          <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark-navy tabular-nums mb-1">
            <AnimatedCounter value={value} suffix={suffix} delay={0.3 + 0.15 * index} />
          </div>

          {/* Label */}
          <h3 className="text-sm sm:text-base font-bold text-dark-navy mb-1">
            {label}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            {desc}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default ImpactCard
