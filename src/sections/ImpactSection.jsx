import { motion } from 'framer-motion'
import { Heart, UtensilsCrossed, TreePine, Users } from 'lucide-react'
import ImpactCard from '../components/ImpactCard'

const impactData = [
  {
    icon: Heart,
    value: 10,
    suffix: 'K+',
    label: 'Lives Impacted',
    desc: 'Families empowered through education, healthcare and social programs.',
  },
  {
    icon: UtensilsCrossed,
    value: 5000,
    suffix: '+',
    label: 'Meals Distributed',
    desc: 'Nutritious meals served to children, elderly and homeless communities.',
  },
  {
    icon: TreePine,
    value: 1000,
    suffix: '+',
    label: 'Trees Planted',
    desc: 'Native saplings planted across urban and rural areas for a greener future.',
  },
  {
    icon: Users,
    value: 200,
    suffix: '+',
    label: 'Volunteers',
    desc: 'Dedicated volunteers driving change across all our mission branches.',
  },
]

const ImpactSection = () => {
  return (
    <section id="impact" className="relative py-16 md:py-24 overflow-hidden bg-white">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/3 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] translate-x-1/2 translate-y-1/2 rounded-full bg-accent/3 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
            <span className="w-1.5 h-1.5 bg-accent rounded-full" />
            Our Impact
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark-navy">
            Measurable <span className="text-primary">Change</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-2">
            Every number represents a life touched and a community strengthened.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {impactData.map((item, i) => (
            <ImpactCard key={item.label} {...item} index={i} />
          ))}
        </div>

        {/* Footer */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p className="text-xs sm:text-sm text-gray-300 flex items-center justify-center gap-2">
            <span className="w-1 h-1 rounded-full bg-accent" />
            Together, we are building a better tomorrow
            <span className="w-1 h-1 rounded-full bg-accent" />
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default ImpactSection
