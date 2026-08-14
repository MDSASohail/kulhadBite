import { useEffect, useRef, useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { gsap } from 'gsap'
import HeroKulhad from './HeroKulhad'

const SLIDES = [
  
  {
    img:     '/images/hero-section/people-1.png',
    label:   { en: 'Pure Chai',      hi: 'शुद्ध चाय' },
  },
  {
    img:     '/images/hero-section/people-2.png',
    label:   { en: 'Sip & Eat',      hi: 'पियो और खाओ' },
  },
  {
    img:     '/images/hero-section/people-3.png',
    label:   { en: 'Zero Waste',     hi: 'ज़ीरो वेस्ट' },
  },
]

/* ── Single slide ── */
function Slide({ slide, active, index, lang }) {
  return (
    <div
      className="absolute inset-0 transition-opacity duration-1000"
      style={{ opacity: active === index ? 1 : 0 }}
    >
      {/* Real photo */}
      <img
        src={slide.img}
        alt="Kulhad Bite"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center' }}
      />
      {/* Dark cinematic overlay — heavier at top and bottom */}
      <div className="absolute inset-0"
        style={{
          background: `
            linear-gradient(to bottom,
              rgba(26,10,0,0.75) 0%,
              rgba(26,10,0,0.35) 30%,
              rgba(26,10,0,0.25) 55%,
              rgba(26,10,0,0.70) 85%,
              rgba(26,10,0,0.92) 100%
            )
          `
        }}
      />
      {/* Left side extra gradient for text readability */}
      <div className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(26,10,0,0.65) 0%, transparent 55%)'
        }}
      />
    </div>
  )
}

