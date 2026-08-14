import { useState, useEffect } from 'react'
import { useLang } from '../context/LanguageContext'

const PHONE = '8789297699' // ← Replace with actual WhatsApp number (91 + 10 digit number, no spaces)

const messages = {
  en: {
    default:  'Hi! I want to place a bulk order for Kulhad Bite edible kulhads. Please share details.',
    product:  'Hi! I am interested in ordering {product} from Kulhad Bite. Please share pricing and MOQ details.',
    event:    'Hi! I want to enquire about Kulhad Bite for an event/party. Please get in touch.',
    contact:  'Hi! I want to know more about Kulhad Bite. Please contact me.',
  },
  hi: {
    default:  'नमस्ते! मैं कुल्हड़ बाइट के लिए बल्क ऑर्डर देना चाहता/चाहती हूं। कृपया जानकारी दें।',
    product:  'नमस्ते! मैं {product} ऑर्डर करने में रुचि रखता/रखती हूं। कृपया कीमत और MOQ बताएं।',
    event:    'नमस्ते! मैं इवेंट/पार्टी के लिए कुल्हड़ बाइट के बारे में जानना चाहता/चाहती हूं।',
    contact:  'नमस्ते! मैं कुल्हड़ बाइट के बारे में अधिक जानना चाहता/चाहती हूं।',
  },
}

export function useWhatsApp() {
  const { lang } = useLang()

  const openWhatsApp = (type = 'default', productName = '') => {
    const msg = messages[lang][type].replace('{product}', productName)
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank')
  }

  return { openWhatsApp }
}

export default function WhatsAppButton() {
  const { lang }          = useLang()
  const { openWhatsApp }  = useWhatsApp()
  const [visible, setVisible]   = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const [pulse, setPulse]       = useState(true)
  const [count, setCount]       = useState(0)

  /* Show button after 2 seconds */
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(t)
  }, [])

  /* Stop pulse after 6 seconds, show tooltip once at 4s */
  useEffect(() => {
    const t1 = setTimeout(() => setShowTooltip(true),  4000)
    const t2 = setTimeout(() => setShowTooltip(false), 8000)
    const t3 = setTimeout(() => setPulse(false),       10000)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [])

  /* Show tooltip again every 30 seconds */
  useEffect(() => {
    const interval = setInterval(() => {
      setShowTooltip(true)
      setTimeout(() => setShowTooltip(false), 5000)
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const label = lang === 'hi' ? 'ऑर्डर करें' : 'Order Now'
  const sub   = lang === 'hi' ? 'WhatsApp पर बात करें' : 'Chat on WhatsApp'

  return (
    <>
      {/* ── Main floating button ── */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3
                    transition-all duration-500
                    ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >

        {/* Tooltip card */}
        <div
          className={`transition-all duration-300 origin-bottom-right
                      ${showTooltip
                        ? 'opacity-100 scale-100 translate-y-0'
                        : 'opacity-0 scale-95 translate-y-2 pointer-events-none'}`}
        >
          <div
            className="glass-card px-4 py-3 flex items-center gap-3 cursor-pointer
                       hover:border-terracotta/50 transition-all duration-200 group"
            onClick={() => openWhatsApp('default')}
          >
            {/* WhatsApp icon small */}
            <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
              <WhatsAppIcon size={16} color="white"/>
            </div>
            <div>
              <p className={`text-cream text-sm font-semibold leading-tight
                             ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {label}
              </p>
              <p className={`text-cream/50 text-xs ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {sub}
              </p>
            </div>
            <span className="text-terracotta text-sm group-hover:translate-x-1
                             transition-transform duration-200">→</span>
          </div>

          {/* Pointer arrow */}
          <div className="flex justify-end pr-5">
            <div className="w-3 h-3 bg-chocolate border-b border-r border-terracotta/20
                            rotate-45 -mt-1.5"/>
          </div>
        </div>

        {/* Main FAB button */}
        <button
          onClick={() => {
            setCount(c => c + 1)
            setShowTooltip(false)
            openWhatsApp('default')
          }}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => {}}
          aria-label="WhatsApp Order"
          className="relative w-16 h-16 rounded-full shadow-2xl
                     flex items-center justify-center
                     transition-transform duration-200 hover:scale-110 active:scale-95"
          style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
        >
          {/* Pulse rings */}
          {pulse && (
            <>
              <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-40"
                style={{ animation: 'ripple 2s ease-out infinite' }}/>
              <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-25"
                style={{ animation: 'ripple 2s ease-out infinite 0.5s' }}/>
            </>
          )}

          {/* Icon */}
          <WhatsAppIcon size={30} color="white"/>

          {/* Notification dot */}
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-terracotta
                          flex items-center justify-center border-2 border-espresso">
            <span className="text-[9px] font-bold text-espresso">1</span>
          </div>
        </button>
      </div>
    </>
  )
}

/* ── WhatsApp SVG Icon ── */
function WhatsAppIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.486a.75.75 0 00.921.921l5.684-1.473A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.523-5.204-1.432l-.374-.223-3.873 1.004 1.022-3.77-.245-.389A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  )
}