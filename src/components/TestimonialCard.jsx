import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const avatarGradients = [
  'from-primary to-blue-600',
  'from-accent to-amber-500',
  'from-emerald-500 to-teal-600',
  'from-violet-500 to-purple-600',
  'from-rose-500 to-pink-600',
  'from-cyan-500 to-blue-600',
  'from-orange-500 to-red-500',
  'from-teal-400 to-emerald-600',
]

const cardFloats = [0, -4, -2, -5, -3, -6, -1, -4]

const TestimonialCard = ({ testimonial, index }) => {
  const initials = testimonial.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <motion.div
      className="h-full px-1 py-3"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: 0.06 * index, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        className="relative h-full rounded-2xl bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg overflow-hidden group cursor-default"
        animate={{ y: [0, cardFloats[index % cardFloats.length], 0] }}
        transition={{ duration: 5 + (index % 3), repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
      >
        <motion.div
          className="absolute inset-0 rounded-2xl"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ background: 'linear-gradient(135deg, rgba(10,77,155,0.04), rgba(255,212,0,0.03))' }}
        />

        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-80"
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + 0.06 * index, duration: 0.6, ease: 'easeOut' }}
        />

        <motion.div
          className="relative p-6 md:p-7 flex flex-col h-full"
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <motion.div
            className="mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + 0.06 * index, duration: 0.4, ease: 'easeOut', type: 'spring', stiffness: 200 }}
          >
            <div className="relative">
              <Quote className="w-9 h-9 text-primary/10" />
              <Quote className="absolute top-0.5 left-0.5 w-8 h-8 text-primary/20" />
            </div>
          </motion.div>

          <p className="text-sm md:text-base text-gray-600 leading-relaxed flex-1 mb-6 italic font-[450]">
            &ldquo;{testimonial.quote}&rdquo;
          </p>

          <div className="flex items-center gap-3.5 mt-auto pt-2 border-t border-gray-100/80">
            <div className="relative shrink-0">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${avatarGradients[index % avatarGradients.length]} flex items-center justify-center text-white text-sm font-bold shadow-md`}>
                {initials}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-accent rounded-full border-2 border-white flex items-center justify-center">
                <svg className="w-2 h-2 text-dark-navy" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z" />
                </svg>
              </div>
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-bold text-dark-navy truncate">
                {testimonial.name}
              </h4>
              <p className="text-xs text-gray-400 truncate font-medium">
                {testimonial.role}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default TestimonialCard
