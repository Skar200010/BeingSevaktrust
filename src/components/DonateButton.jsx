import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const donateVariants = {
  hidden: { opacity: 0, y: -12, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

const DonateButton = () => {
  return (
    <motion.a
      href="#donate"
      variants={donateVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="relative inline-flex items-center gap-2.5 px-5 py-2.5 md:px-6 md:py-3 font-semibold rounded-full overflow-hidden group shadow-xl shadow-accent/20 hover:shadow-accent/40 transition-shadow duration-300"
    >
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-accent via-accent-light to-accent bg-[length:200%_100%]"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            '0 0 0 0 rgba(255, 212, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
            '0 0 0 14px rgba(255, 212, 0, 0), inset 0 1px 0 rgba(255,255,255,0.4)',
            '0 0 0 0 rgba(255, 212, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ transform: 'translateY(100%)' }}
      />
      <span className="relative flex items-center gap-2.5">
        <motion.span
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex"
        >
          <Heart className="w-4 h-4 fill-dark-navy" />
        </motion.span>
        <span className="text-sm md:text-base font-bold text-dark-navy">Donate Now</span>
      </span>
    </motion.a>
  )
}

export default DonateButton
