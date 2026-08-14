import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const { t, lang, toggle } = useLang()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const location = useLocation()

  /* Logo rotation */
  const logoRef      = useRef(null)
  const rotation     = useRef(0)
  const velocity     = useRef(0)
  const lastScrollY  = useRef(0)
  const rafRef       = useRef(null)
  const idleSpeed    = 0.4  // gentle idle spin speed

  /* Scroll handler — adds velocity on scroll */
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      const delta    = currentY - lastScrollY.current

      /* Boost spin based on scroll speed */
      velocity.current += delta * 1.2

      /* Clamp max speed */
      velocity.current = Math.max(-25, Math.min(25, velocity.current))

      lastScrollY.current = currentY
      setScrolled(currentY > 40)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Animation loop */
  useEffect(() => {
    const animate = () => {
      if (logoRef.current) {
        /* Move toward idle speed with friction */
        velocity.current += (idleSpeed - velocity.current) * 0.04

        rotation.current += velocity.current

        /* Glow based on speed above idle */
        const speed   = Math.abs(velocity.current - idleSpeed)
        const glow    = Math.min(24, 6 + speed * 1.5)
        const opacity = Math.min(0.9, 0.3 + speed * 0.06)

        logoRef.current.style.transform = `rotate(${rotation.current}deg)`
        logoRef.current.style.filter    = `drop-shadow(0 0 ${glow}px rgba(196,98,45,${opacity}))`
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  /* Close mobile menu on route change */
  useEffect(() => { setMenuOpen(false) }, [location])

  const links = [
    { to: '/',         label: t.nav.home },
    { to: '/products', label: t.nav.products },
    { to: '/events',   label: t.nav.events },
    { to: '/team',     label: t.nav.team },
    { to: '/contact',  label: t.nav.contact },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-espresso/95 backdrop-blur-md shadow-lg shadow-black/40 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex-shrink-0">
              <img
                ref={logoRef}
                src="/logo.png"
                alt="Kulhad Bite Logo"
                className="w-10 h-10 object-contain"
                style={{
                  transformOrigin: 'center center',
                  willChange:      'transform, filter',
                }}
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className={`font-display font-bold text-lg text-cream tracking-wide
                                ${lang === 'hi' ? 'font-hindi' : ''}`}>
                Kulhad Bite
              </span>
              <span className="text-terracotta text-[10px] font-medium tracking-widest uppercase">
                {t.nav.tagline}
              </span>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(({ to, label }) => {
              const isActive = location.pathname === to ||
                               (to === '/products' && location.pathname.startsWith('/products'))
              return (
                <Link
                  key={to}
                  to={to}
                  className={`nav-link text-sm font-medium transition-colors duration-200
                              ${lang === 'hi' ? 'font-hindi' : ''}
                              ${isActive
                                ? 'text-terracotta active'
                                : 'text-cream/80 hover:text-cream'}`}
                >
                  {label}
                </Link>
              )
            })}
          </div>

          {/* ── Right Controls ── */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggle}
              className="relative flex items-center gap-1 px-3 py-1.5 rounded-full
                         border border-terracotta/40 text-xs font-semibold text-cream/80
                         hover:text-cream hover:border-terracotta transition-all duration-200
                         hover:bg-terracotta/10"
              aria-label="Toggle language"
            >
              <span className={lang === 'en' ? 'text-terracotta' : 'text-cream/50'}>EN</span>
              <span className="text-cream/30">|</span>
              <span className={`font-hindi ${lang === 'hi' ? 'text-terracotta' : 'text-cream/50'}`}>हि</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              className="md:hidden p-2 rounded-lg text-cream hover:text-terracotta transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Drawer ── */}
      <div className={`fixed inset-0 z-40 transition-all duration-400 md:hidden
                       ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>

        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm
                      transition-opacity duration-300
                      ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Drawer Panel */}
        <div className={`absolute top-0 right-0 h-full w-72
                         bg-chocolate border-l border-terracotta/20
                         flex flex-col pt-24 pb-10 px-8 gap-6
                         transition-transform duration-400
                         ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>

          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-terracotta/10
                          rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          {/* Rotating logo in drawer */}
          <div className="flex justify-center mb-2">
            <div className="w-16 h-16">
              <img
                src="/logo.png"
                alt="Kulhad Bite"
                className="w-full h-full object-contain"
                style={{
                  animation: 'rotateSlow 6s linear infinite',
                  filter: 'drop-shadow(0 0 12px rgba(196,98,45,0.6))',
                }}
              />
            </div>
          </div>

          {links.map(({ to, label }, i) => (
            <Link
              key={to}
              to={to}
              style={{ transitionDelay: `${i * 50}ms` }}
              className={`text-xl font-semibold transition-all duration-300
                          border-b border-terracotta/10 pb-4
                          ${lang === 'hi' ? 'font-hindi' : 'font-display'}
                          ${menuOpen
                            ? 'translate-x-0 opacity-100'
                            : 'translate-x-8 opacity-0'}
                          ${location.pathname === to
                            ? 'text-terracotta'
                            : 'text-cream/80 hover:text-terracotta'}`}
            >
              {label}
            </Link>
          ))}

          {/* Language toggle in drawer */}
          <button
            onClick={toggle}
            className="mt-4 self-start flex items-center gap-2 px-4 py-2
                       rounded-full border border-terracotta/30 text-sm
                       font-semibold hover:bg-terracotta/10 transition-colors"
          >
            <span className={lang === 'en' ? 'text-terracotta' : 'text-cream/40'}>English</span>
            <span className="text-cream/20">|</span>
            <span className={`font-hindi ${lang === 'hi' ? 'text-terracotta' : 'text-cream/40'}`}>हिंदी</span>
          </button>

          {/* Social links */}
          <div className="mt-auto flex gap-4">
            {['instagram','facebook','youtube'].map(s => (
              <a
                key={s}
                href={`https://${s}.com/kulhadbite`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-terracotta/30
                           flex items-center justify-center text-cream/60
                           hover:text-terracotta hover:border-terracotta
                           transition-colors text-xs font-bold"
              >
                {s[0].toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}