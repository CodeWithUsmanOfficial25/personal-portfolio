import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

const shapes = [
  { type: 'ring', x: '8%', y: '18%', size: 74, delay: 0 },
  { type: 'cube', x: '86%', y: '14%', size: 34, delay: 1.2 },
  { type: 'ring', x: '92%', y: '56%', size: 112, delay: 2.1 },
  { type: 'diamond', x: '14%', y: '72%', size: 28, delay: .7 },
  { type: 'cube', x: '73%', y: '84%', size: 48, delay: 1.7 },
  { type: 'diamond', x: '48%', y: '9%', size: 18, delay: 2.8 },
  { type: 'ring', x: '38%', y: '91%', size: 52, delay: 1.1 },
  { type: 'cube', x: '3%', y: '48%', size: 24, delay: 2.4 },
]

export default function SceneEffects() {
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 35, damping: 18 })
  const y = useSpring(py, { stiffness: 35, damping: 18 })

  useEffect(() => {
    const move = event => {
      px.set((event.clientX / window.innerWidth - .5) * 22)
      py.set((event.clientY / window.innerHeight - .5) * 22)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [px, py])

  return (
    <div className="ambient-scene" aria-hidden="true">
      <motion.div className="ambient-scene-inner" style={{ x, y }}>
        <div className="ambient-glow ambient-glow-one" />
        <div className="ambient-glow ambient-glow-two" />
        {shapes.map((shape, index) => (
          <motion.span
            key={index}
            className={`ambient-shape ambient-${shape.type}`}
            style={{ left: shape.x, top: shape.y, width: shape.size, height: shape.size }}
            animate={{ y: [0, -16, 0], rotate: [0, shape.type === 'ring' ? 180 : 90, 360], opacity: [.18, .42, .18] }}
            transition={{ duration: 13 + index * 1.7, delay: shape.delay, repeat: Infinity, ease: 'linear' }}
          />
        ))}
        {Array.from({ length: 34 }, (_, index) => (
          <motion.i
            key={`p-${index}`}
            className="ambient-particle"
            style={{ left: `${(index * 37) % 100}%`, top: `${(index * 61) % 100}%` }}
            animate={{ y: [0, -24 - (index % 5) * 5, 0], opacity: [.08, .48, .08], scale: [1, 1.5, 1] }}
            transition={{ duration: 5 + (index % 7), delay: (index % 9) * .3, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </motion.div>
    </div>
  )
}
