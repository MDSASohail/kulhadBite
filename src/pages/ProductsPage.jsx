import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LanguageContext'

function KulhadCard({ item, lang, learnMore, moqLabel, index }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const coatingMap = {
    'classic-clay': null,
    'chocolate': 'choco',
    'elaichi': 'elaichi',
  }
  const coating = coatingMap[item.id]

  return (
  <div
    ref={ref}
    className={`glass-card overflow-hidden group cursor-pointer
                transition-all duration-700
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
    style={{ transitionDelay: `${index * 150}ms` }}
  >
    {/* ── Visual ── */}
    <div
      className="relative w-full h-[350px] overflow-hidden"
      style={{
        background: `radial-gradient(
          ellipse at center,
          ${item.accent}18 0%,
          transparent 70%
        )`,
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100
                   transition-opacity duration-700"
        style={{
          background: `radial-gradient(
            ellipse at center,
            ${item.accent}30 0%,
            transparent 65%
          )`,
        }}
      />

      {/* Image */}
      <div
        className="absolute inset-0 z-10
                   transition-transform duration-500
                   group-hover:scale-[1.03]"
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Badge */}
      {/* <div
        className="absolute top-3 left-3 z-20
                   px-3 py-1 rounded-full text-xs font-bold"
        style={{
          background: `${item.accent}22`,
          border: `1px solid ${item.accent}55`,
          color: item.accent,
        }}
      >
        {item.badge}
      </div> */}
    </div>

    {/* ── Content ── */}
    <div className="p-5 flex flex-col gap-3">

      {/* Name */}
      <div>
        <h3
          className={`font-display font-bold text-xl text-cream
                      ${lang === 'hi' ? 'font-hindi' : ''}`}
        >
          {item.name}
        </h3>

        <p
          className={`text-sm font-medium italic mt-0.5
                      ${lang === 'hi' ? 'font-hindi' : ''}`}
          style={{ color: item.accent }}
        >
          {item.tagline}
        </p>
      </div>

      {/* Description */}
      {/* <p
        className={`text-cream/60 text-sm leading-relaxed line-clamp-3
                    ${lang === 'hi' ? 'font-hindi' : ''}`}
      >
        {item.desc}
      </p> */}

      {/* Features */}
      {/* <div className="flex flex-wrap gap-2">
        {item.features.map(f => (
          <span
            key={f}
            className={`text-xs px-2 py-1 rounded-full bg-espresso
                        border border-terracotta/20 text-cream/60
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
          >
            {f}
          </span>
        ))}
      </div> */}

      {/* MOQ + CTA */}
      <div
        className="flex items-center justify-between
                   pt-3 border-t border-terracotta/10"
      >
        {/* <div>
          <p
            className={`text-[11px] text-cream/40
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
          >
            {moqLabel}
          </p>

          <p
            className={`text-sm font-bold text-cream
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
          >
            {item.moq}
          </p>
        </div> */}

        <Link
          to={`/products/${item.id}`}
          className={`btn-glow px-4 py-2 text-sm
                      ${lang === 'hi' ? 'font-hindi' : ''}`}
        >
          {learnMore} →
        </Link>
      </div>
    </div>
  </div>
)
}

