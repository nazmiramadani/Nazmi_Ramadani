import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Bar progres scroll tipis di bagian paling atas layar
 * yang mengikuti posisi scroll dengan pegas halus (framer-motion).
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-[#2C67ED] via-sky-400 to-[#2C67ED] shadow-[0_0_14px_rgba(44,103,237,0.75)]"
    />
  )
}
