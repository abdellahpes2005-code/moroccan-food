import { motion, useAnimation, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'

const ScrollReveal = ({ children, threshold = 0.3 }) => {
  const ref = useRef(null)
  const controls = useAnimation()
  const isInView = useInView(ref, { margin: '-100px', amount: threshold })

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, y: 0 })
    }
  }, [controls, isInView])

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32 }} animate={controls} transition={{ duration: 0.6 }}>
      {children}
    </motion.div>
  )
}

export default ScrollReveal