/* ── Inline Kulhad SVG ── */
function KulhadSVG({ id, color, accent, coating }) {
  const uid = `pl-${id}`
  return (
    <svg viewBox="0 0 200 230" width="100%" height="100%"
      style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id={`cg-${uid}`} cx="35%" cy="25%">
          <stop offset="0%" stopColor="#FFB366" />
          <stop offset="30%" stopColor="#E8874A" />
          <stop offset="70%" stopColor={color} />
          <stop offset="100%" stopColor="#7A3A10" />
        </radialGradient>
        <radialGradient id={`lq-${uid}`} cx="50%" cy="30%">
          <stop offset="0%" stopColor="#FF9A50" />
          <stop offset="100%" stopColor="#8B2500" />
        </radialGradient>
        <clipPath id={`cp-${uid}`}>
          <path d="M42,72 L30,195 Q30,205 42,205 L158,205 Q170,205 170,195 L158,72 Z" />
        </clipPath>
        <pattern id={`wf-${uid}`} x="0" y="0" width="13" height="13" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="13" y2="13" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
          <line x1="13" y1="0" x2="0" y2="13" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Shadow */}
      <ellipse cx="100" cy="216" rx="60" ry="7" fill="rgba(0,0,0,0.4)" />

      {/* Cup body */}
      <path d="M42,72 L30,195 Q30,205 42,205 L158,205 Q170,205 170,195 L158,72 Z"
        fill={`url(#cg-${uid})`} />
      <path d="M42,72 L30,195 Q30,205 42,205 L158,205 Q170,205 170,195 L158,72 Z"
        fill={`url(#wf-${uid})`} opacity="0.25" />

      {/* Liquid */}
      <g clipPath={`url(#cp-${uid})`}>
        <rect x="30" y="140" width="140" height="65" fill={`url(#lq-${uid})`} />
        <ellipse cx="100" cy="142" rx="62" ry="8" fill="#FF9A50" opacity="0.7">
          <animate attributeName="ry" values="8;11;8" dur="2s" repeatCount="indefinite" />
        </ellipse>
      </g>

      {/* Chocolate drips */}
      {coating === 'choco' && (
        <g>
          <path d="M62,74 Q59,100 64,114" stroke="#2A0800" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M140,74 Q143,96 138,110" stroke="#2A0800" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M100,74 Q98,92 102,104" stroke="#2A0800" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )}

      {/* Elaichi dots */}
      {coating === 'elaichi' && (
        <g>
          {[{ cx: 72, cy: 130 }, { cx: 108, cy: 158 }, { cx: 138, cy: 142 }, { cx: 82, cy: 180 }].map((p, i) => (
            <circle key={i} cx={p.cx} cy={p.cy} r="4" fill="#3A7A25" opacity="0.75">
              <animate attributeName="r" values="4;5.5;4" dur={`${1.4 + i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      )}

      {/* Text */}
      <text x="100" y="162" textAnchor="middle" fill="rgba(40,15,0,0.7)"
        fontSize="12" fontWeight="bold" fontFamily="serif" letterSpacing="2">KULHAD</text>
      <text x="100" y="178" textAnchor="middle" fill="rgba(40,15,0,0.7)"
        fontSize="10" fontFamily="serif" letterSpacing="3">— BITE —</text>

      {/* Rim */}
      <ellipse cx="100" cy="74" rx="60" ry="13" fill={accent} />
      <ellipse cx="85" cy="70" rx="35" ry="6" fill="rgba(255,200,150,0.35)" />
      <ellipse cx="100" cy="76" rx="54" ry="8" fill="rgba(0,0,0,0.2)" />

      {/* Bite */}
      <path d="M148,71 Q163,64 172,72 Q176,82 164,87 Q153,83 150,77 Z" fill="#1A0A00" />

      {/* Steam */}
      {[80, 100, 120].map((x, i) => (
        <line key={i} x1={x} y1="62" x2={x} y2="62"
          stroke="#F5D49A" strokeWidth="2.5" strokeLinecap="round">
          <animate attributeName="y2" values="62;18;62" dur="2.6s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
          <animate attributeName="y1" values="62;42;62" dur="2.6s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.9;0" dur="2.6s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
        </line>
      ))}
    </svg>
  )
}

/* ── Main page ── */
export default function ProductsPage() {
  const { t, lang } = useLang()
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => setHeaderVisible(true), 100)
  }, [])

  console.log("T is", t)

  const { heading, sub, learnMore, moq, items } = t.products

  return (
    <>
      <Helmet>
        <title>Our Kulhads – Kulhad Bite | Classic, Chocolate & Elaichi</title>
        <meta name="description"
          content="Explore Kulhad Bite's edible kulhad collection — Classic Clay, Chocolate, and Elaichi. Handcrafted in Siwan, Bihar. Minimum order 200 pieces." />
        <link rel="canonical" href="https://kulhadbite.in/products" />
      </Helmet>

      <div className="min-h-screen bg-espresso pt-24 pb-20">

        {/* ── Hero header ── */}
        <div className="relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                            w-[600px] h-[300px] bg-terracotta/8 rounded-full blur-3xl" />
          </div>

          <div className={`relative max-w-7xl mx-auto px-6 py-16 text-center
                           transition-all duration-700
                           ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

            <span className="text-terracotta text-xs font-semibold tracking-widest uppercase mb-4 block">
              {lang === 'hi' ? 'हमारा संग्रह' : 'Our Collection'}
            </span>

            <h1 className={`section-heading text-5xl sm:text-6xl lg:text-7xl mb-5
                            ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
              {heading}
            </h1>

            <p className={`text-cream/60 text-xl max-w-2xl mx-auto mb-8
                           ${lang === 'hi' ? 'font-hindi' : ''}`}>
              {sub}
            </p>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-terracotta" />
              <div className="w-2 h-2 rounded-full bg-terracotta" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-terracotta" />
            </div>

            {/* USP row */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              {[
                { icon: '🌱', label: lang === 'hi' ? '100% इको-फ्रेंडली' : '100% Eco-Friendly' },
                { icon: '✋', label: lang === 'hi' ? 'हस्तनिर्मित' : 'Handcrafted' },
                { icon: '♻️', label: lang === 'hi' ? 'ज़ीरो वेस्ट' : 'Zero Waste' },
                { icon: '📦', label: lang === 'hi' ? 'बल्क ऑर्डर उपलब्ध' : 'Bulk Orders Available' },
              ].map(({ icon, label }) => (
                <span key={label}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full
                              bg-terracotta/10 border border-terracotta/25
                              text-cream/70 text-sm font-medium
                              ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {icon} {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Kulhad cards ── */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {items.map((item, i) => (
              <KulhadCard
                key={item.id}
                item={item}
                index={i}
                lang={lang}
                learnMore={learnMore}
                moqLabel={moq}
              />
            ))}
          </div>

          {/* ── Coming soon strip ── */}
          <div className="rounded-2xl border border-terracotta/15 bg-chocolate/50 p-8 text-center">
            <p className={`text-cream/40 text-sm mb-2 ${lang === 'hi' ? 'font-hindi' : ''}`}>
              {lang === 'hi' ? '🔜 जल्द आ रहा है' : '🔜 Coming Soon'}
            </p>
            <p className={`text-cream/65 text-lg font-medium mb-4
                           ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
              {lang === 'hi'
                ? 'पिज़्ज़ा · आइसक्रीम · फालूदा · कुल्फी · रबड़ी · लस्सी · मिल्कशेक · और भी...'
                : 'Pizza · Ice Cream · Falooda · Kulfi · Rabdi · Lassi · Milkshake · and more...'}
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {['🍕', '🍦', '🥤', '🍮', '🥛', '🍹', '🍲', '🫓', '🍨', '🧆'].map((e, i) => (
                <span key={i}
                  className="text-2xl opacity-30 hover:opacity-80 transition-opacity duration-300 cursor-default">
                  {e}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}