/* ── Floating photo frame (right side) ── */
function FloatingFrame({ src, alt, style, className }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-2xl border-2 border-terracotta/30
                  shadow-2xl shadow-black/50 ${className}`}
      style={style}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover"/>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent"/>
    </div>
  )
}

export default function Hero() {
  const { t, lang }       = useLang()
  const [active, setActive] = useState(0)
  const [started, setStarted] = useState(false)

  /* text refs */
  const badgeRef  = useRef(null)
  const line1Ref  = useRef(null)
  const line2Ref  = useRef(null)
  const subRef    = useRef(null)
  const pillsRef  = useRef(null)
  const ctasRef   = useRef(null)
  const scrollRef = useRef(null)
  const framesRef = useRef(null)
  const dotsRef   = useRef(null)
  const labelRef  = useRef(null)

  /* ── Auto-slide every 4 seconds ── */
  useEffect(() => {
    const interval = setInterval(() => {
      setActive(a => (a + 1) % SLIDES.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  /* ── Animate slide label on change ── */
  useEffect(() => {
    if (!labelRef.current) return
    gsap.fromTo(labelRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    )
  }, [active])

  /* ── Entry animation on mount ── */
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })

    tl.fromTo(badgeRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(2)' }
    , 0)

    tl.fromTo(line1Ref.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0,  duration: 0.7, ease: 'power3.out' }
    , 0.3)

    tl.fromTo(line2Ref.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0,  duration: 0.7, ease: 'power3.out' }
    , 0.5)

    tl.fromTo(subRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0,  duration: 0.6, ease: 'power2.out' }
    , 0.8)

    tl.fromTo(Array.from(pillsRef.current?.children || []),
      { opacity: 0, scale: 0.85, y: 10 },
      { opacity: 1, scale: 1,    y: 0,
        duration: 0.4, stagger: 0.1, ease: 'back.out(1.5)' }
    , 1.1)

    tl.fromTo(ctasRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 }
    , 1.5)

    tl.fromTo(Array.from(framesRef.current?.children || []),
      { opacity: 0, scale: 0.9, y: 30 },
      { opacity: 1, scale: 1,   y: 0,
        duration: 0.7, stagger: 0.15, ease: 'back.out(1.2)' }
    , 0.6)

    tl.fromTo(dotsRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.4 }
    , 1.8)

    tl.fromTo(scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.4 }
    , 2.0)

    setStarted(true)
    return () => tl.kill()
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden bg-espresso">

      {/* ── BACKGROUND SLIDESHOW ── */}
      <div className="absolute inset-0">
        {SLIDES.map((slide, i) => (
          <Slide key={i} slide={slide} active={active} index={i} lang={lang} />
        ))}
      </div>

      {/* ── FLOATING PHOTO FRAMES (right side, desktop) ── */}
      {/* ── ROTATING KULHAD LOGO (right side desktop) ── */}
      <div className="hidden lg:flex absolute right-0 top-0 bottom-0 w-[45%]
                      items-center justify-center pointer-events-none">
        <div style={{ width: '420px', height: '420px', position: 'relative' }}>
          <HeroKulhad />
        </div>
      </div>

      {/* ── MOBILE: centered logo above text ── */}
      <div className="lg:hidden absolute top-24 left-1/2 -translate-x-1/2
                      pointer-events-none opacity-20"
           style={{ width: '200px', height: '200px' }}>
        <HeroKulhad />
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6
                      min-h-screen flex flex-col justify-center pt-28 pb-20
                      lg:justify-center">

        <div className="max-w-xl">

          {/* Badge */}
          <div
            ref={badgeRef}
            style={{ opacity: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                       border border-terracotta/50 bg-terracotta/15
                       text-sm font-medium text-cream/90 mb-6"
          >
            🌱 {lang === 'hi'
              ? 'सिवान, बिहार से — 100% खाने योग्य कुल्हड़'
              : 'From Siwan, Bihar — 100% Edible Kulhad'}
          </div>

          {/* Headline */}
          <h1 className="flex flex-col gap-2 mb-6">
            <span
              ref={line1Ref}
              style={{ opacity: 0 }}
              className={`section-heading text-5xl sm:text-6xl xl:text-7xl
                          ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}
            >
              {t.hero.headline1}
            </span>
            <span
              ref={line2Ref}
              style={{ opacity: 0 }}
              className={`section-heading text-5xl sm:text-6xl xl:text-7xl
                          ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}
            >
              {t.hero.headline2}
            </span>
          </h1>

          {/* Sub */}
          <p
            ref={subRef}
            style={{ opacity: 0 }}
            className={`text-cream/80 text-lg max-w-md leading-relaxed mb-8
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
          >
            {t.hero.sub}
          </p>

          {/* USP pills */}
          <div ref={pillsRef} className="flex flex-wrap gap-3 mb-8">
            {[
              { icon: '🌱', en: 'Eco-Friendly',  hi: 'इको-फ्रेंडली' },
              { icon: '✋', en: 'Handcrafted',   hi: 'हस्तनिर्मित'  },
              { icon: '♻️', en: 'Zero Waste',    hi: 'ज़ीरो वेस्ट'  },
              { icon: '😋', en: 'Eat the Cup!',  hi: 'कप खाओ!'     },
            ].map(({ icon, en, hi }) => (
              <span
                key={en}
                style={{ opacity: 0 }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full
                            bg-black/30 backdrop-blur-sm
                            border border-terracotta/35 text-cream/85
                            text-sm font-medium
                            ${lang === 'hi' ? 'font-hindi' : ''}`}
              >
                {icon} {lang === 'hi' ? hi : en}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div ref={ctasRef} style={{ opacity: 0 }} className="flex flex-wrap gap-4">
            <a
              href="/products"
              className={`btn-glow px-8 py-4 text-sm font-bold
                          ${lang === 'hi' ? 'font-hindi' : ''}`}
            >
              {t.hero.cta1} →
            </a>
            <a
              href="#story"
              className={`px-8 py-4 rounded-full
                          bg-black/30 backdrop-blur-sm
                          border border-cream/25 text-cream/80
                          hover:border-cream/60 hover:text-cream
                          text-sm font-medium transition-all duration-200
                          ${lang === 'hi' ? 'font-hindi' : ''}`}
            >
              {t.hero.cta2}
            </a>
          </div>
        </div>
      </div>

      {/* ── SLIDE DOTS ── */}
      <div
        ref={dotsRef}
        style={{ opacity: 0 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 lg:left-16 lg:translate-x-0
                   flex gap-2 z-20"
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="rounded-full transition-all duration-400"
            style={{
              width:      i === active ? '32px' : '8px',
              height:     '8px',
              background: i === active ? '#C4622D' : 'rgba(245,212,154,0.35)',
            }}
          />
        ))}
      </div>

      {/* ── Scroll indicator ── */}
      <div
        ref={scrollRef}
        style={{ opacity: 0 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2
                   flex flex-col items-center gap-2 text-cream/50 text-xs z-20"
      >
        <span className={lang === 'hi' ? 'font-hindi' : ''}>{t.hero.scroll}</span>
        <div className="w-5 h-8 rounded-full border border-cream/25
                        flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 bg-terracotta rounded-full animate-bounce"/>
        </div>
      </div>

      {/* ── Mobile: bottom photo strip ── */}
      {/* <div className="lg:hidden absolute bottom-32 left-0 right-0 flex gap-3 px-6 overflow-x-auto
                      scrollbar-none z-10 pointer-events-none">
        {['/images/kulhad-stack.png', '/images/kulhad-friends.png', '/images/kulhad-box.png'].map((src, i) => (
          <div key={i}
            className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden
                       border border-terracotta/30 shadow-lg"
          >
            <img src={src} alt="" className="w-full h-full object-cover"/>
          </div>
        ))}
      </div> */}

    </section>
  )
}



