import { useState, useRef, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LanguageContext'
import { ArrowLeft, MapPin, Calendar, Users, Camera, Play, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/* ═══════════════════════════════════════
   EVENT DATA
═══════════════════════════════════════ */
const events = {
  en: [
    {
      id:       'grand-launch',
      date:     'August 2025',
      status:   'upcoming',
      title:    'Grand Launch Party',
      subtitle: 'A New Chapter. A Timeless Tradition.',
      location: 'Premium Hotel, Siwan, Bihar',
      audience: 'Local Influencers, Food Bloggers, Chai Lovers',
      desc:     'The grand opening of Kulhad Bite — a celebration of tradition, taste, and togetherness. Local influencers and content creators were invited to experience the magic of edible kulhads for the very first time.',
      highlights: [
        'Ribbon cutting ceremony',
        'Live kulhad chai making demo',
        '30+ local influencers attended',
        'Free kulhad chai for all guests',
        '#KulhadBite trended locally',
      ],
      hashtag: '#KulhadBite',
      photos: [
        { src: '/images/events/launch-crowd.png',       caption: 'Grand Opening — Siwan, Bihar' },
        { src: '/images/events/launch-influencers.png', caption: 'Local influencers at the launch' },
        { src: '/images/events/launch-ribbon.png',      caption: 'Ribbon cutting ceremony' },
      ],
      color:  '#C4622D',
      accent: '#E8874A',
      emoji:  '🎉',
    },
    {
      id:       'product-reveal',
      date:     'September 2025',
      status:   'upcoming',
      title:    'Product Reveal — All 3 Flavors',
      subtitle: 'Classic. Chocolate. Elaichi.',
      location: 'Siwan, Bihar',
      audience: 'Food Enthusiasts, Café Owners, Media',
      desc:     'Official reveal of all three Kulhad Bite flavors — Classic Clay, Chocolate, and Elaichi. Each flavor was presented with a dedicated tasting session and content shoot for social media.',
      highlights: [
        'Classic Clay kulhad tasting',
        'Chocolate kulhad reveal',
        'Elaichi kulhad with masala chai',
        'Professional product photography',
        'Social media content creation',
      ],
      hashtag: '#SipBiteEnjoy',
      photos: [
        { src: '/images/events/product-classic.png',   caption: 'Classic Kulhad Bite — Pure & Natural' },
        { src: '/images/events/product-chocolate.png', caption: 'Chocolate Kulhad Bite — Rich & Decadent' },
        { src: '/images/events/product-elaichi.png',   caption: 'Elaichi Kulhad Bite — Fragrant & Warm' },
      ],
      color:  '#8B4513',
      accent: '#D4A017',
      emoji:  '🏺',
    },
  ],
  hi: [
    {
      id:       'grand-launch',
      date:     'अगस्त 2025',
      status:   'upcoming',
      title:    'ग्रैंड लॉन्च पार्टी',
      subtitle: 'एक नया अध्याय। एक कालातीत परंपरा।',
      location: 'प्रीमियम होटल, सिवान, बिहार',
      audience: 'स्थानीय इन्फ्लुएंसर, फूड ब्लॉगर, चाय प्रेमी',
      desc:     'कुल्हड़ बाइट का भव्य उद्घाटन — परंपरा, स्वाद और एकजुटता का उत्सव। स्थानीय इन्फ्लुएंसर और कंटेंट क्रिएटर्स को पहली बार खाने योग्य कुल्हड़ का जादू अनुभव करने के लिए आमंत्रित किया गया।',
      highlights: [
        'रिबन कटिंग समारोह',
        'लाइव कुल्हड़ चाय बनाने का डेमो',
        '30+ स्थानीय इन्फ्लुएंसर उपस्थित',
        'सभी मेहमानों के लिए मुफ्त कुल्हड़ चाय',
        '#KulhadBite स्थानीय रूप से ट्रेंड हुआ',
      ],
      hashtag: '#KulhadBite',
      photos: [
        { src: '/images/events/launch-crowd.png',       caption: 'ग्रैंड ओपनिंग — सिवान, बिहार' },
        { src: '/images/events/launch-influencers.png', caption: 'लॉन्च पर स्थानीय इन्फ्लुएंसर' },
        { src: '/images/events/launch-ribbon.png',      caption: 'रिबन कटिंग समारोह' },
      ],
      color:  '#C4622D',
      accent: '#E8874A',
      emoji:  '🎉',
    },
    {
      id:       'product-reveal',
      date:     'सितंबर 2025',
      status:   'upcoming',
      title:    'प्रोडक्ट रिवील — तीनों फ्लेवर',
      subtitle: 'क्लासिक। चॉकलेट। इलायची।',
      location: 'सिवान, बिहार',
      audience: 'फूड प्रेमी, कैफे मालिक, मीडिया',
      desc:     'कुल्हड़ बाइट के तीनों फ्लेवर का आधिकारिक अनावरण — क्लासिक क्ले, चॉकलेट और इलायची। हर फ्लेवर को एक समर्पित टेस्टिंग सेशन और सोशल मीडिया कंटेंट शूट के साथ प्रस्तुत किया गया।',
      highlights: [
        'क्लासिक क्ले कुल्हड़ टेस्टिंग',
        'चॉकलेट कुल्हड़ रिवील',
        'मसाला चाय के साथ इलायची कुल्हड़',
        'प्रोफेशनल प्रोडक्ट फोटोग्राफी',
        'सोशल मीडिया कंटेंट क्रिएशन',
      ],
      hashtag: '#SipBiteEnjoy',
      photos: [
        { src: '/images/events/product-classic.png',   caption: 'क्लासिक कुल्हड़ बाइट — शुद्ध और प्राकृतिक' },
        { src: '/images/events/product-chocolate.png', caption: 'चॉकलेट कुल्हड़ बाइट — समृद्ध और लाजवाब' },
        { src: '/images/events/product-elaichi.png',   caption: 'इलायची कुल्हड़ बाइट — सुगंधित और गर्म' },
      ],
      color:  '#8B4513',
      accent: '#D4A017',
      emoji:  '🏺',
    },
  ],
}

/* ═══════════════════════════════════════
   LIGHTBOX
═══════════════════════════════════════ */
function Lightbox({ photos, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setCurrent(c => (c + 1) % photos.length)
      if (e.key === 'ArrowLeft')  setCurrent(c => (c - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [photos.length, onClose])

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10
                   flex items-center justify-center text-white hover:bg-white/20
                   transition-colors z-10"
      >
        <X size={20} />
      </button>

      {/* Prev */}
      {photos.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); setCurrent(c => (c - 1 + photos.length) % photos.length) }}
          className="absolute left-4 sm:left-8 w-12 h-12 rounded-full bg-white/10
                     flex items-center justify-center text-white hover:bg-white/25
                     transition-colors z-10"
        >
          <ChevronLeft size={24} />
        </button>
      )}

      {/* Image */}
      <div
        className="relative max-w-4xl max-h-[80vh] mx-16"
        onClick={e => e.stopPropagation()}
      >
        <img
          src={photos[current].src}
          alt={photos[current].caption}
          className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
        />
        <p className="text-center text-white/60 text-sm mt-3">
          {photos[current].caption}
        </p>
        <p className="text-center text-white/30 text-xs mt-1">
          {current + 1} / {photos.length}
        </p>
      </div>

      {/* Next */}
      {photos.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); setCurrent(c => (c + 1) % photos.length) }}
          className="absolute right-4 sm:right-8 w-12 h-12 rounded-full bg-white/10
                     flex items-center justify-center text-white hover:bg-white/25
                     transition-colors z-10"
        >
          <ChevronRight size={24} />
        </button>
      )}
    </div>
  )
}

/* ═══════════════════════════════════════
   PHOTO GRID
═══════════════════════════════════════ */
function PhotoGrid({ photos, color }) {
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
      <div className={`grid gap-3 ${
        photos.length === 1 ? 'grid-cols-1' :
        photos.length === 2 ? 'grid-cols-2' :
        'grid-cols-2 sm:grid-cols-3'
      }`}>
        {photos.map((photo, i) => (
          <div
            key={i}
            onClick={() => setLightbox(i)}
            className={`relative overflow-hidden rounded-xl cursor-pointer group
                        ${photos.length === 3 && i === 0 ? 'col-span-2 sm:col-span-1' : ''}`}
            style={{ aspectRatio: photos.length === 1 ? '16/9' : '4/3' }}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover transition-transform duration-500
                         group-hover:scale-110"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30
                            transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300
                              w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm
                              flex items-center justify-center">
                <Camera size={20} className="text-white" />
              </div>
            </div>
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0
                            group-hover:opacity-100 transition-opacity duration-300"
                 style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
              <p className="text-white text-xs">{photo.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {lightbox !== null && (
        <Lightbox
          photos={photos}
          startIndex={lightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  )
}

/* ═══════════════════════════════════════
   SINGLE EVENT CARD
═══════════════════════════════════════ */
function EventCard({ event, index, lang }) {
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

  const isEven = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700
                  ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Timeline connector */}
      <div className="flex gap-6 lg:gap-10">

        {/* Left: Timeline dot + line */}
        <div className="flex flex-col items-center flex-shrink-0">
          {/* Date pill */}
          <div
            className="px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap mb-3"
            style={{
              background: `${event.color}22`,
              border:     `1px solid ${event.color}55`,
              color:       event.color,
            }}
          >
            {event.date}
          </div>

          {/* Dot */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center
                       text-xl border-4 border-espresso z-10 flex-shrink-0"
            style={{ background: event.color, boxShadow: `0 0 20px ${event.color}66` }}
          >
            {event.emoji}
          </div>

          {/* Line below (not on last) */}
          <div
            className="flex-1 w-0.5 mt-3 min-h-[60px]"
            style={{ background: `linear-gradient(to bottom, ${event.color}44, transparent)` }}
          />
        </div>

        {/* Right: Event content */}
        <div className="flex-1 pb-16">

          {/* Status + hashtag */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1
                         rounded-full uppercase tracking-wide"
              style={{
                background: event.status === 'upcoming'
                  ? 'rgba(196,98,45,0.15)'
                  : 'rgba(90,138,60,0.15)',
                color: event.status === 'upcoming' ? '#E8874A' : '#5A8A3C',
                border: `1px solid ${event.status === 'upcoming' ? '#E8874A44' : '#5A8A3C44'}`,
              }}
            >
              {event.status === 'upcoming'
                ? (lang === 'hi' ? '🔜 आने वाला' : '🔜 Upcoming')
                : (lang === 'hi' ? '✅ संपन्न' : '✅ Completed')}
            </span>
            <span className="text-cream/40 text-xs font-mono">{event.hashtag}</span>
          </div>

          {/* Title */}
          <h2 className={`font-display font-bold text-3xl sm:text-4xl text-cream mb-1
                          ${lang === 'hi' ? 'font-hindi text-2xl sm:text-3xl' : ''}`}>
            {event.title}
          </h2>
          <p className={`text-lg mb-6 font-medium italic
                         ${lang === 'hi' ? 'font-hindi' : ''}`}
             style={{ color: event.accent }}>
            {event.subtitle}
          </p>

          {/* Meta grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {[
              { icon: Calendar, label: lang === 'hi' ? 'तारीख' : 'Date',     value: event.date },
              { icon: MapPin,   label: lang === 'hi' ? 'स्थान' : 'Location', value: event.location },
              { icon: Users,    label: lang === 'hi' ? 'मेहमान' : 'Guests',  value: event.audience },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{ background: `${event.color}10`, border: `1px solid ${event.color}22` }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                     style={{ background: `${event.color}25` }}>
                  <Icon size={14} style={{ color: event.color }} />
                </div>
                <div>
                  <p className={`text-cream/40 text-xs mb-0.5 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {label}
                  </p>
                  <p className={`text-cream text-sm font-medium leading-tight
                                 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <p className={`text-cream/70 leading-relaxed mb-6
                         ${lang === 'hi' ? 'font-hindi' : ''}`}>
            {event.desc}
          </p>

          {/* Highlights */}
          <div className="mb-8">
            <p className={`text-xs font-semibold tracking-widest uppercase mb-3
                           ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}
               style={{ color: event.color }}>
              {lang === 'hi' ? '✨ मुख्य आकर्षण' : '✨ Highlights'}
            </p>
            <div className="flex flex-wrap gap-2">
              {event.highlights.map((h, i) => (
                <span key={i}
                  className={`text-sm px-3 py-1.5 rounded-full text-cream/70
                              ${lang === 'hi' ? 'font-hindi' : ''}`}
                  style={{
                    background: `${event.color}12`,
                    border:     `1px solid ${event.color}25`,
                  }}>
                  ✓ {h}
                </span>
              ))}
            </div>
          </div>

          {/* Photo gallery */}
          <div>
            <p className={`text-xs font-semibold tracking-widest uppercase mb-4
                           ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}
               style={{ color: event.color }}>
              {lang === 'hi' ? '📸 तस्वीरें' : '📸 Photos'}
            </p>
            <PhotoGrid photos={event.photos} color={event.color} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════ */
export default function EventsPage() {
  const { t, lang } = useLang()
  const [headerVisible, setHeaderVisible] = useState(false)
  const eventList = events[lang]

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => setHeaderVisible(true), 100)
  }, [])

  return (
    <>
      <Helmet>
        <title>Events – Kulhad Bite | Grand Launch Siwan Bihar</title>
        <meta name="description"
          content="Follow Kulhad Bite's journey — grand launch, influencer events, product reveals in Siwan, Bihar. See photos and event highlights." />
        <link rel="canonical" href="https://kulhadbite.in/events" />
      </Helmet>

      <div className="min-h-screen bg-espresso pt-24 pb-20">

        {/* ── Hero banner ── */}
        <div className="relative overflow-hidden mb-16">
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src="/images/events/launch-crowd.png"
              alt="Kulhad Bite Events"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(to bottom, rgba(26,10,0,0.7) 0%, rgba(26,10,0,0.85) 60%, rgba(26,10,0,1) 100%)' }}
            />
          </div>

          <div className={`relative z-10 max-w-7xl mx-auto px-6 py-20 text-center
                           transition-all duration-700
                           ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-terracotta text-xs font-semibold tracking-widest uppercase mb-4 block">
              {lang === 'hi' ? 'हमारा सफ़र' : 'Our Journey'}
            </span>
            <h1 className={`section-heading text-5xl sm:text-6xl lg:text-7xl mb-4
                            ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
              {lang === 'hi' ? 'इवेंट्स और यादें' : 'Events & Milestones'}
            </h1>
            <p className={`text-cream/70 text-xl max-w-2xl mx-auto
                           ${lang === 'hi' ? 'font-hindi' : ''}`}>
              {lang === 'hi'
                ? 'कुल्हड़ बाइट के हर पल की कहानी — लॉन्च से लेकर आज तक।'
                : 'Every milestone in the Kulhad Bite story — from launch to today.'}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap justify-center gap-8 mt-10">
              {[
                { num: '2',    label: lang === 'hi' ? 'इवेंट्स' : 'Events' },
                { num: '30+',  label: lang === 'hi' ? 'इन्फ्लुएंसर' : 'Influencers' },
                { num: '3',    label: lang === 'hi' ? 'फ्लेवर लॉन्च' : 'Flavors Launched' },
                { num: '100+', label: lang === 'hi' ? 'खुश चेहरे' : 'Happy Faces' },
              ].map(({ num, label }) => (
                <div key={label} className="text-center">
                  <p className="font-display font-black text-4xl text-terracotta">{num}</p>
                  <p className={`text-cream/50 text-sm ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Timeline ── */}
        <div className="max-w-4xl mx-auto px-6">

          {/* Timeline header */}
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-terracotta/40" />
            <span className={`text-terracotta text-xs font-semibold tracking-widest uppercase
                             ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}>
              {lang === 'hi' ? 'टाइमलाइन' : 'Timeline'}
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-terracotta/40" />
          </div>

          {/* Events */}
          {eventList.map((event, i) => (
            <EventCard
              key={event.id}
              event={event}
              index={i}
              lang={lang}
            />
          ))}

          {/* Future events placeholder */}
          <div className="flex gap-6 lg:gap-10">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-terracotta/30
                              flex items-center justify-center text-xl flex-shrink-0">
                ✨
              </div>
            </div>
            <div className="flex-1 pb-8">
              <div className="glass-card p-6 border-dashed text-center">
                <p className={`text-cream/50 text-sm mb-2 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {lang === 'hi' ? 'और इवेंट्स जल्द...' : 'More events coming soon...'}
                </p>
                <p className={`text-cream/30 text-xs ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {lang === 'hi'
                    ? 'बल्क ऑर्डर, कैफे पार्टनरशिप, फूड फेस्टिवल और भी बहुत कुछ'
                    : 'Bulk order meetups, café partnerships, food festivals and more'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="max-w-4xl mx-auto px-6 mt-8">
          <div className="glass-card p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <img
                src="/images/events/launch-influencers.png"
                alt=""
                className="w-full h-full object-cover opacity-10"
              />
              <div className="absolute inset-0 bg-espresso/80" />
            </div>
            <div className="relative z-10">
              <p className="text-5xl mb-4">🎪</p>
              <h3 className={`font-display font-bold text-2xl sm:text-3xl text-cream mb-3
                              ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {lang === 'hi' ? 'अपना इवेंट प्लान करें?' : 'Planning an Event?'}
              </h3>
              <p className={`text-cream/60 max-w-md mx-auto mb-6
                             ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {lang === 'hi'
                  ? 'शादी, बर्थडे, कॉर्पोरेट इवेंट या किसी भी खास मौके पर कुल्हड़ बाइट को शामिल करें।'
                  : 'Add Kulhad Bite to your wedding, birthday, corporate event or any special occasion.'}
              </p>
              <a
                href={`https://wa.me/8789297699?text=${encodeURIComponent('Hi! I want to order Kulhad Bite for an event. Please share details.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-glow px-8 py-3.5 text-sm inline-block
                            ${lang === 'hi' ? 'font-hindi' : ''}`}
              >
                {lang === 'hi' ? '📱 WhatsApp पर बात करें →' : '📱 Chat on WhatsApp →'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}