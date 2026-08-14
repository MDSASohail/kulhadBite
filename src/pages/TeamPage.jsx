import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LanguageContext'
import { ArrowLeft, Instagram, Facebook, Youtube, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { teamData } from '../components/Team'

export default function TeamPage() {
  const { t, lang } = useLang()
  const members = teamData[lang]

  return (
    <>
      <Helmet>
        <title>Our Team – Kulhad Bite | Founders & Artisans Siwan Bihar</title>
        <meta name="description"
          content="Meet the passionate team behind Kulhad Bite — founders, artisans and the people bringing edible kulhads to Siwan, Bihar." />
        <link rel="canonical" href="https://kulhadbite.in/team" />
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
              {lang === 'hi' ? 'हमारे लोग' : 'Our People'}
            </span>
            <h1 className={`section-heading text-4xl sm:text-5xl lg:text-6xl mb-4
                            ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
              {t.team.heading}
            </h1>
            <p className={`text-cream/60 text-lg max-w-xl mx-auto
                           ${lang === 'hi' ? 'font-hindi' : ''}`}>
              {t.team.sub}
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-terracotta" />
              <div className="w-2 h-2 rounded-full bg-terracotta" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-terracotta" />
            </div>
          </div>

          {/* Team cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {members.map((member) => (
              <div key={member.id} className="glass-card p-8 flex flex-col items-center text-center gap-5">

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

                {/* Name & role */}
                <div>
                  <h2 className={`font-display font-bold text-2xl text-cream
                                  ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {member.name}
                  </h2>
                  <p className={`text-terracotta font-medium mt-1
                                 ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {member.role}
                  </p>
                </div>

                {/* Bio */}
                <p className={`text-cream/60 text-sm leading-relaxed
                               ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {member.bio}
                </p>

                {/* Phone */}
                <a href={`tel:${member.phone}`}
                  className="flex items-center gap-2 text-sm text-cream/60 hover:text-terracotta
                              transition-colors duration-200 bg-espresso/50 px-4 py-2 rounded-full
                              border border-terracotta/20 hover:border-terracotta/50">
                  <Phone size={14} />
                  {member.phone}
                </a>

                {/* Socials */}
                <div className="flex gap-3">
                  {member.social.instagram && (
                    <a href={member.social.instagram} target="_blank" rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-terracotta/30 flex items-center justify-center
                                  text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
                      <Instagram size={15} />
                    </a>
                  )}
                  {member.social.facebook && (
                    <a href={member.social.facebook} target="_blank" rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-terracotta/30 flex items-center justify-center
                                  text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
                      <Facebook size={15} />
                    </a>
                  )}
                  {member.social.youtube && (
                    <a href={member.social.youtube} target="_blank" rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-terracotta/30 flex items-center justify-center
                                  text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
                      <Youtube size={15} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Join the team CTA */}
          <div className="glass-card p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                              w-96 h-96 bg-terracotta/5 rounded-full blur-3xl" />
            </div>
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="text-5xl">🤝</div>
              <h3 className={`font-display font-bold text-2xl text-cream
                              ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {lang === 'hi' ? 'हमारी टीम में शामिल हों' : 'Want to Join Our Team?'}
              </h3>
              <p className={`text-cream/60 max-w-md
                             ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {lang === 'hi'
                  ? 'हम हमेशा उत्साही लोगों की तलाश में हैं। हमसे संपर्क करें।'
                  : "We're always looking for passionate people. Get in touch with us."}
              </p>
              <Link
                to="/contact"
                className={`btn-glow px-8 py-3 text-sm mt-2
                            ${lang === 'hi' ? 'font-hindi' : ''}`}>
                {lang === 'hi' ? 'संपर्क करें →' : 'Contact Us →'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}