import { useEffect, useRef, useState } from 'react'
import { animate } from 'framer-motion'

const AnimatedCounter = ({ value, suffix = '', delay = 0 }) => {
  const [displayValue, setDisplayValue] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      startedRef.current = true
      const controls = animate(0, value, {
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94],
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      })
      return controls.stop
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [value, delay])

  return (
    <>
      {displayValue}
      <span className="text-accent">{suffix}</span>
    </>
  )
}

export default AnimatedCounter
