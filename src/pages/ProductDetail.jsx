import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LanguageContext'
import { useState } from 'react'
import { ArrowLeft, Package, Thermometer, Clock, ShoppingBag } from 'lucide-react'
import { useWhatsApp } from '../components/WhatsAppButton'

function DetailKulhad({ id }) {
  const configs = {
    'classic-clay': { cup: '#8B5A2B', accent: '#C4622D', coating: null },
    'chocolate': { cup: '#5C3317', accent: '#8B4513', coating: 'choco' },
    'elaichi': { cup: '#6B7F3A', accent: '#5A8A3C', coating: 'elaichi' },
  }
  const c = configs[id] || configs['classic-clay']

  return (
    <svg viewBox="0 0 220 260" className="w-full h-full">
      <defs>
        <radialGradient id="dg" cx="35%" cy="25%">
          <stop offset="0%" stopColor="#D4824A" />
          <stop offset="55%" stopColor={c.cup} />
          <stop offset="100%" stopColor="#2A0F00" />
        </radialGradient>
        <radialGradient id="dlq" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#E8874A" />
          <stop offset="100%" stopColor="#8B2500" />
        </radialGradient>
        <clipPath id="dclip">
          <path d="M 48 88 L 36 226 Q 36 236 48 236 L 172 236 Q 184 236 184 226 L 172 88 Z" />
        </clipPath>
        <pattern id="dwf" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="16" y2="16" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" />
          <line x1="16" y1="0" x2="0" y2="16" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" />
        </pattern>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Shadow */}
      <ellipse cx="110" cy="244" rx="68" ry="8" fill="rgba(0,0,0,0.35)" />

      {/* Cup body */}
      <path d="M 48 88 L 36 226 Q 36 236 48 236 L 172 236 Q 184 236 184 226 L 172 88 Z"
        fill="url(#dg)" />
      <path d="M 48 88 L 36 226 Q 36 236 48 236 L 172 236 Q 184 236 184 226 L 172 88 Z"
        fill="url(#dwf)" opacity="0.55" />

      {/* Liquid */}
      <g clipPath="url(#dclip)">
        <rect x="36" y="158" width="148" height="78" fill="url(#dlq)" />
        <ellipse cx="110" cy="160" rx="66" ry="9" fill="#E8874A" opacity="0.65">
          <animate attributeName="ry" values="9;12;9" dur="2.5s" repeatCount="indefinite" />
        </ellipse>
      </g>

      {/* Chocolate drips */}
      {c.coating === 'choco' && (
        <g>
          <path d="M 68 90 Q 65 122 70 138" stroke="#1A0800" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 155 90 Q 158 114 153 128" stroke="#1A0800" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 110 90 Q 108 108 112 120" stroke="#1A0800" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 88 90 Q 86 106 89 116" stroke="#1A0800" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}

      {/* Elaichi dots */}
      {c.coating === 'elaichi' && (
        <g>
          {[{ cx: 78, cy: 140 }, { cx: 108, cy: 168 }, { cx: 148, cy: 150 }, { cx: 90, cy: 195 }, { cx: 135, cy: 198 }, { cx: 70, cy: 172 }].map((p, i) => (
            <circle key={i} cx={p.cx} cy={p.cy} r="3.5" fill="#2D5A1E" opacity="0.65">
              <animate attributeName="r" values="3.5;5;3.5" dur={`${1.5 + i * 0.25}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      )}

      {/* Text on cup */}
      <text x="110" y="182" textAnchor="middle" fill="rgba(61,26,0,0.65)"
        fontSize="13" fontWeight="bold" fontFamily="serif" letterSpacing="2">
        KULHAD
      </text>
      <text x="110" y="200" textAnchor="middle" fill="rgba(61,26,0,0.65)"
        fontSize="11" fontFamily="serif" letterSpacing="3">
        — BITE —
      </text>

      {/* Rim */}
      <ellipse cx="110" cy="90" rx="65" ry="14" fill={c.accent} opacity="0.85" />
      <ellipse cx="110" cy="87" rx="63" ry="12" fill="#D4824A" opacity="0.45" />

      {/* Bite chunk */}
      <path d="M 158 87 Q 174 80 184 88 Q 188 98 176 103 Q 164 99 160 93 Z" fill="#1A0A00" />
      <path d="M 158 87 Q 174 80 184 88 Q 188 98 176 103 Q 164 99 160 93 Z"
        fill="none" stroke={c.accent} strokeWidth="1" opacity="0.4" />

      {/* Steam */}
      {[88, 110, 132].map((x, i) => (
        <line key={i} x1={x} y1="82" x2={x} y2="82"
          stroke="rgba(245,212,154,0.75)" strokeWidth="3" strokeLinecap="round"
          filter="url(#glow)">
          <animate attributeName="y2" values="82;30;82" dur="2.8s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
          <animate attributeName="y1" values="82;58;82" dur="2.8s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.9;0" dur="2.8s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
        </line>
      ))}
    </svg>
  )
}

function InfoCard({ icon: Icon, title, content, lang }) {
  return (
    <div className="glass-card p-5 flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-terracotta/10 border border-terracotta/20
                      flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={18} className="text-terracotta" />
      </div>
      <div>
        <p className={`text-cream/40 text-xs mb-1 uppercase tracking-wider
                       ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}>
          {title}
        </p>
        <p className={`text-cream/80 text-sm leading-relaxed
                       ${lang === 'hi' ? 'font-hindi' : ''}`}>
          {content}
        </p>
      </div>
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const { t, lang } = useLang()
  const [rotating, setRotating] = useState(false)
  const { openWhatsApp } = useWhatsApp()

  const product = t.products.items.find(p => p.id === id)
  const [selectedImage, setSelectedImage] = useState(0)

  

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-espresso">
        <div className="text-6xl">🏺</div>
        <p className="text-cream/60 text-lg">
          {lang === 'hi' ? 'कुल्हड़ नहीं मिला' : 'Kulhad not found'}
        </p>
        <Link to="/" className="btn-glow px-6 py-3 text-sm">
          {t.misc.backToHome}
        </Link>
      </div>
    )
  }

  const infoCards = {
    en: [
      { icon: Package, title: 'How to Store', content: product.storage },
      { icon: Clock, title: 'How Long It Lasts', content: product.howLong },
      { icon: Thermometer, title: 'How to Use', content: product.howToUse },
    ],
    hi: [
      { icon: Package, title: 'कैसे स्टोर करें', content: product.storage },
      { icon: Clock, title: 'कितने दिन चलेगा', content: product.howLong },
      { icon: Thermometer, title: 'कैसे उपयोग करें', content: product.howToUse },
    ],
  }

  return (
    <>
      <Helmet>
        <title>{product.name} – Kulhad Bite | {product.tagline}</title>
        <meta name="description"
          content={`${product.name} by Kulhad Bite. ${product.desc} Minimum order: ${product.moq}. Based in Siwan, Bihar.`} />
        <link rel="canonical" href={`https://kulhadbite.in/products/${id}`} />
      </Helmet>

      <div className="min-h-screen bg-espresso pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Back link */}
          <Link
            to="/#products"
            className={`inline-flex items-center gap-2 text-cream/50 hover:text-terracotta
                        transition-colors duration-200 text-sm mb-10
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
          >
            <ArrowLeft size={16} />
            {t.misc.backToHome}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* LEFT: Product Gallery */}
            <div className="flex flex-col items-center gap-5 lg:sticky lg:top-28">

              {/* Main Image */}
              <div
                className="relative w-full max-w-xl aspect-square rounded-3xl
               overflow-hidden border border-terracotta/15
               bg-espresso/40"
                style={{
                  boxShadow: `0 0 70px ${product.accent}18`,
                }}
              >

                {/* Glow */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background: `radial-gradient(
          circle at center,
          ${product.accent}18 0%,
          transparent 65%
        )`,
                  }}
                />

                <img
                  src={product.images?.[selectedImage] || product.image}
                  alt={`${product.name} - ${selectedImage + 1}`}
                  className="relative z-0 w-full h-full object-cover
                 transition-all duration-500"
                />

              </div>

              {/* Thumbnails */}
              <div className="flex items-center justify-center gap-3 flex-wrap">

                {(product.images || [product.image]).map((image, index) => (
                  <button
                    key={image}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden
                    border transition-all duration-300
                    ${selectedImage === index
                        ? 'scale-105'
                        : 'border-cream/10 opacity-60 hover:opacity-100'
                      }`}
                    style={
                      selectedImage === index
                        ? {
                          borderColor: product.accent,
                          boxShadow: `0 0 20px ${product.accent}44`,
                        }
                        : {}
                    }
                  >
                    <img
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />

                    {/* Selected overlay */}
                    {selectedImage === index && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: `${product.accent}18`,
                        }}
                      />
                    )}
                  </button>
                ))}

              </div>

              {/* Flavor badge */}
              <div
                className="flex items-center gap-2 px-5 py-2.5 rounded-full
               border font-semibold text-sm"
                style={{
                  background: `${product.accent}22`,
                  borderColor: `${product.accent}55`,
                  color: product.accent,
                }}
              >
                {product.badge}

                <span className="text-cream/70">
                  {product.flavor}
                </span>
              </div>

            </div>

            {/* RIGHT: Details */}
            <div className="flex flex-col gap-8">

              {/* Name & tagline */}
              <div>
                <span
                  className="flavor-badge mb-3"
                  style={{
                    background: `${product.accent}22`,
                    borderColor: `${product.accent}44`,
                    color: product.accent,
                    border: '1px solid',
                  }}
                >
                  {lang === 'hi' ? 'कुल्हड़ बाइट' : 'Kulhad Bite'}
                </span>
                <h1
                  className={`section-heading text-4xl sm:text-5xl xl:text-6xl mt-3
                              ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}
                >
                  {product.name}
                </h1>
                <p className={`text-terracotta text-lg font-medium italic mt-2
                               ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {product.tagline}
                </p>
              </div>

              {/* Description */}
              <p className={`text-cream/70 text-lg leading-relaxed
                             ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {product.desc}
              </p>

              {/* Features */}
              <div>
                <p className={`text-cream/40 text-xs uppercase tracking-widest mb-3
                               ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}>
                  {lang === 'hi' ? 'विशेषताएं' : 'Features'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.features.map(f => (
                    <span
                      key={f}
                      className={`flavor-badge bg-terracotta/10 border border-terracotta/25 text-cream/75
                                  ${lang === 'hi' ? 'font-hindi' : ''}`}
                    >
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* MOQ */}
              <div
                className="flex items-center gap-4 p-5 rounded-2xl border"
                style={{
                  background: `${product.accent}11`,
                  borderColor: `${product.accent}33`,
                }}
              >
                <ShoppingBag size={22} style={{ color: product.accent }} />
                <div>
                  <p className={`text-cream/40 text-xs mb-0.5
                                 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {t.products.moq}
                  </p>
                  <p className={`text-cream font-bold text-xl
                                 ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
                    {product.moq}
                  </p>
                </div>
                <div className="ml-auto">
                  <p className={`text-cream/40 text-xs mb-0.5
                                 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? 'ऑर्डर के लिए' : 'To order'}
                  </p>
                  <Link
                    to="/contact"
                    className={`btn-glow px-5 py-2 text-sm inline-block
                                ${lang === 'hi' ? 'font-hindi' : ''}`}
                  >
                    {lang === 'hi' ? 'संपर्क करें' : 'Contact Us'}
                  </Link>
                </div>
              </div>

              {/* Info cards grid */}
              <div>
                <p className={`text-cream/40 text-xs uppercase tracking-widest mb-4
                               ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}>
                  {lang === 'hi' ? 'पूरी जानकारी' : 'Complete Guide'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {infoCards[lang].map(({ icon, title, content }) => (
                    <InfoCard
                      key={title}
                      icon={icon}
                      title={title}
                      content={content}
                      lang={lang}
                    />
                  ))}
                </div>
              </div>

              {/* CTA row */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => openWhatsApp('product', product.name)}
                  className={`btn-glow px-8 py-3.5 text-sm
              ${lang === 'hi' ? 'font-hindi' : ''}`}
                >
                  {lang === 'hi' ? '🛒 WhatsApp पर ऑर्डर करें →' : '🛒 Order on WhatsApp →'}
                </button>
                <Link
                  to="/#products"
                  className={`px-8 py-3.5 rounded-full border border-cream/20 text-cream/70
                              hover:border-cream/50 hover:text-cream text-sm transition-all duration-200
                              ${lang === 'hi' ? 'font-hindi' : ''}`}
                >
                  {lang === 'hi' ? 'सभी कुल्हड़ देखें' : 'View All Kulhads'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}