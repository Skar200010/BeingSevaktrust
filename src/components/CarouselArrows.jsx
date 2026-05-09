import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const arrowVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.3 + i * 0.1, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

const CarouselArrows = ({ prevClass, nextClass, hideOnMobile = true }) => {
  const baseClasses = `
    absolute top-1/2 -translate-y-1/2 z-20
    w-11 h-11 md:w-12 md:h-12
    rounded-full
    bg-white/80 backdrop-blur-md
    border border-white/40
    shadow-lg shadow-dark-navy/5
    flex items-center justify-center
    transition-all duration-300
    cursor-pointer
    ${hideOnMobile ? 'hidden md:flex' : 'flex'}
  `

  return (
    <>
      <motion.button
        className={`${prevClass} ${baseClasses} left-2 md:-left-4 lg:-left-5`}
        custom={0}
        variants={arrowVariants}
        initial="hidden"
        animate="visible"
        whileHover={{
          scale: 1.1,
          backgroundColor: 'rgba(255,255,255,0.95)',
          boxShadow: '0 8px 30px rgba(10,77,155,0.15)',
          x: -2,
        }}
        whileTap={{ scale: 0.95 }}
        aria-label="Previous"
      >
        <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-dark-navy/60 group-hover:text-primary transition-colors" />
      </motion.button>

      <motion.button
        className={`${nextClass} ${baseClasses} right-2 md:-right-4 lg:-right-5`}
        custom={1}
        variants={arrowVariants}
        initial="hidden"
        animate="visible"
        whileHover={{
          scale: 1.1,
          backgroundColor: 'rgba(255,255,255,0.95)',
          boxShadow: '0 8px 30px rgba(10,77,155,0.15)',
          x: 2,
        }}
        whileTap={{ scale: 0.95 }}
        aria-label="Next"
      >
        <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-dark-navy/60 group-hover:text-primary transition-colors" />
      </motion.button>
    </>
  )
}

export default CarouselArrows