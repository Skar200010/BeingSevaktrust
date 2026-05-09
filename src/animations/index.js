// ─── Navbar ───────────────────────────────────────────
export const navVariants = {
  hidden: { y: -120, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const navItemVariants = {
  hidden: { y: -24, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.1 * i + 0.2,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

export const mobileMenuVariants = {
  closed: {
    x: '100%',
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  open: {
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export const mobileNavItemVariants = {
  closed: { x: 48, opacity: 0 },
  open: (i) => ({
    x: 0,
    opacity: 1,
    transition: {
      delay: 0.05 * i + 0.15,
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

export const mobileOverlayVariants = {
  closed: { opacity: 0, transition: { duration: 0.3 } },
  open: { opacity: 1, transition: { duration: 0.3 } },
}

export const underlineVariants = {
  rest: { scaleX: 0, opacity: 0 },
  hover: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

// ─── Hero ─────────────────────────────────────────────
export const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, staggerChildren: 0.12 },
  },
}

export const heroBadgeReveal = {
  hidden: { y: 20, opacity: 0, scale: 0.95 },
  visible: {
    y: 0, opacity: 1, scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const heroWordReveal = {
  hidden: { y: 70, opacity: 0, rotateX: -20 },
  visible: {
    y: 0, opacity: 1, rotateX: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const heroSubtextVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0, opacity: 1,
    transition: { duration: 0.7, delay: 0.4, ease: 'easeOut' },
  },
}

export const heroCtaVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0, opacity: 1,
    transition: { duration: 0.6, delay: 0.7, ease: 'easeOut' },
  },
}

export const heroStatsVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0, opacity: 1,
    transition: { duration: 0.6, delay: 1, ease: 'easeOut' },
  },
}

export const statItemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.9 },
  visible: (i) => ({
    y: 0, opacity: 1, scale: 1,
    transition: { delay: 1.2 + 0.15 * i, duration: 0.5, ease: 'easeOut' },
  }),
}

// ─── Hero Orbit ───────────────────────────────────────
export const illustrationContainerVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1, scale: 1,
    transition: { duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const corePulse = {
  animate: {
    scale: [1, 1.04, 1],
    opacity: [0.9, 1, 0.9],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
}

export const coreGlow = {
  animate: {
    boxShadow: [
      '0 0 30px rgba(10, 77, 155, 0.15), 0 0 60px rgba(255, 212, 0, 0.05)',
      '0 0 50px rgba(10, 77, 155, 0.25), 0 0 100px rgba(255, 212, 0, 0.10)',
      '0 0 30px rgba(10, 77, 155, 0.15), 0 0 60px rgba(255, 212, 0, 0.05)',
    ],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
}

export const ringRotate = {
  animate: {
    rotate: 360,
    transition: { duration: 30, repeat: Infinity, ease: 'linear' },
  },
}

export const fastRingRotate = {
  animate: {
    rotate: 360,
    transition: { duration: 20, repeat: Infinity, ease: 'linear' },
  },
}

export const orbitRingPulse = {
  animate: {
    scale: [1, 1.02, 1],
    opacity: [0.2, 0.35, 0.2],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
}

export const nodeEntry = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i) => ({
    scale: 1, opacity: 1,
    transition: { delay: 0.8 + 0.12 * i, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export const nodeHover = {
  rest: { scale: 1 },
  hover: { scale: 1.15, transition: { duration: 0.3, ease: 'easeOut' } },
}

export const nodeGlow = {
  rest: { boxShadow: '0 0 0px rgba(10, 77, 155, 0)' },
  hover: {
    boxShadow: '0 0 25px rgba(10, 77, 155, 0.3), 0 0 50px rgba(10, 77, 155, 0.1)',
    transition: { duration: 0.3 },
  },
}

export const nodeFloat = {
  animate: (i) => ({
    y: [0, -6, 0, 4, 0],
    transition: {
      duration: 4 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.3,
    },
  }),
}

export const pulseRingExpand = {
  animate: (i) => ({
    r: [20, 32],
    opacity: [0.4, 0],
    transition: { duration: 2.5, repeat: Infinity, delay: i * 0.4, ease: 'easeOut' },
  }),
}

export const connectionLineDraw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1, opacity: 0.3,
    transition: { duration: 1.2, delay: 0.5, ease: 'easeInOut' },
  },
}

export const counterVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

// ─── Mission Tree ─────────────────────────────────────
export const treeSectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, staggerChildren: 0.08 },
  },
}

export const treeCardReveal = {
  hidden: { scale: 0.6, opacity: 0, y: 40 },
  visible: (i) => ({
    scale: 1, opacity: 1, y: 0,
    transition: {
      delay: 0.3 + 0.08 * i,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

export const treeCardHover = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
  },
  hover: {
    scale: 1.06,
    y: -8,
    boxShadow: '0 20px 40px rgba(10,77,155,0.15), 0 0 30px rgba(10,77,155,0.08)',
    transition: { duration: 0.35, ease: 'easeOut' },
  },
}

export const treeCardFloat = {
  animate: (i) => ({
    y: [0, -5 - (i % 4), 0],
    transition: {
      duration: 3.5 + (i % 3),
      repeat: Infinity,
      ease: 'easeInOut',
      delay: i * 0.15,
    },
  }),
}

export const treeLineGrow = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i) => ({
    pathLength: 1,
    opacity: 0.25,
    transition: {
      delay: 0.4 + 0.08 * i,
      duration: 0.6,
      ease: 'easeInOut',
    },
  }),
}

export const treeConnectorPulse = {
  animate: (i) => ({
    r: [3, 6, 3],
    opacity: [0.5, 0.15, 0.5],
    transition: {
      duration: 2 + (i % 3),
      repeat: Infinity,
      ease: 'easeInOut',
      delay: i * 0.2,
    },
  }),
}

export const treeMobileCardReveal = {
  hidden: { x: -40, opacity: 0, scale: 0.95 },
  visible: (i) => ({
    x: 0, opacity: 1, scale: 1,
    transition: {
      delay: 0.1 * i,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

export const treeMobileLineGrow = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: (i) => ({
    scaleY: 1, opacity: 1,
    transition: { delay: 0.05 * i, duration: 0.6, ease: 'easeInOut' },
  }),
}

// ─── Impact Section ──────────────────────────────────
export const impactCardHover = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.04,
    y: -6,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
}

export const impactCardFloat = {
  animate: (i) => ({
    y: [0, -4 - (i % 3), 0],
    transition: {
      duration: 4 + (i % 2),
      repeat: Infinity,
      ease: 'easeInOut',
      delay: i * 0.25,
    },
  }),
}

// ─── Background ───────────────────────────────────────
export const blobMorph = (delay = 0) => ({
  animate: {
    scale: [1, 1.18, 1, 0.92, 1],
    rotate: [0, 35, 70, 35, 0],
    borderRadius: ['40% 60% 60% 40%', '50% 50% 40% 60%', '60% 40% 50% 50%', '40% 60% 50% 50%', '40% 60% 60% 40%'],
    transition: { duration: 14, repeat: Infinity, ease: 'easeInOut', delay: -delay },
  },
})

export const floatingParticle = (i) => ({
  animate: {
    y: [0, -30 - (i % 20), 0],
    x: [0, 10 + (i % 15), 0],
    opacity: [0.15, 0.4, 0.15],
    transition: { duration: 5 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 },
  },
})

export const beamSlide = (duration, delay) => ({
  animate: {
    y: ['-100%', '100%'],
    transition: { duration, repeat: Infinity, ease: 'linear', delay },
  },
})

export const scrollIndicatorVariants = {
  animate: { y: [0, 5, 0], transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } },
}

export const scrollDotVariants = {
  animate: { y: [0, 12, 0], transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } },
}
