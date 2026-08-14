import { useEffect, useRef, useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { Instagram, Facebook, Youtube, Phone } from 'lucide-react'

/* ── Update these with real team data ── */
export const teamData = {
  en: [
    {
      id: 'founder1',
      name: 'Shah Kamar',
      role: '',
      role2: 'Founder & CEO',
      bio2: 'Visionary behind Kulhad Bite. Passionate about sustainable food, Indian traditions, and turning a simple kulhad into a brand story.',
      avatar: "images/founders/kamar.png",
      bio: "",
      phone: '+91 8789297699',
      social: { instagram: 'https://www.instagram.com/s_qamar__?igsh=MXAwOXhtNnB1NnFsag==',  },
    },
    {
      id: 'founder2',
      name: 'Salman Ansari',
      role2: 'Co-Founder & Operations',
      role: '',
      bio2: 'Handles production, quality control, and logistics. Ensures every kulhad that leaves our facility is perfect.',
      avatar: "images/founders/salman.png",
      bio: "",
      phone: '+91 7492918845',
      social: { instagram: 'https://www.instagram.com/salman.2.o?igsh=MXIwdWt1MDlwbzhkZw==',  },
    },
    {
      id: 'founder3',
      name: 'Saif Raja',
      role2: 'Co-Founder & Operations',
      role: '',
      bio2: 'Handles production, quality control, and logistics. Ensures every kulhad that leaves our facility is perfect.',
      avatar: "images/founders/saif.png",
      bio: "",
      phone: '+91 7492918845',
      social: { instagram: 'https://www.instagram.com/muhammed_saif_07?igsh=bnZibGIzM3Y5dng4', },
    },
  ],
  hi: [
    {
      id: 'founder1',
      name: 'शाह कमर ',
      role2: 'संस्थापक और CEO',
      role:"",
      bio:"",
      bio2: 'कुल्हड़ बाइट के पीछे की सोच। टिकाऊ भोजन, भारतीय परंपराओं और एक साधारण कुल्हड़ को ब्रांड बनाने के प्रति जुनूनी।',
      avatar: "images/founders/kamar.png",
      phone: '+91 8789297699',
      social: { instagram: 'https://www.instagram.com/s_qamar__?igsh=MXAwOXhtNnB1NnFsag==',  },
    },
    {
      id: 'founder2',
      name: 'सलमान अंसारी ',
      role2: 'सह-संस्थापक और संचालन',
      bio2: 'उत्पादन, गुणवत्ता नियंत्रण और लॉजिस्टिक्स संभालते हैं। हर कुल्हड़ को परफेक्ट बनाना इनकी जिम्मेदारी।',
      role:"",
      bio:"",
      avatar: "images/founders/salman.png",
      phone: '+91 7492918845',
      social: { instagram: 'https://www.instagram.com/salman.2.o?igsh=MXIwdWt1MDlwbzhkZw==',  },
    },
    {
      id: 'worker1',
      name: 'सैफ राजा ',
      role2: 'मुख्य कारीगर',
      bio3: 'पारंपरिक चाक पर कुल्हड़ बनाने में माहिर। कई वर्षों का अनुभव।',
      role:"",
      bio:"",
      avatar: "images/founders/saif.png",
      phone: '+91 7492918845',
      social: { instagram: 'https://www.instagram.com/muhammed_saif_07?igsh=bnZibGIzM3Y5dng4',  },
    
    },
  ],
}

function TeamCard({ member, index, visible, lang }) {
  return (
    <div
      className={`glass-card p-6 flex flex-col items-center text-center gap-4
                  transition-all duration-700
                  ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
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

      {/* Name & role */}
      <div>
        <h3 className={`font-display font-bold text-xl text-cream
                        ${lang === 'hi' ? 'font-hindi' : ''}`}>
          {member.name}
        </h3>
        <p className={`text-terracotta text-sm font-medium mt-0.5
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
      <a
        href={`tel:${member.phone}`}
        className="flex items-center gap-2 text-sm text-cream/60 hover:text-terracotta
                   transition-colors duration-200"
      >
        <Phone size={14} />
        <span className={lang === 'hi' ? 'font-hindi' : ''}>{member.phone}</span>
      </a>

      {/* Social links */}
      <div className="flex gap-3 mt-auto">
        {member.social.instagram && (
          <a href={member.social.instagram} target="_blank" rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-terracotta/30 flex items-center justify-center
                        text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
            <Instagram size={14} />
          </a>
        )}
        {member.social.facebook && (
          <a href={member.social.facebook} target="_blank" rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-terracotta/30 flex items-center justify-center
                        text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
            <Facebook size={14} />
          </a>
        )}
        {member.social.youtube && (
          <a href={member.social.youtube} target="_blank" rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-terracotta/30 flex items-center justify-center
                        text-cream/50 hover:text-terracotta hover:border-terracotta transition-all duration-200">
            <Youtube size={14} />
          </a>
        )}
      </div>
    </div>
  )
}

export default function Team() {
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

  const members = teamData[lang]

  return (
    <section
      id="team"
      ref={ref}
      className="relative bg-espresso py-24 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-terracotta/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700
                         ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-terracotta text-xs font-semibold tracking-widest uppercase mb-3 block">
            {lang === 'hi' ? 'हमारी टीम' : 'Our Team'}
          </span>
          <h2 className={`section-heading text-4xl sm:text-5xl lg:text-6xl mb-4
                          ${lang === 'hi' ? 'font-hindi' : 'font-display'}`}>
            {t.team.heading}
          </h2>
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

        {/* Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`}>
          {members.map((m, i) => (
            <TeamCard
              key={m.id}
              member={m}
              index={i}
              visible={visible}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </section>
  )
}