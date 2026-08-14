import { useEffect, useRef } from 'react'

export default function HeroKulhad() {
  const ref      = useRef(null)
  const rotation = useRef(0)
  const vel      = useRef(0.3)  // base idle speed
  const raf      = useRef(null)
  const lastY    = useRef(0)
  const floatY   = useRef(0)
  const floatDir = useRef(1)

  useEffect(() => {
    const onScroll = () => {
      const delta = window.scrollY - lastY.current
      vel.current += delta * 0.08
      vel.current = Math.max(-3, Math.min(3, vel.current))
      lastY.current = window.scrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const animate = () => {
      if (ref.current) {
        rotation.current += vel.current * 0.5
        vel.current      += (0.3 - vel.current) * 0.03 // ease back to idle

        floatY.current   += 0.04 * floatDir.current
        if (floatY.current >  10) floatDir.current = -1
        if (floatY.current < -10) floatDir.current =  1

        const speed   = Math.abs(vel.current - 0.3)
        const glow    = Math.min(80, 30 + speed * 3)
        const opacity = Math.min(1, 0.5 + speed * 0.04)

        ref.current.style.transform = `
          rotate(${rotation.current}deg)
          translateY(${floatY.current}px)
        `
        ref.current.style.filter = `
          drop-shadow(0 0 ${glow}px rgba(196,98,45,${opacity}))
          drop-shadow(0 0 ${glow * 0.5}px rgba(232,135,74,${opacity * 0.7}))
        `
      }
      raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf.current)
  }, [])

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: '100%', height: '100%' }}
    >
      {/* Outer glow ring 1 */}
      <div
        className="absolute rounded-full border border-terracotta/15"
        style={{
          width: '120%', height: '120%',
          animation: 'ripple 3s ease-out infinite',
        }}
      />
      {/* Outer glow ring 2 */}
      <div
        className="absolute rounded-full border border-terracotta/10"
        style={{
          width: '140%', height: '140%',
          animation: 'ripple 3s ease-out infinite 1s',
        }}
      />
      {/* Outer glow ring 3 */}
      <div
        className="absolute rounded-full border border-terracotta/5"
        style={{
          width: '160%', height: '160%',
          animation: 'ripple 3s ease-out infinite 2s',
        }}
      />

      {/* Background radial glow */}
      <div
        className="absolute rounded-full"
        style={{
          width: '90%', height: '90%',
          background: 'radial-gradient(circle, rgba(196,98,45,0.15) 0%, transparent 70%)',
          animation: 'pulseGlow 2.5s ease-in-out infinite',
        }}
      />

      {/* The actual logo */}
      <img
        ref={ref}
        src="/logo.png"
        alt="Kulhad Bite"
        style={{
          width:           '100%',
          height:          '100%',
          objectFit:       'contain',
          transformOrigin: 'center center',
          willChange:      'transform, filter',
          position:        'relative',
          zIndex:          10,
        }}
      />
    </div>
  )
}