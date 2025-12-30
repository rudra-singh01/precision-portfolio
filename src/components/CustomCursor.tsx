import { useEffect, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'

export const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  // OUTER RING → slower, smoother
  const outerSpring = { damping: 25, stiffness: 180, mass: 0.6 }
  const outerX = useSpring(cursorX, outerSpring)
  const outerY = useSpring(cursorY, outerSpring)

  // INNER DOT → faster, tighter
  const innerSpring = { damping: 20, stiffness: 300, mass: 0.4 }
  const innerX = useSpring(cursorX, innerSpring)
  const innerY = useSpring(cursorY, innerSpring)

  useEffect(() => {
    // HARD desktop gate (no touch, real hover, real mouse)
    const isDesktop =
      window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(hover: hover)').matches &&
      window.innerWidth >= 1024

    if (!isDesktop) {
      setIsVisible(false)
      return
    }

    setIsVisible(true)

    const handlePointerMove = (e: PointerEvent) => {
      // Kill cursor instantly if not a mouse
      if (e.pointerType !== 'mouse') {
        setIsVisible(false)
        return
      }

      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const handleEnter = () => setIsHovering(true)
    const handleLeave = () => setIsHovering(false)

    const bindHoverEvents = () => {
      document
        .querySelectorAll(
          'a, button, [role="button"], input, textarea, select'
        )
        .forEach(el => {
          el.removeEventListener('mouseenter', handleEnter)
          el.removeEventListener('mouseleave', handleLeave)
          el.addEventListener('mouseenter', handleEnter)
          el.addEventListener('mouseleave', handleLeave)
        })
    }

    bindHoverEvents()

    const observer = new MutationObserver(bindHoverEvents)
    observer.observe(document.body, { childList: true, subtree: true })

    window.addEventListener('pointermove', handlePointerMove)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      observer.disconnect()
    }
  }, [cursorX, cursorY])

  if (!isVisible) return null

  return (
    <>
      {/* OUTER RING */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: outerX,
          y: outerY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            opacity: isHovering ? 1 : 0.45,
            filter: isHovering
              ? 'drop-shadow(0 0 8px rgba(99,102,241,0.35))'
              : 'drop-shadow(0 0 0px rgba(99,102,241,0))',
          }}
          transition={{
            duration: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-10 h-10 rounded-full border border-primary"
        />
      </motion.div>

      {/* INNER DOT */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{
          x: innerX,
          y: innerY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            opacity: isHovering ? 1 : 0.75,
            filter: isHovering
              ? 'drop-shadow(0 0 6px rgba(99,102,241,0.6))'
              : 'drop-shadow(0 0 2px rgba(99,102,241,0.25))',
          }}
          transition={{
            duration: 0.18,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-2.5 h-2.5 rounded-full bg-primary"
        />
      </motion.div>
    </>
  )
}
