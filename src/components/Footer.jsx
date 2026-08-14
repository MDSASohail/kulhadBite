import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { Instagram, Facebook, Youtube, MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  const { t, lang } = useLang()

  const navLinks = [
    { to: '/',        label: t.nav.home },
    { to: '/#products', label: t.nav.products },
    { to: '/events',  label: t.nav.events },
    { to: '/team',    label: t.nav.team },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <footer className="relative bg-chocolate overflow-hidden">

      {/* Top border glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-terracotta/50 to-transparent" />

      {/* Steam decoration at top */}
      <div className="relative flex justify-center pt-10 pb-4">
        <div className="flex items-end gap-4">
          {/* Wooden table kulhad scene */}
          <div className="flex flex-col items-center gap-2">
            {/* Steam lines */}
            <div className="flex gap-3 h-12 items-end">
              {[0, 0.6, 1.2].map((delay, i) => (
                <div
                  key={i}
                  className="steam-line"
                  style={{ height: `${30 + i * 8}px`, animationDelay: `${delay}s` }}
                />
              ))}
            </div>
            {/* Mini kulhad emoji */}
            <div className="text-4xl select-none">🏺</div>
            {/* Wooden table surface */}
            <div className="w-24 h-3 rounded-full bg-gradient-to-r from-clay/40 via-clay/70 to-clay/40
                            border-t border-terracotta/20" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="Kulhad Bite" className="w-10 h-10 object-contain" />
              <div>
                <p className="font-display font-bold text-lg text-cream">Kulhad Bite</p>
                <p className="text-terracotta text-[10px] font-medium tracking-widest uppercase">
                  {t.nav.tagline}
                </p>
              </div>
            </Link>
            <p className={`text-cream/50 text-sm leading-relaxed
                           ${lang === 'hi' ? 'font-hindi' : ''}`}>
              {t.footer.tagline}
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-2">
              {[
                { href: 'https://instagram.com/kulhadbite', icon: Instagram, label: 'Instagram' },
                { href: 'https://facebook.com/kulhadbite',  icon: Facebook,  label: 'Facebook' },
                { href: 'https://youtube.com/@kulhadbite',  icon: Youtube,   label: 'YouTube' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-terracotta/30 flex items-center justify-center
                             text-cream/50 hover:text-terracotta hover:border-terracotta
                             hover:bg-terracotta/10 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-4">
            <h4 className={`text-cream font-semibold text-sm tracking-wide uppercase
                            ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}>
              {lang === 'hi' ? 'लिंक्स' : 'Quick Links'}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`text-cream/50 text-sm hover:text-terracotta transition-colors duration-200
                                ${lang === 'hi' ? 'font-hindi' : ''}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="flex flex-col gap-4">
            <h4 className={`text-cream font-semibold text-sm tracking-wide uppercase
                            ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}>
              {lang === 'hi' ? 'हमारे कुल्हड़' : 'Our Kulhads'}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { to: '/products/classic-clay', label: lang === 'hi' ? 'क्लासिक क्ले' : 'Classic Clay' },
                { to: '/products/chocolate',    label: lang === 'hi' ? 'चॉकलेट कुल्हड़' : 'Chocolate Kulhad' },
                { to: '/products/elaichi',      label: lang === 'hi' ? 'इलायची कुल्हड़' : 'Elaichi Kulhad' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`text-cream/50 text-sm hover:text-terracotta transition-colors duration-200
                                ${lang === 'hi' ? 'font-hindi' : ''}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <span className={`text-cream/25 text-sm italic
                                  ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {lang === 'hi' ? '+ और भी जल्द...' : '+ More coming soon...'}
                </span>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-4">
            <h4 className={`text-cream font-semibold text-sm tracking-wide uppercase
                            ${lang === 'hi' ? 'font-hindi tracking-normal' : ''}`}>
              {lang === 'hi' ? 'संपर्क' : 'Contact'}
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-terracotta mt-0.5 flex-shrink-0" />
                <span className={`text-cream/50 text-sm ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {t.contact.location}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={14} className="text-terracotta mt-0.5 flex-shrink-0" />
                <span className={`text-cream/50 text-sm ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {t.contact.hours}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="text-terracotta mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+91XXXXXXXXXX"
                  className={`text-cream/50 text-sm hover:text-terracotta transition-colors
                              ${lang === 'hi' ? 'font-hindi' : ''}`}
                >
                  +91 XXXXX XXXXX
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-terracotta/10
                        flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className={`text-cream/30 text-xs ${lang === 'hi' ? 'font-hindi' : ''}`}>
            {t.footer.rights}
          </p>
          <p className={`text-cream/30 text-xs ${lang === 'hi' ? 'font-hindi' : ''}`}>
            {t.footer.made}
          </p>
        </div>
      </div>
    </footer>
  )
}