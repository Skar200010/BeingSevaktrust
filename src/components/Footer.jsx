import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowRight, Send, Heart } from 'lucide-react'

const socialLinks = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: '#',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
]

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Missions', href: '#projects' },
  { label: 'Impact', href: '#impact' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Volunteer', href: '#volunteer' },
  { label: 'Contact', href: '#contact' },
]

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@beingsevak.org', href: 'mailto:hello@beingsevak.org' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: MapPin, label: 'Address', value: 'Mumbai, Maharashtra, India', href: '#' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const itemReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleNewsletter = (e) => {
    e.preventDefault()
    setEmail('')
  }

  return (
    <footer id="contact" className="relative bg-dark-navy overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-accent/3 rounded-full blur-3xl" />
        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(10,77,155,0.5), rgba(255,212,0,0.5), rgba(10,77,155,0.5), transparent)',
          boxShadow: '0 0 12px rgba(255,212,0,0.15), 0 0 40px rgba(10,77,155,0.2)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20 pb-8">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.div className="sm:col-span-2 lg:col-span-4" variants={itemReveal}>
            <motion.a
              href="#"
              className="inline-flex items-center gap-2.5"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative w-10 h-10 md:w-11 md:h-11">
                <div className="absolute inset-0 bg-primary rounded-xl rotate-6 opacity-30" />
                <div className="relative w-full h-full bg-primary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm md:text-base">BS</span>
                </div>
              </div>
              <div>
                <h3 className="text-sm md:text-base font-bold text-white leading-tight">Being Sevak</h3>
                <p className="text-[9px] md:text-[10px] text-accent/70 -mt-0.5 tracking-wide">Charitable Trust</p>
              </div>
            </motion.a>

            <p className="text-white/40 text-sm leading-relaxed mt-4 max-w-xs">
              Dedicated to transforming lives through education, healthcare, environment, and social empowerment across India.
            </p>

            <div className="flex items-center gap-2.5 mt-5">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-accent hover:bg-accent/10 hover:border-accent/30 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div className="sm:col-span-1 lg:col-span-2 lg:col-start-6" variants={itemReveal}>
            <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    className="relative text-white/40 text-sm hover:text-white transition-colors duration-300 inline-block"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.label}
                    <motion.span
                      className="absolute -bottom-0.5 left-0 right-full h-px bg-accent/50"
                      initial={{ right: '100%' }}
                      whileHover={{ right: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="sm:col-span-1 lg:col-span-3" variants={itemReveal}>
            <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Contact Us</h4>
            <ul className="space-y-3.5">
              {contactInfo.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label}>
                    <motion.a
                      href={item.href}
                      className="flex items-start gap-3 group"
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="mt-0.5 shrink-0 text-white/30 group-hover:text-accent transition-colors duration-300">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-white/40 text-sm group-hover:text-white/70 transition-colors duration-300">
                        {item.value}
                      </span>
                    </motion.a>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          <motion.div className="sm:col-span-2 lg:col-span-3" variants={itemReveal}>
            <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Newsletter</h4>
            <p className="text-white/40 text-sm leading-relaxed mb-4">
              Stay updated with our latest missions, impact stories, and upcoming events.
            </p>
            <form onSubmit={handleNewsletter} className="relative">
              <div className="relative flex items-center bg-white/5 rounded-xl border border-white/10 overflow-hidden focus-within:border-accent/40 focus-within:bg-white/10 transition-all duration-300">
                <div className="pl-4 pr-2 text-white/30">
                  <Send className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full py-3 pr-2 bg-transparent text-white text-sm placeholder:text-white/25 outline-none"
                />
                <motion.button
                  type="submit"
                  className="m-1 p-2 rounded-lg bg-accent text-dark-navy shrink-0 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </form>

            <motion.div
              className="flex items-center gap-2 mt-4 text-white/25 text-xs"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <Heart className="w-3 h-3" />
              <span>We respect your inbox. No spam, ever.</span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 md:mt-16 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p className="text-white/25 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} Being Sevak Charitable Trust. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors duration-300">Privacy Policy</a>
            <span className="text-white/10">|</span>
            <a href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors duration-300">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
