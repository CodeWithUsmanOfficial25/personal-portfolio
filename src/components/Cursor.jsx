import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const x = useMotionValue(-80)
  const y = useMotionValue(-80)
  const smoothX = useSpring(x, { stiffness: 260, damping: 25, mass: .35 })
  const smoothY = useSpring(y, { stiffness: 260, damping: 25, mass: .35 })
  const [active, setActive] = useState(false)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduceMotion) return
    setActive(true)
    const move = event => {
      x.set(event.clientX)
      y.set(event.clientY)
      setHover(Boolean(event.target.closest('a, button, .tilt-card')))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!active) return null
  return <>
    <motion.span className="custom-cursor-dot" style={{ x, y }} />
    <motion.span className={`custom-cursor-ring${hover ? ' is-hover' : ''}`} style={{ x: smoothX, y: smoothY }} />
  </>
}
