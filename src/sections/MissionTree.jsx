import { motion } from 'framer-motion'
import { Trees } from 'lucide-react'
import MissionCard from '../components/MissionCard'
import {
  treeCardReveal,
  treeLineGrow,
  treeConnectorPulse,
  treeMobileCardReveal,
  corePulse,
  coreGlow,
  fastRingRotate,
} from '../animations'

const missions = [
  { icon: '🍲', title: 'Mission Annapurna', desc: 'Food security & nutrition for underserved communities' },
  { icon: '📚', title: 'Mission Vidhya', desc: 'Quality education access for every child' },
  { icon: '💪', title: 'Mission Atma Nirbhar', desc: 'Skill development & self-reliance programs' },
  { icon: '🐾', title: 'Mission Bezubaan', desc: 'Animal welfare & stray care initiatives' },
  { icon: '👩‍🦰', title: 'Mission Aurat', desc: 'Women empowerment & leadership training' },
  { icon: '🏖️', title: 'Mission Beachsevak', desc: 'Coastal cleanup & marine conservation' },
  { icon: '💧', title: 'Project H2', desc: 'Clean water access & sanitation drives' },
  { icon: '🌱', title: 'Sevak Eco Initiative', desc: 'Tree planting & environmental sustainability' },
  { icon: '👶', title: 'Baby Care Center', desc: 'Nutrition & healthcare for infants and mothers' },
  { icon: '🏥', title: 'Dialysis Centre', desc: 'Free dialysis treatment for needy patients' },
]

const R = 30
const cx = 50
const cy = 50

const RadialView = () => {
  const total = missions.length

  return (
    <div className="relative w-full max-w-3xl mx-auto aspect-square hidden md:block">
      {/* SVG lines */}
      <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        {missions.map((_, i) => {
          const a = (360 / total) * i * Math.PI / 180
          const x = cx + Math.sin(a) * R
          const y = cy - Math.cos(a) * R
          return (
            <motion.line
              key={i}
              x1={`${cx}%`} y1={`${cy}%`}
              x2={`${x}%`} y2={`${y}%`}
              stroke="#0A4D9B" strokeWidth="0.6"
              className="opacity-20"
              variants={treeLineGrow}
              initial="hidden" animate="visible" custom={i}
            />
          )
        })}
        {missions.map((_, i) => {
          const a = (360 / total) * i * Math.PI / 180
          const x = cx + Math.sin(a) * R
          const y = cy - Math.cos(a) * R
          return (
            <motion.circle
              key={i}
              cx={`${x}%`} cy={`${y}%`} r="2.5"
              fill="#0A4D9B"
              variants={treeConnectorPulse}
              animate="animate" custom={i}
            />
          )
        })}
      </svg>

      {/* Orbit rings */}
      <div className="absolute rounded-full border border-primary/5" style={{ inset: `${50 - R}%` }} />
      <div className="absolute rounded-full border border-dashed border-primary/5" style={{ inset: `${50 - R - 3}%` }} />

      {/* Mission cards */}
      {missions.map((mission, i) => {
        const a = (360 / total) * i * Math.PI / 180
        const x = cx + Math.sin(a) * R
        const y = cy - Math.cos(a) * R
        return (
          <motion.div
            key={mission.title}
            className="absolute z-10"
            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)', width: '15%' }}
            variants={treeCardReveal}
            initial="hidden" animate="visible" custom={i}
          >
            <MissionCard mission={mission} index={i} layout="radial" />
          </motion.div>
        )
      })}

      {/* Center core */}
      <motion.div
        className="absolute z-20"
        style={{ left: `${cx}%`, top: `${cy}%`, transform: 'translate(-50%, -50%)', width: '13%' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="relative aspect-square">
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(10,77,155,0.15) 0%, transparent 80%)' }}
            variants={corePulse}
            animate="animate"
          />
          <motion.div
            className="relative w-full h-full rounded-full bg-white shadow-xl border-2 border-primary/10 flex flex-col items-center justify-center"
            variants={coreGlow}
            animate="animate"
          >
            {/* Rotating gradient ring */}
            <motion.div
              className="absolute -inset-[3px] rounded-full border-2 border-transparent"
              style={{
                background: 'linear-gradient(180deg, #0A4D9B, transparent, #FFD400) border-box',
                WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
              variants={fastRingRotate}
              animate="animate"
            />
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-primary flex items-center justify-center">
              <Trees className="w-3.5 h-3.5 md:w-[18px] md:h-[18px] text-white" />
            </div>
            <span className="text-[5px] md:text-[7px] font-extrabold text-dark-navy mt-0.5 leading-tight text-center">
              Being Sevak
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

const MobileView = () => {
  return (
    <div className="md:hidden relative px-4">
      <div className="relative">
        <motion.div className="flex justify-center mb-6" variants={treeMobileCardReveal} initial="hidden" animate="visible" custom={0}>
          <div className="w-14 h-14 rounded-full bg-white shadow-lg border-2 border-primary/10 flex flex-col items-center justify-center">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <Trees className="w-4 h-4 text-white" />
            </div>
            <span className="text-[6px] font-extrabold text-dark-navy mt-0.5">Being Sevak</span>
          </div>
        </motion.div>

        <div className="absolute left-[17px] top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 to-primary/5" />

        <div className="space-y-3 pt-2">
          {missions.map((mission, i) => (
            <motion.div
              key={mission.title}
              className="relative flex items-start pl-10"
              variants={treeMobileCardReveal}
              initial="hidden" animate="visible" custom={i + 1}
            >
              <div className="absolute left-[13px] top-4 w-[9px] h-[9px] rounded-full bg-primary border-2 border-white shadow-sm z-10" />
              <div className="flex-1 min-w-0">
                <MissionCard mission={mission} index={i} layout="mobile" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

const MissionTree = () => {
  return (
    <section id="projects" className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-b from-white via-light-sky/20 to-white">
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
            <span className="w-1.5 h-1.5 bg-accent rounded-full" />
            Our Mission Tree
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-dark-navy">
            Branches of <span className="text-primary">Impact</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-2">
            Each mission is a branch of hope, reaching communities across every sector of need.
          </p>
        </motion.div>

        <RadialView />
        <MobileView />
      </div>
    </section>
  )
}

export default MissionTree
