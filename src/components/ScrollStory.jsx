

const stepConfigs = [
  {
    color: '#8B4513',
    img: '/images/kulhad-flavors.png',
    // imgPos: 'center center',
    textSide: 'right',
    imgPos: 'center',
    en: 'Classic Clay. Chocolate dipped. Elaichi infused. Three flavors, one promise — zero waste.',
    hi: 'क्लासिक क्ले। चॉकलेट में डूबा। इलायची से महकता। तीन स्वाद, एक वादा — ज़ीरो वेस्ट।',
  },
  {
    color: '#5A8A3C',
    img: '/images/kulhad-pouring.png',
    // imgPos: 'center 40%',
    textSide: 'left',
    imgPos: 'center',
    en: 'Pour in your steaming chai. Watch the warmth seep through. A taste no paper cup can offer.',
    hi: 'गरम चाय डालो। मिट्टी से गर्माहट महसूस करो। एक स्वाद जो कोई पेपर कप नहीं दे सकता।',
  },
  {
    color: '#C4622D',
    img: '/images/kulhad-bite-moment.png',
    // imgPos: 'center center',
     textSide: 'right',
    imgPos: 'center',
    en: 'Sip it. Savour it. Then eat the cup. Zero waste. Pure joy. That\'s the Kulhad Bite promise.',
    hi: 'पियो। आनंद लो। फिर कप खाओ। ज़ीरो वेस्ट। पूरा मज़ा। यही है कुल्हड़ बाइट का वादा।',
  },
]

/* Updated story keys to only use s3, s4, s5 */
const storyLabels = {
  en: ['The Flavor', 'The Pour', 'The Bite'],
  hi: ['स्वाद', 'डालो', 'खाओ'],
}

const storyTitles = {
  en: ['Coated in Indulgence', 'Fill It. Sip It. Savor It.', 'Then... Eat the Cup.'],
  hi: ['लज़ीज़ परत में लिपटा', 'डालो। पियो। मज़ा लो।', 'फिर... कुल्हड़ खाओ!'],
}

const storyDescs = {
  en: [
    'Dipped in rich chocolate, fragrant elaichi glaze, or left in its pure natural clay form — each bite tells a story.',
    'Pour your steaming chai or coffee. Let the warmth seep through the clay. Experience a taste no paper cup can offer.',
    'When your last sip is done, bite into the kulhad itself. Zero waste. Pure joy. That\'s the Kulhad Bite promise.',
  ],
  hi: [
    'गहरे चॉकलेट में डुबोया, इलायची की खुशबू में भीगा, या शुद्ध मिट्टी के रूप में — हर निवाला एक कहानी कहता है।',
    'गरम चाय या कॉफ़ी डालो। मिट्टी की गर्माहट महसूस करो। वो स्वाद जो कोई पेपर कप नहीं दे सकता।',
    'आखिरी घूंट के बाद, कुल्हड़ को खाओ। शून्य कचरा। पूरा मज़ा। यही है कुल्हड़ बाइट का वादा।',
  ],
}



import { useEffect, useRef, useState } from 'react'
import { useLang } from '../context/LanguageContext'









function ProgressDots({ total, active, colors }) {
  return (
    <div className="flex items-center gap-2">

      {Array.from({ length: total }).map((_, i) => {

        const isActive = i === active
        const isPassed = i < active

        return (
          <div
            key={i}
            className="relative h-2 rounded-full overflow-hidden
                       transition-all duration-700"
            style={{
              width: isActive ? '42px' : '8px',

              background:
                isPassed
                  ? `${colors[i]}80`
                  : 'rgba(196,98,45,0.18)',

              boxShadow:
                isActive
                  ? `0 0 12px ${colors[i]}66`
                  : 'none',
            }}
          >

            {isActive && (
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: colors[i],
                  transformOrigin: 'left',
                  animation: 'storyProgress 2s ease-out infinite',
                }}
              />
            )}

          </div>
        )
      })}

    </div>
  )
}

