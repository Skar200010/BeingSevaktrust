import { motion } from 'framer-motion'
import { illustrationVariants, floatAnimation3, leafVariants } from '../animations'

const causes = [
  { label: 'Education', icon: '📚', angle: -40, dist: 110 },
  { label: 'Healthcare', icon: '🏥', angle: 10, dist: 120 },
  { label: 'Women', icon: '👩‍👧', angle: 50, dist: 110 },
  { label: 'Environment', icon: '🌿', angle: -80, dist: 100 },
  { label: 'Animals', icon: '🐾', angle: 80, dist: 105 },
  { label: 'Social', icon: '🤝', angle: -15, dist: 130 },
]

const CauseIcon = ({ cause, index }) => {
  const rad = (cause.angle * Math.PI) / 180
  const cx = 120 + Math.cos(rad) * cause.dist
  const cy = 120 + Math.sin(rad) * cause.dist

  return (
    <motion.g
      custom={index}
      variants={leafVariants}
      initial="hidden"
      animate="visible"
    >
      <circle cx={cx} cy={cy} r={20} fill="white" opacity="0.9" stroke="#DCEEFF" strokeWidth="2" />
      <motion.circle
        cx={cx} cy={cy} r={20}
        className="fill-none stroke-primary/20"
        initial={{ r: 20, opacity: 0 }}
        animate={{ r: 24, opacity: 0 }}
        transition={{ delay: 1.5 + 0.15 * index, duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
      />
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        className="text-base"
      >
        {cause.icon}
      </text>
      <text
        x={cx}
        y={cy + 30}
        textAnchor="middle"
        className="text-[9px] fill-dark-navy font-medium"
        dominantBaseline="central"
      >
        {cause.label}
      </text>
    </motion.g>
  )
}

const MissionIllustration = () => {
  return (
    <motion.div
      className="relative w-full max-w-md mx-auto"
      variants={illustrationVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="w-full aspect-square"
        animate={floatAnimation3}
      >
        <svg
          viewBox="0 0 240 240"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="treeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#DCEEFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#DCEEFF" stopOpacity="0" />
            </radialGradient>
            <filter id="shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.1" />
            </filter>
          </defs>

          <circle cx="120" cy="120" r="100" fill="url(#treeGlow)" />

          <g className="opacity-30" stroke="#0A4D9B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <motion.path
              d="M120 195 L120 135"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
            <motion.path
              d="M120 155 L100 172"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            />
            <motion.path
              d="M120 155 L140 172"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            />
          </g>

          <g className="opacity-15">
            <ellipse cx="120" cy="118" rx="48" ry="44" fill="#0A4D9B" />
            <ellipse cx="120" cy="118" rx="38" ry="34" fill="#0A4D9B" />
            <ellipse cx="120" cy="118" rx="28" ry="24" fill="#0A4D9B" />
          </g>

          <motion.g
            animate={{
              rotate: [0, 4, 0, -4, 0],
              transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{ transformOrigin: '120px 120px' }}
          >
            <circle cx="120" cy="116" r="24" fill="white" opacity="0.95" filter="url(#shadow)" />
            <circle cx="120" cy="116" r="22" className="fill-primary/5" />
            <text
              x="120" y="114"
              textAnchor="middle"
              dominantBaseline="central"
              className="text-[12px] fill-dark-navy font-extrabold"
            >
              Hope
            </text>
            <text
              x="120" y="126"
              textAnchor="middle"
              dominantBaseline="central"
              className="text-[8px] fill-dark-navy opacity-60"
            >
              grows here
            </text>
          </motion.g>

          {causes.map((cause, i) => (
            <CauseIcon key={cause.label} cause={cause} index={i} />
          ))}
        </svg>
      </motion.div>
    </motion.div>
  )
}

export default MissionIllustration
