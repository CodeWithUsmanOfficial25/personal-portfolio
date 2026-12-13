import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function TiltCard({ children, className = '', as = 'div', ...props }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-.5, .5], [5, -5]), { stiffness: 180, damping: 22 })
  const rotateY = useSpring(useTransform(mx, [-.5, .5], [-5, 5]), { stiffness: 180, damping: 22 })

  const handleMove = event => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set((event.clientX - rect.left) / rect.width - .5)
    my.set((event.clientY - rect.top) / rect.height - .5)
  }
  const reset = () => { mx.set(0); my.set(0) }
  const Component = motion[as] || motion.div

  return (
    <Component
      {...props}
      className={`tilt-card ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d', ...props.style }}
    >
      {children}
    </Component>
  )
}
