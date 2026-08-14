import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'

/* ── Mini Kulhad card SVG ── */


/* ── Single product card ── */
function ProductCard({ item, index, visible, lang, learnMore, moqLabel }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl
                  border border-terracotta/15
                  bg-[#2a1003]/90
                  transition-all duration-700
                  hover:-translate-y-2
                  hover:border-terracotta/35
                  hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                  ${visible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-12'
                  }`}
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >
      {/* =========================================
          PRODUCT IMAGE
      ========================================= */}
      <div className="relative h-[330px] overflow-hidden">

        {/* Image */}
        <img
          src={item.image}
          alt={item.name}
          className="absolute inset-0 w-full h-full object-cover
                     transition-transform duration-700
                     group-hover:scale-105"
        />

        {/* Dark gradient for readability */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(
                to bottom,
                rgba(25,8,0,0.05) 0%,
                rgba(25,8,0,0.05) 45%,
                rgba(25,8,0,0.75) 100%
              )
            `,
          }}
        />

        {/* Accent glow */}
        <div
          className="absolute inset-0 opacity-0
                     group-hover:opacity-100
                     transition-opacity duration-700"
          style={{
            background: `radial-gradient(
              circle at center,
              ${item.accent}22,
              transparent 65%
            )`,
          }}
        />

        {/* Badge */}
        <div className="absolute top-4 left-4 z-20">
          {/* <span
            className="inline-flex items-center gap-1.5
                       px-3.5 py-1.5
                       rounded-full
                       backdrop-blur-md
                       text-xs font-semibold
                       border"
            style={{
              background: `${item.accent}22`,
              borderColor: `${item.accent}55`,
              color: item.accent,
            }}
          >
            {item.badge}
          </span> */}
        </div>

        {/* Bottom image label */}
        {/* <div className="absolute bottom-4 left-5 right-5 z-20">
          <div className="flex items-end justify-between gap-3">

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em]
                            text-white/50 mb-1">
                Kulhad Bite
              </p>

              <p className="text-white/90 text-sm font-medium">
                {item.flavor || 'Handcrafted Kulhad'}
              </p>
            </div>

           
            <span
              className="w-2.5 h-2.5 rounded-full
                         shadow-[0_0_15px_currentColor]"
              style={{
                backgroundColor: item.accent,
                color: item.accent,
              }}
            />
          </div>
        </div> */}
      </div>

      {/* =========================================
          CONTENT
      ========================================= */}
      <div className="p-5 sm:p-6">

        {/* Name + tagline */}
        <div className="mb-4">
          <h3
            className={`font-display font-bold
                        text-[1.65rem] leading-tight
                        text-cream
                        transition-colors duration-300
                        group-hover:text-[#f3c98b]
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
          >
            {item.name}
          </h3>

          <p
            className={`mt-1.5 text-sm
                        font-medium italic
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
            style={{ color: item.accent }}
          >
            {item.tagline}
          </p>
        </div>

        {/* Description */}
        {/* <p
          className={`text-cream/55 text-sm
                      leading-6 line-clamp-3
                      mb-5
                      ${lang === 'hi' ? 'font-hindi' : ''}`}
        >
          {item.desc}
        </p> */}

        {/* Features */}
        {/* <div className="flex flex-wrap gap-2 mb-6">
          {item.features.map((feature) => (
            <span
              key={feature}
              className={`px-2.5 py-1.5
                          rounded-full
                          bg-[#1b0a02]
                          border border-cream/10
                          text-cream/55
                          text-[11px]
                          transition-colors duration-300
                          group-hover:border-terracotta/20
                          group-hover:text-cream/70
                          ${lang === 'hi' ? 'font-hindi' : ''}`}
            >
              {feature}
            </span>
          ))}
        </div> */}

        {/* Divider */}
        <div className="h-px bg-gradient-to-r
                        from-terracotta/20
                        via-terracotta/10
                        to-transparent mb-5" />

        {/* Bottom row */}
        <div className="flex items-center justify-between gap-4">

          {/* MOQ */}
          {/* <div>
            <p
              className={`text-[10px]
                          uppercase tracking-widest
                          text-cream/35 mb-1
                          ${lang === 'hi'
                            ? 'font-hindi tracking-normal'
                            : ''}`}
            >
              {moqLabel}
            </p>

            <p
              className={`text-base font-semibold text-cream
                          ${lang === 'hi' ? 'font-hindi' : ''}`}
            >
              {item.moq}
            </p>
          </div> */}

          {/* CTA */}
          <Link
            to={`/products/${item.id}`}
            className={`group/btn inline-flex items-center
                        gap-2 px-5 py-2.5
                        rounded-full
                        text-sm font-medium
                        bg-terracotta text-[#210b02]
                        transition-all duration-300
                        hover:bg-[#e88a4b]
                        hover:shadow-[0_0_25px_rgba(196,98,45,0.35)]
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
          >
            {learnMore}

            <span
              className="transition-transform duration-300
                         group-hover/btn:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const { t, lang } = useLang()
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

  const { heading, sub, learnMore, moq, items } = t.products

  return (
    <section
      id="products"
      ref={ref}
      className="relative bg-chocolate py-24 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-terracotta/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-terracotta/30 to-transparent" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-terracotta/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-terracotta/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-terracotta text-xs font-semibold tracking-widest uppercase mb-3 block">
            {lang === 'hi' ? 'हमारा संग्रह' : 'Our Collection'}
          </span>
          <h2
            className={`section-heading text-4xl sm:text-5xl lg:text-6xl mb-4
                        ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}
          >
            {heading}
          </h2>
          <p
            className={`text-cream/60 text-lg max-w-xl mx-auto
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
          >
            {sub}
          </p>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-terracotta" />
            <div className="w-2 h-2 rounded-full bg-terracotta" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-terracotta" />
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {items.map((item, i) => (
            <ProductCard
              key={item.id}
              item={item}
              index={i}
              visible={visible}
              lang={lang}
              learnMore={learnMore}
              moqLabel={moq}
            />
          ))}
        </div>

        {/* Coming soon banner */}
        <div
          className={`mt-16 rounded-2xl border border-terracotta/20 bg-espresso/50 p-8 text-center
                      transition-all duration-700 delay-500
                      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className={`text-cream/40 text-sm mb-2 ${lang === 'hi' ? 'font-hindi' : ''}`}>
            {lang === 'hi' ? 'जल्द आ रहा है' : 'Coming Soon'}
          </p>
          <p
            className={`text-cream/70 text-lg font-medium ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}
          >
            {lang === 'hi'
              ? 'पिज़्ज़ा कुल्हड़ · आइसक्रीम कुल्हड़ · फालूदा · कुल्फी · और भी बहुत कुछ'
              : 'Pizza Kulhad · Ice Cream · Falooda · Kulfi · Rabdi · Lassi · and more...'}
          </p>
          <div className="flex flex-wrap gap-2 justify-center mt-4">
            {['🍕','🍦','🥤','🍮','🥛','🍹','🍲','🫓'].map((e,i) => (
              <span
                key={i}
                className="text-2xl opacity-30 hover:opacity-70 transition-opacity duration-300 cursor-default"
              >
                {e}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}