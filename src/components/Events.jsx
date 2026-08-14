import { useEffect, useRef, useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { Link } from 'react-router-dom'
import { MapPin, Calendar, Users, ArrowRight } from 'lucide-react'

export default function Events() {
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

  return (
    <section
      id="events"
      ref={ref}
      className="relative bg-espresso py-24 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[500px] h-[500px] bg-terracotta/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700
                         ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-terracotta text-xs font-semibold tracking-widest uppercase mb-3 block">
            {lang === 'hi' ? 'हमारे साथ जुड़ें' : 'Join Us'}
          </span>
          <h2 className={`section-heading text-4xl sm:text-5xl lg:text-6xl mb-4
                          ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
            {t.events.heading}
          </h2>
          <p className={`text-cream/60 text-lg max-w-xl mx-auto
                         ${lang === 'hi' ? 'font-hindi' : ''}`}>
            {t.events.sub}
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-terracotta" />
            <div className="w-2 h-2 rounded-full bg-terracotta" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-terracotta" />
          </div>
        </div>

        {/* Launch Event Card — hero card */}
        {/* Launch Event Hero */}
        <div
          className={`transition-all duration-700 delay-200
              ${visible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-12'
            }`}
        >
          <div
            className="relative overflow-hidden rounded-[2rem]
               border border-terracotta/20
               bg-gradient-to-br from-[#321303] via-[#241005] to-[#170802]
               shadow-[0_25px_80px_rgba(0,0,0,0.35)]"
          >

            {/* Background glow */}
            <div
              className="absolute -top-40 -right-40
                 w-[500px] h-[500px]
                 rounded-full bg-terracotta/10
                 blur-[120px]"
            />

            <div
              className="absolute -bottom-40 -left-40
                 w-[400px] h-[400px]
                 rounded-full bg-clay/10
                 blur-[100px]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">

              {/* ================================
          LEFT CONTENT
      ================================= */}
              <div className="p-7 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-center">

                {/* Upcoming */}
                <div className="self-start mb-6">
                  <span
                    className="inline-flex items-center gap-2
                       px-3.5 py-1.5
                       rounded-full
                       bg-terracotta/10
                       border border-terracotta/30
                       text-terracotta
                       text-xs font-semibold
                       uppercase tracking-wider"
                  >
                    <span className="w-2 h-2 rounded-full
                             bg-terracotta animate-pulse" />

                    {t.events.upcoming}
                  </span>
                </div>

                {/* Small eyebrow */}
                <p
                  className={`text-terracotta/80 text-xs
                      uppercase tracking-[0.25em] mb-3
                      ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}
                >
                  {lang === 'hi'
                    ? 'कुल्हड़ बाइट का पहला अध्याय'
                    : 'The First Chapter of Kulhad Bite'}
                </p>

                {/* Title */}
                <h3
                  className={`font-display font-bold
                      text-4xl sm:text-5xl xl:text-6xl
                      leading-[1.05]
                      text-cream
                      ${lang === 'hi'
                      ? 'font-hindi text-3xl sm:text-4xl'
                      : ''}`}
                >
                  {t.events.launch.title}
                </h3>

                {/* Accent line */}
                <div className="flex items-center gap-2 my-6">
                  <div className="w-12 h-px bg-terracotta" />
                  <div className="w-2 h-2 rounded-full bg-terracotta" />
                  <div className="w-20 h-px bg-terracotta/20" />
                </div>

                {/* Description */}
                <p
                  className={`text-cream/60
                      text-base sm:text-lg
                      leading-relaxed
                      max-w-xl
                      ${lang === 'hi' ? 'font-hindi' : ''}`}
                >
                  {t.events.launch.desc}
                </p>

                {/* Event details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">

                  {[
                    {
                      icon: Calendar,
                      label: t.events.launch.date,
                    },
                    {
                      icon: MapPin,
                      label: t.events.launch.venue,
                    },
                    {
                      icon: Users,
                      label:
                        lang === 'hi'
                          ? 'स्थानीय इन्फ्लुएंसर + फ़ूड ब्लॉगर + चाय प्रेमी'
                          : 'Local Influencers + Food Bloggers + Chai Lovers',
                    },
                  ].map(({ icon: Icon, label }, i) => (
                    <div
                      key={label}
                      className={`flex items-center gap-3
                          rounded-xl
                          border border-cream/5
                          bg-black/10
                          px-3 py-3
                          ${i === 2 ? 'sm:col-span-2' : ''}`}
                    >
                      <div
                        className="w-9 h-9 rounded-lg
                           bg-terracotta/10
                           border border-terracotta/15
                           flex items-center justify-center
                           flex-shrink-0"
                      >
                        <Icon size={15} className="text-terracotta" />
                      </div>

                      <span
                        className={`text-cream/65 text-xs sm:text-sm
                            leading-relaxed
                            ${lang === 'hi' ? 'font-hindi' : ''}`}
                      >
                        {label}
                      </span>
                    </div>
                  ))}

                </div>

                {/* CTA */}
                <div className="mt-8 flex flex-wrap items-center gap-4">

                  <Link
                    to="/events"
                    className={`btn-glow
                        inline-flex items-center gap-2
                        px-6 py-3
                        text-sm
                        ${lang === 'hi' ? 'font-hindi' : ''}`}
                  >
                    {lang === 'hi'
                      ? 'पूरी जानकारी'
                      : 'Full Details'}

                    <ArrowRight size={16} />
                  </Link>

                  <span className="text-xs text-cream/30">
                    {lang === 'hi'
                      ? 'एक नया अध्याय शुरू होने वाला है'
                      : 'A new chapter is about to begin'}
                  </span>

                </div>

              </div>


              {/* ================================
          RIGHT IMAGE
      ================================= */}
              <div className="relative min-h-[420px] lg:min-h-[560px]">

                {/* Main image */}
                <img
                  src="/images/events/launch-ribbon.png"
                  alt="Kulhad Bite Grand Launch concept"
                  className="absolute inset-0
                     w-full h-full
                     object-cover
                     transition-transform duration-1000
                     hover:scale-105"
                />

                {/* Image gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `
              linear-gradient(
                90deg,
                rgba(36,16,5,0.95) 0%,
                rgba(36,16,5,0.45) 22%,
                rgba(36,16,5,0.05) 60%,
                rgba(36,16,5,0.20) 100%
              )
            `,
                  }}
                />

                {/* Top label */}
                <div className="absolute top-6 right-6">
                  <span
                    className="inline-flex items-center gap-2
                       px-3 py-1.5
                       rounded-full
                       bg-black/40
                       backdrop-blur-md
                       border border-white/10
                       text-white/80
                       text-xs font-medium"
                  >
                    🎉 Grand Launch
                  </span>
                </div>

                {/* Bottom label */}
                <div className="absolute bottom-6 left-6 right-6">

                  <div
                    className="inline-flex items-center gap-2
                       px-3 py-1.5
                       rounded-full
                       bg-black/50
                       backdrop-blur-md
                       border border-white/10
                       text-white/80
                       text-xs"
                  >
                    📍 Siwan, Bihar
                  </div>

                </div>

              </div>

            </div>
          </div>
        </div>

        {/* Gallery placeholder grid */}
        {/* Launch Vision Gallery */}
<div
  className={`mt-16
              transition-all duration-700 delay-400
              ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
>

  {/* Header */}
  <div className="flex items-end justify-between mb-7">

    <div>
      <p
        className={`text-terracotta text-xs
                    uppercase tracking-[0.2em] mb-2
                    ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}
      >
        {lang === 'hi'
          ? 'हमारी कल्पना'
          : 'The Launch Vision'}
      </p>

      <h3
        className={`text-2xl sm:text-3xl
                    font-display font-bold text-cream
                    ${lang === 'hi' ? 'font-hindi' : ''}`}
      >
        {lang === 'hi'
          ? 'एक नया अध्याय'
          : 'A New Chapter'}
      </h3>
    </div>

    <span className="hidden sm:block
                     text-xs text-cream/25
                     max-w-[220px] text-right leading-relaxed"
    >
      {lang === 'hi'
        ? 'लॉन्च की कल्पना को दर्शाने वाले चित्र'
        : 'Concept visuals representing our launch vision'}
    </span>

  </div>


  {/* Images */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

    {[
      {
        src: '/images/events/launch-crowd.png',
        label: lang === 'hi' ? 'ग्रैंड ओपनिंग' : 'Grand Opening',
      },
      {
        src: '/images/events/launch-influencers.png',
        label: lang === 'hi' ? 'हमारे मेहमान' : 'Our Guests',
      },
      {
        src: '/images/events/launch-ribbon.png',
        label: lang === 'hi' ? 'उत्सव' : 'Celebration',
      },
    ].map(({ src, label }) => (

      <div
        key={src}
        className="group relative aspect-[4/3]
                   overflow-hidden rounded-2xl
                   border border-terracotta/10"
      >

        <img
          src={src}
          alt={label}
          className="w-full h-full object-cover
                     transition-transform duration-700
                     group-hover:scale-105"
        />

        {/* Overlay */}
        <div
          className="absolute inset-0
                     bg-gradient-to-t
                     from-black/70 via-transparent to-transparent"
        />

        {/* Label */}
        <div className="absolute bottom-4 left-4 right-4">

          <p className="text-white/90 text-sm font-medium">
            {label}
          </p>

          <p className="text-white/40 text-[10px] mt-1">
            Concept visual
          </p>

        </div>

      </div>

    ))}

  </div>

</div>
      </div>
    </section>
  )
}