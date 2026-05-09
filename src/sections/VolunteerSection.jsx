import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, User, Mail, Phone, ArrowRight, Sparkles, HandHelping } from 'lucide-react'

const interests = [
  'Education', 'Healthcare', 'Environment',
  'Women Empowerment', 'Animal Welfare', 'Social Work',
]

const FormInput = ({ label, name, type, value, onChange, onFocus, onBlur, isFocused, icon: Icon }) => (
  <div className="relative">
    <motion.div
      className="absolute -inset-1 rounded-xl opacity-0"
      style={{
        background: 'linear-gradient(135deg, rgba(10,77,155,0.2), rgba(255,212,0,0.15))',
        filter: 'blur(6px)',
      }}
      animate={{ opacity: isFocused ? 1 : 0 }}
      transition={{ duration: 0.35 }}
    />
    <div
      className="relative flex items-center bg-white/90 rounded-xl border transition-all duration-300 h-12"
      style={{
        borderColor: isFocused ? '#0A4D9B' : 'rgba(0,0,0,0.08)',
        boxShadow: isFocused ? '0 0 0 2px rgba(10,77,155,0.08)' : 'none',
      }}
    >
      <div className="pl-4 pr-3 shrink-0 flex items-center justify-center" style={{ color: isFocused ? '#0A4D9B' : '#9CA3AF' }}>
        <Icon className="w-[18px] h-[18px] transition-colors duration-300" />
      </div>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={label}
        className="w-full h-full pr-4 bg-transparent text-dark-navy placeholder:text-gray-400 outline-none text-sm font-medium"
      />
    </div>
  </div>
)

const IllustrationScene = () => (
  <div className="relative w-full max-w-[420px] mx-auto aspect-square">
    {/* Gradient orb backdrop */}
    <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 blur-2xl" />

    {/* Orbiting ring */}
    <div className="absolute inset-[18%] rounded-full border border-dashed border-primary/10" />

    {/* Central icon cluster */}
    <motion.div
      className="absolute inset-[30%] rounded-full bg-white shadow-2xl flex items-center justify-center z-10"
      style={{ boxShadow: '0 0 40px rgba(10,77,155,0.1), 0 0 80px rgba(255,212,0,0.05)' }}
      animate={{ scale: [1, 1.03, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="relative">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-primary to-dark-navy flex items-center justify-center shadow-lg">
          <HandHelping className="w-7 h-7 md:w-8 md:h-8 text-white" />
        </div>
        <motion.div
          className="absolute -top-1 -right-1"
          animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="w-4 h-4 text-accent" />
        </motion.div>
      </div>
    </motion.div>

    {/* Orbiting icon cards */}
    {[
      { icon: Heart, angle: 0, label: 'Care', color: '#e74c3c', delay: 0 },
      { icon: User, angle: 120, label: 'Serve', color: '#0A4D9B', delay: 0.5 },
      { icon: Sparkles, angle: 240, label: 'Inspire', color: '#FFD400', delay: 1 },
    ].map((item, i) => {
      const rad = (item.angle * Math.PI) / 180
      const r = 34
      const x = 50 + Math.cos(rad) * r
      const y = 50 + Math.sin(rad) * r
      return (
        <motion.div
          key={item.label}
          className="absolute"
          style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + item.delay, duration: 0.5, ease: 'easeOut' }}
        >
          <motion.div
            className="flex flex-col items-center gap-1.5"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: item.delay }}
          >
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white shadow-lg border border-gray-100 flex items-center justify-center">
              <item.icon className="w-5 h-5 md:w-6 md:h-6" style={{ color: item.color }} />
            </div>
            <span className="text-[10px] md:text-xs font-semibold text-dark-navy">{item.label}</span>
          </motion.div>
        </motion.div>
      )
    })}

    {/* Connecting lines from center to orbiting icons */}
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
      {[0, 120, 240].map((angle) => {
        const rad = (angle * Math.PI) / 180
        const r = 34
        const x = 50 + Math.cos(rad) * r
        const y = 50 + Math.sin(rad) * r
        return (
          <motion.line
            key={angle}
            x1="50%" y1="50%"
            x2={`${x}%`} y2={`${y}%`}
            stroke="#0A4D9B" strokeWidth="0.5"
            className="opacity-15"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}
          />
        )
      })}
    </svg>
  </div>
)

