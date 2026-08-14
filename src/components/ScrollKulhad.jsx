import { useEffect, useRef, useState } from 'react'

export default function ScrollKulhad() {
  const kulhadRef     = useRef(null)
  const wrapperRef    = useRef(null)
  const rotation      = useRef(0)
  const lastScrollY   = useRef(0)
  const velocity      = useRef(0)
  const rafRef        = useRef(null)
  const floatOffset   = useRef(0)
  const floatDir      = useRef(1)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    /* Show after 3 seconds */
    const t = setTimeout(() => setVisible(true), 3000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!visible) return

    const onScroll = () => {
      const currentY = window.scrollY
      const delta    = currentY - lastScrollY.current
      /* Add scroll speed to rotation velocity */
      velocity.current += delta * 0.8
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [visible])

  /* Animation loop */
  useEffect(() => {
    if (!visible) return

    const animate = () => {
      if (kulhadRef.current) {
        /* Apply velocity to rotation */
        rotation.current += velocity.current * 0.3

        /* Friction — slow down over time */
        velocity.current *= 0.88

        /* Idle gentle float rotation when not scrolling */
        if (Math.abs(velocity.current) < 0.5) {
          rotation.current += 0.15
        }

        /* Gentle vertical float */
        floatOffset.current += 0.03 * floatDir.current
        if (floatOffset.current > 8)  floatDir.current = -1
        if (floatOffset.current < -8) floatDir.current =  1

        kulhadRef.current.style.transform = `
          rotate(${rotation.current}deg)
          translateY(${floatOffset.current}px)
        `

        /* Glow intensity based on spin speed */
        const speed   = Math.abs(velocity.current)
        const glowSize = Math.min(60, 20 + speed * 2)
        const glowOpacity = Math.min(0.9, 0.4 + speed * 0.05)
        kulhadRef.current.style.filter = `
          drop-shadow(0 0 ${glowSize}px rgba(196,98,45,${glowOpacity}))
          drop-shadow(0 0 ${glowSize * 0.4}px rgba(232,135,74,${glowOpacity * 0.6}))
        `
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [visible])

  return (
    <div
      ref={wrapperRef}
      className={`fixed z-40 pointer-events-none select-none
                  transition-all duration-1000
                  ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={{
        bottom: '100px',
        left:   '24px',
        width:  '80px',
        height: '80px',
      }}
    >
      <img
        ref={kulhadRef}
        src="/logo.png"
        alt="Kulhad Bite"
        style={{
          width:      '100%',
          height:     '100%',
          objectFit:  'contain',
          transformOrigin: 'center center',
          willChange: 'transform, filter',
          transition: 'opacity 0.5s ease',
        }}
      />
    </div>
  )
}