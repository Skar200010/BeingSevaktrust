import { motion } from 'framer-motion'
import { X, HandHeart } from 'lucide-react'
import DonateButton from './DonateButton'
import {
  mobileMenuVariants,
  mobileNavItemVariants,
  mobileOverlayVariants,
} from '../animations'

const MobileMenu = ({ navItems, activeItem, onItemClick, onClose }) => {
  return (
    <motion.div className="fixed inset-0 z-50 lg:hidden">
      <motion.div
        className="absolute inset-0 bg-dark-navy/50 backdrop-blur-md"
        variants={mobileOverlayVariants}
        initial="closed"
        animate="open"
        exit="closed"
        onClick={onClose}
      />
      <motion.div
        className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-white/95 backdrop-blur-2xl shadow-2xl border-l border-white/20"
        variants={mobileMenuVariants}
        initial="closed"
        animate="open"
        exit="closed"
      >
        <div className="relative h-full flex flex-col">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-gradient" />

          <div className="flex items-center justify-between px-6 pt-6 pb-4">
            <span className="text-xs font-medium text-dark-navy/40 uppercase tracking-[0.2em]">
              Navigation
            </span>
            <motion.button
              onClick={onClose}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-dark-navy/5 hover:bg-dark-navy/10 text-dark-navy transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-2">
            <div className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  custom={i}
                  variants={mobileNavItemVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  onClick={() => onItemClick(item.label)}
                  className={`relative flex items-center gap-4 px-4 py-3.5 text-base font-medium rounded-xl transition-all duration-200 ${
                    activeItem === item.label
                      ? 'text-white'
                      : 'text-dark-navy/65 hover:text-dark-navy hover:bg-dark-navy/5'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  {activeItem === item.label && (
                    <motion.span
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-primary/90 shadow-lg shadow-primary/20"
                      layoutId="mobilePill"
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-4">
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        activeItem === item.label
                          ? 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]'
                          : 'bg-dark-navy/20'
                      }`}
                    />
                    {item.label}
                  </span>
                  {activeItem === item.label && (
                    <motion.span
                      className="absolute right-4 z-10"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                    >
                      <HandHeart className="w-4 h-4 text-white/70" />
                    </motion.span>
                  )}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="px-6 pb-8 pt-4 border-t border-dark-navy/5">
            <div className="sm:hidden mb-4">
              <DonateButton />
            </div>
            <p className="text-[10px] text-dark-navy/30 text-center tracking-[0.2em] uppercase">
              Being Sevak Charitable Trust
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default MobileMenu