const VolunteerSection = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '' })
  const [focusedField, setFocusedField] = useState(null)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <section id="volunteer" className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-b from-light-sky/20 via-white to-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 -left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
            <span className="w-1.5 h-1.5 bg-accent rounded-full" />
            Join the Mission
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark-navy">
            Become a <span className="text-primary">Volunteer</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-2">
            Your time and skills can create lasting change. Join our community of changemakers.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          <motion.div
            className="hidden lg:flex lg:col-span-2 items-center justify-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <IllustrationScene />
          </motion.div>

          <motion.div
            className="lg:col-span-3 flex justify-center"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="relative w-full max-w-[520px]">
              <motion.div
                className="relative backdrop-blur-xl bg-white/70 border border-white/50 rounded-3xl shadow-xl p-8 sm:p-10"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

                <div className="relative mb-8 text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl font-bold text-dark-navy">Register Now</h3>
                  <p className="text-gray-400 text-sm mt-1.5">Join us in making a difference.</p>
                </div>

                <form onSubmit={handleSubmit} className="relative space-y-5">
                  <FormInput
                    label="Your Name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    isFocused={focusedField === 'name'}
                    icon={User}
                  />

                  <FormInput
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    isFocused={focusedField === 'email'}
                    icon={Mail}
                  />

                  <FormInput
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    isFocused={focusedField === 'phone'}
                    icon={Phone}
                  />

                  {/* Area of Interest */}
                  <div className="relative">
                    <motion.div
                      className="absolute -inset-1 rounded-xl opacity-0"
                      style={{
                        background: 'linear-gradient(135deg, rgba(10,77,155,0.2), rgba(255,212,0,0.15))',
                        filter: 'blur(6px)',
                      }}
                      animate={{ opacity: focusedField === 'interest' ? 1 : 0 }}
                      transition={{ duration: 0.35 }}
                    />
                    <div
                      className="relative flex items-center bg-white/90 rounded-xl border transition-all duration-300 overflow-hidden h-12"
                      style={{
                        borderColor: focusedField === 'interest' ? '#0A4D9B' : 'rgba(0,0,0,0.08)',
                        boxShadow: focusedField === 'interest' ? '0 0 0 2px rgba(10,77,155,0.08)' : 'none',
                      }}
                    >
                      <div className="pl-4 pr-3 shrink-0 flex items-center justify-center" style={{ color: focusedField === 'interest' ? '#0A4D9B' : '#9CA3AF' }}>
                        <Heart className="w-[18px] h-[18px] transition-colors duration-300" />
                      </div>
                      <select
                        name="interest"
                        value={form.interest}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('interest')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full h-full bg-transparent outline-none text-sm font-medium appearance-none cursor-pointer px-0"
                        style={form.interest ? { color: '#062B5B' } : { color: '#9CA3AF' }}
                      >
                        <option value="" disabled>Area of Interest</option>
                        {interests.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <div className="pr-4 text-gray-400 pointer-events-none flex items-center">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="relative w-full py-4 px-6 bg-accent text-dark-navy font-bold rounded-xl overflow-hidden group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    style={{ boxShadow: '0 8px 30px rgba(255,212,0,0.3)' }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                    />
                    <span className="relative flex items-center justify-center gap-2 text-sm md:text-base">
                      Join Now
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.span>
                    </span>
                  </motion.button>
                </form>

                {/* Footer note */}
                <motion.p
                  className="text-center text-xs text-gray-400 mt-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  We respect your privacy. No spam, ever.
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default VolunteerSection
