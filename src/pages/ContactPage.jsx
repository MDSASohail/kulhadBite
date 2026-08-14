import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LanguageContext'
import { ArrowLeft, MapPin, Phone, Clock, Instagram, Facebook, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'
import { teamData } from '../components/Team'

export default function ContactPage() {
  const { t, lang } = useLang()
  const members = teamData[lang]

  const socials = [
    { icon: Instagram, label: 'Instagram', handle: '@kulhadbite', href: 'https://instagram.com/kulhadbite', color: '#E1306C' },
    { icon: Facebook, label: 'Facebook', handle: 'Kulhad Bite', href: 'https://facebook.com/kulhadbite', color: '#1877F2' },
    { icon: Youtube, label: 'YouTube', handle: '@kulhadbite', href: 'https://youtube.com/@kulhadbite', color: '#FF0000' },
  ]

  return (
    <>
      <Helmet>
        <title>Contact – Kulhad Bite | Bulk Orders Siwan Bihar</title>
        <meta name="description"
          content="Contact Kulhad Bite for bulk kulhad orders, events, and partnerships. Located in Siwan, Bihar. Reach our founders directly." />
        <link rel="canonical" href="https://kulhadbite.in/contact" />
      </Helmet>

      <div className="min-h-screen bg-espresso pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <Link to="/"
            className={`inline-flex items-center gap-2 text-cream/50 hover:text-terracotta
                        transition-colors text-sm mb-10 ${lang === 'hi' ? 'font-hindi' : ''}`}>
            <ArrowLeft size={16} />
            {t.misc.backToHome}
          </Link>

          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-terracotta text-xs font-semibold tracking-widest uppercase mb-3 block">
              {lang === 'hi' ? 'बात करें' : 'Get in Touch'}
            </span>
            <h1 className={`section-heading text-4xl sm:text-5xl lg:text-6xl mb-4
                            ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
              {t.contact.heading}
            </h1>
            <p className={`text-cream/60 text-lg max-w-2xl mx-auto
                           ${lang === 'hi' ? 'font-hindi' : ''}`}>
              {t.contact.sub}
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-terracotta" />
              <div className="w-2 h-2 rounded-full bg-terracotta" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-terracotta" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">

            {/* Business info */}
            <div className="lg:col-span-1 flex flex-col gap-4">

              {/* Location */}
              <div className="glass-card p-6 flex flex-col gap-4">
                <h3 className={`font-display font-bold text-lg text-cream
                                ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {lang === 'hi' ? 'हमारा पता' : 'Our Location'}
                </h3>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-terracotta/10 border border-terracotta/20
                                  flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={16} className="text-terracotta" />
                  </div>
                  <div>
                    <p className={`text-cream font-semibold ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {t.contact.location}
                    </p>
                    <p className={`text-cream/50 text-sm mt-0.5 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {lang === 'hi' ? 'पूरा पता जल्द आएगा' : 'Full address coming soon'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-terracotta/10 border border-terracotta/20
                                  flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock size={16} className="text-terracotta" />
                  </div>
                  <div>
                    <p className={`text-cream font-semibold ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {lang === 'hi' ? 'कार्य समय' : 'Business Hours'}
                    </p>
                    <p className={`text-cream/50 text-sm mt-0.5 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {t.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="glass-card overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-chocolate to-espresso
                                flex flex-col items-center justify-center gap-2 border-b border-terracotta/10">
                  <span className="text-4xl">🗺️</span>
                  <p className={`text-cream/40 text-sm ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? 'सिवान, बिहार' : 'Siwan, Bihar'}
                  </p>
                  <a
                    href="https://maps.google.com/?q=Siwan,Bihar,India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-terracotta text-xs hover:underline ${lang === 'hi' ? 'font-hindi' : ''}`}
                  >
                    {lang === 'hi' ? 'Google Maps पर खोलें' : 'Open in Google Maps'}
                  </a>
                </div>
              </div>

              {/* Social links */}
              <div className="glass-card p-6 flex flex-col gap-4">
                <h3 className={`font-display font-bold text-lg text-cream
                                ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {t.contact.social}
                </h3>
                <div className="flex flex-col gap-3">
                  {socials.map(({ icon: Icon, label, handle, href, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl border border-transparent
                                 hover:border-terracotta/20 hover:bg-terracotta/5 transition-all duration-200"
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${color}22`, border: `1px solid ${color}44` }}
                      >
                        <Icon size={16} style={{ color }} />
                      </div>
                      <div>
                        <p className="text-cream text-sm font-semibold">{label}</p>
                        <p className="text-cream/40 text-xs">{handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Team contacts */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <h3 className={`font-display font-bold text-2xl text-cream mb-2
                              ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {lang === 'hi' ? 'सीधे बात करें' : 'Reach Us Directly'}
              </h3>

              {members.map((member) => (
                <div
                  key={member.id}
                  className="glass-card p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-28 h-28 rounded-full overflow-hidden
                  border-4 border-terracotta/20
                  bg-gradient-to-br from-terracotta to-clay">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="absolute inset-0 rounded-full bg-terracotta/15 blur-xl scale-75 -z-10" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-bold text-lg text-cream
                                    ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
                      {member.name}
                    </h4>
                    <p className={`text-terracotta text-sm font-medium
                                   ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {member.role}
                    </p>
                    <p className={`text-cream/50 text-sm mt-1 leading-relaxed
                                   ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {member.bio}
                    </p>
                  </div>

                  {/* Contact actions */}
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <a
                      href={`tel:${member.phone}`}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl btn-glow text-sm"
                    >
                      <Phone size={14} />
                      {member.phone}
                    </a>
                    {/* Social row */}
                    <div className="flex gap-2 justify-end">
                      {member.social.instagram && (
                        <a href={member.social.instagram} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full border border-terracotta/30 flex items-center justify-center
                                      text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
                          <Instagram size={13} />
                        </a>
                      )}
                      {member.social.facebook && (
                        <a href={member.social.facebook} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full border border-terracotta/30 flex items-center justify-center
                                      text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
                          <Facebook size={13} />
                        </a>
                      )}
                      {member.social.youtube && (
                        <a href={member.social.youtube} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full border border-terracotta/30 flex items-center justify-center
                                      text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
                          <Youtube size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Bulk order note */}
              <div className="glass-card p-6 border-terracotta/30 bg-terracotta/5 mt-2">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📦</div>
                  <div>
                    <h4 className={`font-bold text-cream mb-1
                                    ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
                      {lang === 'hi' ? 'बल्क ऑर्डर' : 'Bulk Orders'}
                    </h4>
                    <p className={`text-cream/60 text-sm leading-relaxed
                                   ${lang === 'hi' ? 'font-hindi' : ''}`}>
                      {lang === 'hi'
                        ? 'कैफे, होटल, इवेंट या शादी के लिए थोक ऑर्डर के लिए सीधे फ़ाउंडर से बात करें। न्यूनतम ऑर्डर: 200 पीस।'
                        : 'For bulk orders for cafés, hotels, events or weddings — speak directly with our founders. Minimum order: 200 pieces.'}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {(lang === 'hi'
                        ? ['☕ कैफे', '🏨 होटल', '💍 शादी', '🎉 इवेंट', '🏫 स्कूल']
                        : ['☕ Cafés', '🏨 Hotels', '💍 Weddings', '🎉 Events', '🏫 Schools']
                      ).map(tag => (
                        <span key={tag}
                          className={`text-xs px-3 py-1 rounded-full bg-terracotta/10 border border-terracotta/20
                                      text-cream/60 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}