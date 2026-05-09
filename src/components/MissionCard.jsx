import { motion } from 'framer-motion'

const MissionCard = ({ mission, index, layout = 'radial' }) => {
  return (
    <motion.div className="relative group" whileHover={{ scale: 1.05, y: -4, transition: { duration: 0.3 } }}>
      <motion.div
        className="relative w-full h-full rounded-xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-md overflow-hidden cursor-pointer"
        animate={layout === 'radial' ? {
          y: [0, -3 - (index % 4), 0],
          transition: { duration: 3.5 + (index % 3), repeat: Infinity, ease: 'easeInOut', delay: index * 0.15 },
        } : undefined}
      >
        <div className="absolute top-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-primary via-accent to-primary opacity-60" />

        <div className="relative p-2.5 md:p-3 flex flex-col items-center text-center gap-1">
          <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-sm md:text-base shrink-0">
            {mission.icon}
          </div>
          <h3 className="text-[10px] md:text-[11px] font-bold text-dark-navy leading-tight">
            {mission.title}
          </h3>
          <p className="text-[7px] md:text-[8px] text-gray-400 leading-tight line-clamp-2">
            {mission.desc}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default MissionCard
