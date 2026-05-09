import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu } from 'lucide-react'
import Logo from './Logo'
import DonateButton from './DonateButton'
import MobileMenu from './MobileMenu'
import { navVariants, navItemVariants } from '../animations'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Impact', href: '#impact' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Volunteer', href: '#volunteer' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeItem, setActiveItem] = useState('Home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <motion.nav
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-2xl shadow-[0_1px_40px_rgba(6,43,91,0.06)] h-20 md:h-[88px]'
            : 'bg-transparent h-20 md:h-[88px]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-full">
          <div className="flex items-center justify-between h-full">
            <Logo />

            <div className="hidden lg:flex items-center justify-center flex-1">
              <div className="flex items-center gap-8 xl:gap-10">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    custom={i}
                    variants={navItemVariants}
                    initial="hidden"
                    animate="visible"
                    onClick={() => setActiveItem(item.label)}
                    className={`relative text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                      activeItem === item.label
                        ? 'text-primary'
                        : 'text-dark-navy/60 hover:text-dark-navy'
                    }`}
                  >
                    {item.label}
                    {activeItem === item.label && (
                      <motion.span
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                        layoutId="navDot"
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      />
                    )}
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:block">
                <DonateButton />
              </div>
              <motion.button
                className="lg:hidden relative w-11 h-11 flex items-center justify-center rounded-xl text-dark-navy hover:bg-dark-navy/5 transition-colors"
                onClick={() => setMobileOpen(true)}
                whileTap={{ scale: 0.9 }}
                aria-label="Open menu"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Menu className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu
            navItems={navItems}
            activeItem={activeItem}
            onItemClick={(label) => {
              setActiveItem(label)
              setMobileOpen(false)
            }}
            onClose={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar