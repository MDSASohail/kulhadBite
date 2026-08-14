import { useEffect, useRef, useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { Star } from 'lucide-react'

const testimonials = {
  en: [
    { name: 'Priya Sharma',   role: 'Food Blogger, Patna',   stars: 5, text: 'Never thought I would eat my tea cup! Kulhad Bite is such a genius idea. The chocolate kulhad with chai is something else entirely — absolutely magical.' },
    { name: 'Rahul Gupta',    role: 'Café Owner, Siwan',     stars: 5, text: 'My customers go crazy for these. The presentation is premium and the concept is unique. Already placed a bulk order for my café.' },
    { name: 'Anjali Singh',   role: 'Home Chef, Muzaffarpur', stars: 5, text: 'The elaichi flavour is divine. You get the warmth of cardamom in every sip, and then you eat the cup! Zero guilt, zero waste. Love it.' },
    { name: 'Vikram Yadav',   role: 'Event Planner, Varanasi', stars: 5, text: 'Used Kulhad Bite for a wedding event. The guests were absolutely stunned when we told them to eat the cup. Instant talking point!' },
    { name: 'Meena Devi',     role: 'Tea Lover, Siwan',      stars: 5, text: 'Mitti ki khushbu aur chocolate ki meethas — kya combination hai! Truly made in India, for India. Proud to support this brand.' },
  ],
  hi: [
    { name: 'प्रिया शर्मा',   role: 'फ़ूड ब्लॉगर, पटना',    stars: 5, text: 'कभी नहीं सोचा था कि चाय का कप खाऊंगी! कुल्हड़ बाइट बहुत ही शानदार विचार है। चॉकलेट कुल्हड़ में चाय — बस, कमाल है!' },
    { name: 'राहुल गुप्ता',   role: 'कैफे मालिक, सिवान',    stars: 5, text: 'मेरे ग्राहक इनके दीवाने हो गए हैं। प्रेजेंटेशन प्रीमियम है और कॉन्सेप्ट यूनिक। कैफे के लिए बल्क ऑर्डर दे दिया।' },
    { name: 'अंजलि सिंह',    role: 'होम शेफ, मुज़फ़्फ़रपुर',  stars: 5, text: 'इलायची वाला स्वाद लाजवाब है। हर घूंट में इलायची की महक, फिर कप खाओ! ज़ीरो गिल्ट, ज़ीरो वेस्ट।' },
    { name: 'विक्रम यादव',   role: 'इवेंट प्लानर, वाराणसी',  stars: 5, text: 'शादी के कार्यक्रम में इस्तेमाल किया। मेहमान चौंक गए जब बोला कप खाओ! तुरंत चर्चा का विषय बन गया।' },
    { name: 'मीना देवी',     role: 'चाय प्रेमी, सिवान',     stars: 5, text: 'मिट्टी की खुशबू और चॉकलेट की मिठास — क्या कॉम्बिनेशन है! सच में भारत में बना, भारत के लिए। गर्व है।' },
  ],
}

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-terracotta text-terracotta" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { t, lang } = useLang()
  const [visible, setVisible] = useState(false)
  const [active, setActive]   = useState(0)
  const ref     = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  /* Auto rotate */
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive(a => (a + 1) % testimonials[lang].length)
    }, 4000)
    return () => clearInterval(timerRef.current)
  }, [lang])

  const items = testimonials[lang]

  return (
    <section
      ref={ref}
      className="relative bg-chocolate py-24 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-terracotta/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-terracotta/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700
                         ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-terracotta text-xs font-semibold tracking-widest uppercase mb-3 block">
            {lang === 'hi' ? 'समीक्षाएं' : 'Reviews'}
          </span>
          <h2 className={`section-heading text-4xl sm:text-5xl mb-4
                          ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
            {t.testimonials.heading}
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-terracotta" />
            <div className="w-2 h-2 rounded-full bg-terracotta" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-terracotta" />
          </div>
        </div>

        {/* Featured testimonial */}
        <div className={`transition-all duration-700 delay-200
                         ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="relative glass-card p-8 sm:p-12 max-w-3xl mx-auto text-center mb-12">
            {/* Quote mark */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2
                            w-12 h-12 rounded-full bg-terracotta flex items-center justify-center
                            text-espresso text-2xl font-serif font-bold shadow-lg shadow-terracotta/30">
              "
            </div>

            <div className="mt-4 flex flex-col items-center gap-4">
              <StarRating count={items[active].stars} />

              <p
                key={active}
                className={`text-cream/80 text-lg sm:text-xl leading-relaxed italic
                            animate-scale-in ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}
              >
                "{items[active].text}"
              </p>

              <div className="flex flex-col items-center gap-1 mt-2">
                {/* Avatar circle */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-terracotta to-clay
                                flex items-center justify-center text-cream font-bold text-lg mb-1">
                  {items[active].name[0]}
                </div>
                <p className={`text-cream font-semibold ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {items[active].name}
                </p>
                <p className={`text-cream/40 text-sm ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {items[active].role}
                </p>
              </div>
            </div>
          </div>

          {/* Dots nav */}
          <div className="flex justify-center gap-2 mb-12">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => { setActive(i); clearInterval(timerRef.current) }}
                className="rounded-full transition-all duration-300"
                style={{
                  width:      i === active ? '28px' : '8px',
                  height:     '8px',
                  background: i === active ? '#C4622D' : 'rgba(196,98,45,0.25)',
                }}
              />
            ))}
          </div>

          {/* All testimonial cards row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.slice(0, 3).map((item, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`glass-card p-5 text-left transition-all duration-300 cursor-pointer
                            ${active === i ? 'border-terracotta/50 scale-[1.02]' : ''}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-terracotta to-clay
                                  flex items-center justify-center text-cream font-bold text-sm flex-shrink-0">
                    {item.name[0]}
                  </div>
                  <div>
                    <p className={`text-cream text-sm font-semibold ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {item.name}
                    </p>
                    <p className={`text-cream/40 text-xs ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {item.role}
                    </p>
                  </div>
                </div>
                <StarRating count={item.stars} />
                <p className={`text-cream/60 text-xs mt-2 leading-relaxed line-clamp-2
                               ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  "{item.text}"
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}