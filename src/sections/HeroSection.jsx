import { motion } from 'framer-motion'
import { ArrowRight, Heart } from 'lucide-react'
import AnimatedBackground from '../components/AnimatedBackground'
import MagneticButton from '../components/MagneticButton'
import OrbitSystem from '../components/OrbitSystem'
import AnimatedCounter from '../components/AnimatedCounter'
import {
  heroContainerVariants,
  heroBadgeReveal,
  heroWordReveal,
  heroSubtextVariants,
  heroCtaVariants,
  scrollIndicatorVariants,
  scrollDotVariants,
} from '../animations'

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      <AnimatedBackground />

      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-20 items-center">
          {/* ─── LEFT ─── */}
          <div className="text-center lg:text-left">
            <motion.div className="mb-6 inline-block" variants={heroBadgeReveal}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20 shadow-sm">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
                  <span className="relative w-2 h-2 bg-accent rounded-full" />
                </span>
                Being Sevak Charitable Trust
              </span>
            </motion.div>

            <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-dark-navy leading-[1.05] mb-6 overflow-hidden tracking-tight">
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  variants={heroWordReveal}
                  custom={0}
                >
                  Together
                </motion.span>{' '}
                <motion.span
                  className="inline-block"
                  variants={heroWordReveal}
                  custom={1}
                >
                  We
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  variants={heroWordReveal}
                  custom={2}
                >
                  Create
                </motion.span>{' '}
                <motion.span
                  className="inline-block"
                  variants={heroWordReveal}
                  custom={3}
                >
                  Hope
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="text-base sm:text-lg md:text-xl text-gray-500 leading-relaxed max-w-md mx-auto lg:mx-0 mb-10"
              variants={heroSubtextVariants}
            >
              Supporting education, healthcare, women empowerment, environment,
              animal welfare, and social upliftment.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center lg:justify-start"
              variants={heroCtaVariants}
            >
              <MagneticButton href="#projects" variant="primary">
                <span>Explore Missions</span>
                <motion.span
                  className="inline-flex"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </MagneticButton>

              <MagneticButton href="#donate" variant="secondary">
                <motion.span
                  className="inline-flex"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Heart className="w-5 h-5" />
                </motion.span>
                <span>Donate Now</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              className="mt-14"
              variants={heroSubtextVariants}
            >
              <div className="flex items-center justify-center lg:justify-start gap-0">
                <div className="flex flex-col items-center lg:items-start min-w-[80px] sm:min-w-[100px]">
                  <span className="text-xl sm:text-2xl md:text-3xl font-bold text-dark-navy tabular-nums">
                    <AnimatedCounter value={10} suffix="K+" />
                  </span>
                  <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 font-medium whitespace-nowrap">
                    Lives Impacted
                  </span>
                </div>
                <div className="w-px h-8 sm:h-10 bg-gray-200 mx-3 sm:mx-10" />
                <div className="flex flex-col items-center lg:items-start min-w-[60px] sm:min-w-[80px]">
                  <span className="text-xl sm:text-2xl md:text-3xl font-bold text-dark-navy tabular-nums">
                    <AnimatedCounter value={25} suffix="+" />
                  </span>
                  <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 font-medium">
                    Projects
                  </span>
                </div>
                <div className="w-px h-8 sm:h-10 bg-gray-200 mx-3 sm:mx-10" />
                <div className="flex flex-col items-center lg:items-start min-w-[80px] sm:min-w-[100px]">
                  <span className="text-xl sm:text-2xl md:text-3xl font-bold text-dark-navy tabular-nums">
                    <AnimatedCounter value={500} suffix="+" />
                  </span>
                  <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 font-medium">
                    Volunteers
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ─── RIGHT ─── */}
          <div className="relative flex items-center justify-center mt-6 lg:mt-0">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[90%] aspect-square rounded-full bg-gradient-to-r from-primary/3 via-transparent to-accent/3 blur-2xl" />
            </div>
            <OrbitSystem />
          </div>
        </div>
      </motion.div>

      {/* ─── Scroll Indicator ─── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <motion.div
          className="w-5 h-8 border-2 border-primary/15 rounded-full flex justify-center"
          variants={scrollIndicatorVariants}
          animate="animate"
        >
          <motion.div
            className="w-1 h-2.5 bg-primary/30 rounded-full mt-2"
            variants={scrollDotVariants}
            animate="animate"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
