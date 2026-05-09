import { motion } from 'framer-motion'

const Logo = () => {
  return (
    <motion.a
      href="#"
      className="flex items-center gap-3 shrink-0 group"
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="relative">
        <div className="absolute -inset-1.5 bg-primary/10 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <motion.img
          src="https://beingsevak.org/wp-content/uploads/2023/11/web-logo_20231122_192652_0000_page-0001-scaled-e1700661573587.jpg"
          alt="Being Sevak Charitable Trust"
          className="relative h-9 md:h-10 w-auto object-contain"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
      <div className="flex flex-col">
        <span className="text-sm md:text-base font-bold text-dark-navy leading-tight tracking-tight">
          Being Sevak
        </span>
        <span className="text-[9px] md:text-[10px] text-primary/60 -mt-0.5 tracking-[0.15em] uppercase font-medium">
          Charitable Trust
        </span>
      </div>
    </motion.a>
  )
}

export default Logo