/* ── Single story step ── */
function StoryStep({ step, cfg, index, isActive, lang }) {
  const [entered, setEntered] = useState(false)
  const [imgVisible, setImgVisible] = useState(false)
  const [textVisible, setTextVisible] = useState(false)

  const ref = useRef(null)
  const imgRef = useRef(null)
  const contentRef = useRef(null)
  const floatingRef = useRef(null)

  /*
   * ----------------------------------------
   * ENTER VIEWPORT
   * ----------------------------------------
   */
  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entered) return

        setEntered(true)

        const imageTimer = setTimeout(() => {
          setImgVisible(true)
        }, 100)

        const textTimer = setTimeout(() => {
          setTextVisible(true)
        }, 450)

        return () => {
          clearTimeout(imageTimer)
          clearTimeout(textTimer)
        }
      },
      {
        threshold: 0.18,
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [entered])


  /*
   * ----------------------------------------
   * CINEMATIC SCROLL PARALLAX
   * ----------------------------------------
   */
  useEffect(() => {
    const element = ref.current
    const image = imgRef.current
    const floating = floatingRef.current

    if (!element || !image) return

    let ticking = false

    const updateParallax = () => {
      const rect = element.getBoundingClientRect()

      const viewportCenter = window.innerHeight / 2
      const elementCenter = rect.top + rect.height / 2

      const distance = elementCenter - viewportCenter

      /*
       * Keep movement subtle.
       * Large parallax values make the page feel cheap.
       */
      const progress = Math.max(
        -1,
        Math.min(1, distance / window.innerHeight)
      )

      const imageY = progress * -35
      const imageScale = isActive ? 1.08 : 1.04

      image.style.transform = `
        translate3d(0, ${imageY}px, 0)
        scale(${imageScale})
      `

      /*
       * Floating card gets a tiny opposite movement.
       */
      if (floating) {
        const cardY = progress * 18
        const cardRotate = progress * -2

        floating.style.transform = `
          translate3d(0, ${cardY}px, 0)
          rotate(${cardRotate}deg)
        `
      }

      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax)
        ticking = true
      }
    }

    updateParallax()

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [isActive])


  /*
   * ----------------------------------------
   * IMAGE ENTRANCE
   * ----------------------------------------
   */
  const imageStyle = {
    opacity: imgVisible ? 1 : 0,

    transform: imgVisible
      ? 'translate3d(0, 0, 0) scale(1.08)'
      : 'translate3d(0, 0, 0) scale(1.18)',

    clipPath: imgVisible
      ? 'inset(0% 0% 0% 0%)'
      : index % 2 === 0
        ? 'inset(0% 100% 0% 0%)'
        : 'inset(0% 0% 0% 100%)',

    transition: `
      clip-path 1.5s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 1s ease,
      transform 2s cubic-bezier(0.16, 1, 0.3, 1)
    `,

    willChange: 'transform, opacity, clip-path',
  }


  /*
   * ----------------------------------------
   * TEXT ENTRANCE
   * ----------------------------------------
   */
  const textItem = (delay = 0, distance = 35) => ({
    opacity: textVisible ? 1 : 0,

    transform: textVisible
      ? 'translate3d(0, 0, 0)'
      : `translate3d(0, ${distance}px, 0)`,

    filter: textVisible
      ? 'blur(0px)'
      : 'blur(8px)',

    transition: `
      opacity 0.9s ease ${delay}ms,
      transform 1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms,
      filter 1s ease ${delay}ms
    `,

    willChange: 'opacity, transform, filter',
  })


  const isLeft = cfg.textSide === 'left'


  return (
    <div
      ref={ref}
      className="relative min-h-screen flex items-center
                 overflow-hidden isolate"
    >

      {/* =========================================
          BACKGROUND IMAGE
      ========================================== */}
      <div className="absolute inset-0 overflow-hidden bg-espresso">

        <div
          ref={imgRef}
          className="absolute inset-[-8%]"
          style={imageStyle}
        >
          <img
            src={cfg.img}
            alt={step.title}
            className="
    w-full h-full object-cover
    transition-transform duration-1000
    group-hover/card:scale-110
  "
            style={{
              objectPosition: cfg.imgPos,
            }}
          />
        </div>


        {/* Cinematic dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            opacity: imgVisible ? 1 : 0,

            background: isLeft
              ? `
                linear-gradient(
                  90deg,
                  rgba(18,7,0,0.96) 0%,
                  rgba(18,7,0,0.86) 30%,
                  rgba(18,7,0,0.48) 55%,
                  rgba(18,7,0,0.12) 100%
                )
              `
              : `
                linear-gradient(
                  270deg,
                  rgba(18,7,0,0.96) 0%,
                  rgba(18,7,0,0.86) 30%,
                  rgba(18,7,0,0.48) 55%,
                  rgba(18,7,0,0.12) 100%
                )
              `,

            transition: 'opacity 1.4s ease',
          }}
        />


        {/* Bottom cinematic fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-[45%]
                     pointer-events-none"
          style={{
            background: `
              linear-gradient(
                to bottom,
                transparent 0%,
                rgba(18,7,0,0.35) 45%,
                rgba(18,7,0,0.98) 100%
              )
            `,
          }}
        />


        {/* Top cinematic fade */}
        <div
          className="absolute inset-x-0 top-0 h-32
                     pointer-events-none"
          style={{
            background: `
              linear-gradient(
                to bottom,
                rgba(18,7,0,0.55),
                transparent
              )
            `,
          }}
        />


        {/* Brand colour atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: cfg.color,
            opacity: imgVisible ? 0.055 : 0,
            mixBlendMode: 'color',
            transition: 'opacity 1.5s ease',
          }}
        />

      </div>


      {/* =========================================
          CINEMATIC FRAME
      ========================================== */}

      <div
        className="absolute top-0 left-0 right-0 h-px
                   pointer-events-none"
        style={{
          background: `
            linear-gradient(
              90deg,
              transparent,
              ${cfg.color}88,
              transparent
            )
          `,
          transform: imgVisible
            ? 'scaleX(1)'
            : 'scaleX(0)',
          transition:
            'transform 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s',
        }}
      />


      <div
        className="absolute bottom-0 left-0 right-0 h-px
                   pointer-events-none"
        style={{
          background: `
            linear-gradient(
              90deg,
              transparent,
              ${cfg.color}55,
              transparent
            )
          `,
          transform: imgVisible
            ? 'scaleX(1)'
            : 'scaleX(0)',
          transition:
            'transform 1.4s cubic-bezier(0.16,1,0.3,1) 0.45s',
        }}
      />


      {/* =========================================
          TEXT CONTENT
      ========================================== */}

      <div
        className={`
          relative z-10
          max-w-7xl mx-auto
          px-6 sm:px-8
          py-28
          w-full
          flex
          ${isLeft ? 'justify-start' : 'justify-end'}
        `}
      >

        <div
          ref={contentRef}
          className="max-w-xl"
        >

          {/* Step badge */}
          <div
            style={textItem(0)}
            className="flex items-center gap-3 mb-7"
          >

            <div
              className="relative w-12 h-12 rounded-full
                         flex items-center justify-center
                         text-sm font-bold
                         border-2"
              style={{
                borderColor: isActive
                  ? cfg.color
                  : 'rgba(196,98,45,0.2)',

                background: isActive
                  ? `${cfg.color}22`
                  : 'rgba(0,0,0,0.45)',

                color: isActive
                  ? '#F5D49A'
                  : 'rgba(245,212,154,0.25)',

                backdropFilter: 'blur(10px)',

                boxShadow: isActive
                  ? `0 0 30px ${cfg.color}30`
                  : 'none',

                transition:
                  'all 0.8s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              {String(index + 1).padStart(2, '0')}

              {/* tiny pulse */}
              {isActive && (
                <span
                  className="absolute inset-[-5px]
                             rounded-full border
                             animate-ping opacity-10"
                  style={{
                    borderColor: cfg.color,
                  }}
                />
              )}
            </div>


            <span
              className={`
                text-xs font-semibold
                tracking-[0.2em]
                uppercase
                px-3 py-1.5
                rounded-full
                backdrop-blur-md
                ${lang === 'hi'
                  ? 'font-hindi tracking-normal'
                  : ''}
              `}
              style={{
                background: isActive
                  ? `${cfg.color}25`
                  : 'rgba(0,0,0,0.35)',

                border: `
                  1px solid
                  ${isActive
                    ? cfg.color + '55'
                    : 'rgba(196,98,45,0.15)'}
                `,

                color: isActive
                  ? '#F5D49A'
                  : 'rgba(245,212,154,0.25)',

                transition:
                  'all 0.8s ease',
              }}
            >
              {step.label}
            </span>

          </div>


          {/* Title */}
          <div
            style={textItem(120, 45)}
            className="mb-6 overflow-hidden"
          >
            <h3
              className={`
                font-bold
                leading-[0.95]
                tracking-tight
                ${lang === 'hi'
                  ? 'font-hindi text-3xl sm:text-4xl md:text-5xl'
                  : 'font-display text-4xl sm:text-5xl md:text-6xl'
                }
              `}
              style={{
                color: isActive
                  ? '#F5D49A'
                  : 'rgba(245,212,154,0.12)',

                transition:
                  'color 1s ease',
              }}
            >
              {step.title}
            </h3>
          </div>


          {/* Description */}
          <div style={textItem(260, 35)}>
            <p
              className={`
                text-lg sm:text-xl
                leading-relaxed
                mb-5
                ${lang === 'hi'
                  ? 'font-hindi'
                  : ''
                }
              `}
              style={{
                color: isActive
                  ? 'rgba(245,212,154,0.82)'
                  : 'rgba(245,212,154,0.08)',

                transition:
                  'color 1s ease',
              }}
            >
              {step.desc}
            </p>
          </div>


          {/* Supporting line */}
          <div style={textItem(380, 25)}>
            <p
              className={`
                text-sm italic
                leading-relaxed
                ${lang === 'hi'
                  ? 'font-hindi'
                  : ''
                }
              `}
              style={{
                color: isActive
                  ? 'rgba(245,212,154,0.45)'
                  : 'rgba(245,212,154,0.06)',

                transition:
                  'color 1s ease',
              }}
            >
              {lang === 'hi'
                ? cfg.hi
                : cfg.en}
            </p>
          </div>


          {/* Accent line */}
          <div
            style={textItem(460, 20)}
          >
            <div
              className="mt-8 h-[2px] rounded-full"
              style={{
                width: isActive
                  ? '100px'
                  : '15px',

                background: cfg.color,

                opacity: isActive
                  ? 1
                  : 0.15,

                boxShadow: isActive
                  ? `0 0 18px ${cfg.color}99`
                  : 'none',

                transition:
                  'all 1s cubic-bezier(0.16,1,0.3,1)',
              }}
            />
          </div>


          {/* Last step CTA */}
          {index === 2 && isActive && (
            <div
              style={textItem(600, 25)}
              className="mt-9 flex flex-wrap gap-3"
            >

              <a
                href="/products"
                className={`
                  btn-glow
                  px-6 py-3
                  text-sm
                  ${lang === 'hi'
                    ? 'font-hindi'
                    : ''}
                `}
              >
                {lang === 'hi'
                  ? 'कुल्हड़ देखें →'
                  : 'See Our Kulhads →'}
              </a>

              <a
                href="/events"
                className={`
                  px-6 py-3
                  rounded-full
                  border
                  border-cream/20
                  text-cream/70
                  hover:border-cream/50
                  hover:text-cream
                  hover:bg-white/5
                  text-sm
                  transition-all
                  duration-300
                  backdrop-blur-md
                  bg-black/20
                  ${lang === 'hi'
                    ? 'font-hindi'
                    : ''}
                `}
              >
                {lang === 'hi'
                  ? 'हमारे इवेंट्स →'
                  : 'Our Events →'}
              </a>

            </div>
          )}

        </div>
      </div>


      {/* =========================================
          FLOATING IMAGE CARD
      ========================================== */}

      <div
        ref={floatingRef}
        className={`
          hidden lg:block
          absolute
          top-1/2
          -translate-y-1/2
          z-20
          ${isLeft
            ? 'right-10'
            : 'left-10'}
        `}
        style={{
          opacity: imgVisible ? 1 : 0,

          transform: imgVisible
            ? 'translate3d(0, 0, 0)'
            : 'translate3d(0, 40px, 0)',

          transition: `
            opacity 1s ease 0.7s,
            transform 1.2s cubic-bezier(0.16,1,0.3,1) 0.7s
          `,
        }}
      >

        <div
          className="relative overflow-hidden rounded-2xl
                     group/card"
          style={{
            width: '230px',
            height: '290px',

            border:
              `1px solid ${cfg.color}45`,

            boxShadow:
              `0 0 50px ${cfg.color}22,
               0 25px 70px rgba(0,0,0,0.65)`,

            animation:
              imgVisible
                ? 'float 6s ease-in-out infinite'
                : 'none',
          }}
        >

          <img
            src={cfg.img}
            alt={step.title}
            className="w-full h-full object-cover
                       transition-transform duration-1000
                       group-hover/card:scale-110"
            style={{
              objectPosition: cfg.imgPos,
            }}
          />


          {/* Image gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                linear-gradient(
                  to top,
                  rgba(18,7,0,0.95),
                  transparent 60%
                )
              `,
            }}
          />


          {/* Image label */}
          <div
            className="absolute bottom-0 left-0 right-0 p-5"
          >
            <p
              className={`
                text-[10px]
                font-semibold
                tracking-[0.2em]
                uppercase
                mb-1
                ${lang === 'hi'
                  ? 'font-hindi tracking-normal'
                  : ''}
              `}
              style={{
                color: cfg.color,
              }}
            >
              {step.label}
            </p>

            <p
              className={`
                text-cream/90
                text-sm
                font-medium
                leading-tight
                ${lang === 'hi'
                  ? 'font-hindi'
                  : 'font-display'}
              `}
            >
              {step.title}
            </p>
          </div>


          {/* Inner glow */}
          <div
            className="absolute inset-0
                       rounded-2xl
                       pointer-events-none"
            style={{
              boxShadow:
                `inset 0 0 40px ${cfg.color}18`,
            }}
          />

        </div>
      </div>


      {/* =========================================
          GIANT STEP NUMBER
      ========================================== */}

      <div
        className={`
          absolute
          font-display
          font-black
          select-none
          pointer-events-none
          ${isLeft
            ? 'right-6 bottom-4'
            : 'left-6 bottom-4'}
        `}
        style={{
          fontSize:
            'clamp(100px, 20vw, 220px)',

          color: cfg.color,

          opacity:
            isActive ? 0.075 : 0.015,

          lineHeight: 0.8,

          transform:
            imgVisible
              ? 'translate3d(0,0,0)'
              : 'translate3d(0,40px,0)',

          transition: `
            opacity 1s ease,
            transform 1.4s cubic-bezier(0.16,1,0.3,1)
          `,
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>


      {/* Side accent */}
      <div
        className="absolute top-1/2
                   -translate-y-1/2
                   w-px h-24
                   pointer-events-none"
        style={{
          [isLeft ? 'right' : 'left']: '18px',

          background: `
            linear-gradient(
              to bottom,
              transparent,
              ${cfg.color}66,
              transparent
            )
          `,

          opacity:
            imgVisible ? 1 : 0,

          transition:
            'opacity 1s ease 1s',
        }}
      />

    </div>
  )
}

/* ══ MAIN COMPONENT ══ */
export default function ScrollStory() {
  const { lang } = useLang()
  const [active, setActive] = useState(0)
  const stepsRef = useRef([])

  const steps = stepConfigs.map((_, i) => ({
    label: storyLabels[lang][i],
    title: storyTitles[lang][i],
    desc: storyDescs[lang][i],
  }))

  /* Detect active step */
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) setActive(Number(e.target.dataset.idx))
      })
    }, { threshold: 0.45 })

    stepsRef.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="story" className="relative bg-espresso">

      {/* ── Sticky top bar ── */}
      <div
        className="
    sticky top-0 z-40
    bg-[#170802]/75
    backdrop-blur-xl
    border-b border-cream/5
  "
      >
        <div
          className="
      max-w-7xl mx-auto
      px-6
      py-4
      flex items-center justify-between
    "
        >

          <div className="flex items-center gap-4">

            <div
              className="
          w-2 h-2
          rounded-full
          bg-terracotta
          shadow-[0_0_12px_rgba(196,98,45,0.7)]
          animate-pulse
        "
            />

            <h2
              className={`
          section-heading
          text-xl sm:text-2xl
          ${lang === 'hi'
                  ? 'font-hindi'
                  : 'font-display'}
        `}
            >
              {lang === 'hi'
                ? 'कुल्हड़ की कहानी'
                : 'The Kulhad Story'}
            </h2>

          </div>

          <ProgressDots
            total={steps.length}
            active={active}
            colors={stepConfigs.map(c => c.color)}
          />

        </div>
      </div>

      {/* ── Story steps ── */}
      {steps.map((step, i) => (
        <div
          key={i}
          data-idx={i}
          ref={el => stepsRef.current[i] = el}
        >
          <StoryStep
            step={step}
            cfg={stepConfigs[i]}
            index={i}
            isActive={active === i}
            lang={lang}
          />
        </div>
      ))}

      {/* Bottom fade */}
      <div className="h-32 bg-gradient-to-b from-espresso to-chocolate" />
    </section>
  )
}