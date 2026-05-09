import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  illustrationContainerVariants,
  corePulse,
  coreGlow,
  ringRotate,
  fastRingRotate,
  orbitRingPulse,
  nodeEntry,
  nodeFloat,
  nodeHover,
  pulseRingExpand,
} from '../animations'

const nodes = [
  { label: 'Education', icon: '📚', angle: 0 },
  { label: 'Healthcare', icon: '🏥', angle: 60 },
  { label: 'Women', icon: '👩‍👧', angle: 120 },
  { label: 'Environment', icon: '🌿', angle: 180 },
  { label: 'Animals', icon: '🐾', angle: 240 },
  { label: 'Social', icon: '🤝', angle: 300 },
]

const R = 34
const coreInset = 30
const ringInset = 50 - R

const OrbitNode = ({ node, index, onHover, hoveredIndex }) => {
  const rad = (node.angle * Math.PI) / 180
  const xPct = 50 + Math.cos(rad) * R
  const yPct = 50 + Math.sin(rad) * R
  const isHovered = hoveredIndex === index

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${xPct}%`,
        top: `${yPct}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: isHovered ? 20 : 10,
      }}
      variants={nodeEntry}
      initial="hidden"
      animate="visible"
      custom={index}
    >
      <motion.div
        className="flex flex-col items-center gap-1 cursor-pointer"
        variants={nodeFloat}
        animate="animate"
        custom={index}
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
        style={{ width: '4.5vw', maxWidth: '64px', minWidth: '52px' }}
      >
        <motion.div
          className="relative w-full aspect-square rounded-2xl bg-white shadow-lg border border-light-sky/60 flex items-center justify-center"
          variants={nodeHover}
          initial="rest"
          whileHover="hover"
        >
          <motion.svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 64 64"
          >
            <motion.circle
              cx="32" cy="32" r="28"
              fill="none"
              stroke="#0A4D9B"
              strokeWidth="1.5"
              variants={pulseRingExpand}
              animate="animate"
              custom={index}
            />
          </motion.svg>
          <span className="text-lg sm:text-xl md:text-2xl leading-none">{node.icon}</span>
        </motion.div>
        <span className={`text-[9px] md:text-xs font-semibold text-dark-navy text-center leading-tight transition-colors duration-300 ${
          isHovered ? 'text-primary' : ''
        }`}>
          {node.label}
        </span>
      </motion.div>
    </motion.div>
  )
}

const OrbitSystem = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <motion.div
      className="relative w-full max-w-[260px] sm:max-w-xs md:max-w-sm mx-auto select-none"
      variants={illustrationContainerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="relative w-full aspect-square">
        {/* Outer glow */}
        <motion.div
          className="absolute inset-[6%] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(10,77,155,0.05) 0%, transparent 70%)',
          }}
          variants={orbitRingPulse}
          animate="animate"
        />

        {/* Solid orbit ring (aligned with node centers) */}
        <div
          className="absolute rounded-full border border-primary/10"
          style={{ inset: `${ringInset}%` }}
        />

        {/* Dashed orbit ring */}
        <div
          className="absolute rounded-full border border-dashed border-primary/8"
          style={{ inset: `${ringInset}%` }}
        />

        {/* Rotating gradient ring */}
        <motion.div
          className="absolute rounded-full border-2 border-transparent"
          style={{
            inset: `${ringInset}%`,
            borderImage: 'linear-gradient(90deg, #0A4D9B, #FFD400, #0A4D9B) 1',
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
          }}
          variants={ringRotate}
          animate="animate"
        />

        {/* Radial lines from center to ring */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ inset: `${ringInset}%` }}
        >
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <div
              key={angle}
              className="absolute top-1/2 left-1/2 w-px origin-top"
              style={{
                height: '50%',
                transform: `rotate(${angle}deg)`,
                background: 'linear-gradient(to top, rgba(10,77,155,0.08), transparent)',
              }}
            />
          ))}
        </div>

        {/* Center core glow backdrop */}
        <motion.div
          className="absolute rounded-full flex items-center justify-center z-10"
          style={{
            inset: `${coreInset}%`,
            background: 'radial-gradient(circle, rgba(10,77,155,0.07) 0%, transparent 80%)',
          }}
          variants={corePulse}
          animate="animate"
        >
          {/* Center circle */}
          <motion.div
            className="relative w-full h-full rounded-full bg-white shadow-xl flex flex-col items-center justify-center"
            variants={coreGlow}
            animate="animate"
            style={{ boxShadow: '0 0 30px rgba(10, 77, 155, 0.15), 0 0 60px rgba(255, 212, 0, 0.05)' }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

            {/* Rotating gradient ring around core */}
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

            <span
              className="text-[clamp(14px,3vw,22px)] font-extrabold text-dark-navy leading-none"
              style={{ letterSpacing: '-0.02em' }}
            >
              Hope
            </span>
            <span className="text-[clamp(7px,1.4vw,10px)] text-primary/70 font-medium mt-0.5 leading-none">
              grows here
            </span>
          </motion.div>
        </motion.div>

        {/* Orbital nodes */}
        {nodes.map((node, i) => (
          <OrbitNode
            key={node.label}
            node={node}
            index={i}
            onHover={setHoveredIndex}
            hoveredIndex={hoveredIndex}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default OrbitSystem
