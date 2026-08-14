import { useEffect, useRef, useState } from 'react'

export default function PageScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrolled  = window.scrollY
      const total     = document.documentElement.scrollHeight - window.innerHeight
      const pct       = total > 0 ? (scrolled / total) * 100 : 0
      setProgress(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top progress bar */}
      <div
        className="fixed top-0 left-0 z-[60] h-[3px] transition-all duration-100"
        style={{
          width:      `${progress}%`,
          background: 'linear-gradient(to right, #C4622D, #E8874A, #F5D49A)',
          boxShadow:  '0 0 10px rgba(232,135,74,0.8)',
        }}
      />
    </>
  )
}