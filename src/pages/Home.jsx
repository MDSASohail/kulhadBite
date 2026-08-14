import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LanguageContext'
import Hero         from '../components/Hero'
import ScrollStory  from '../components/ScrollStory'
import Products     from '../components/Products'
import Events       from '../components/Events'
import Testimonials from '../components/Testimonials'
import Team         from '../components/Team'

export default function Home() {
  const { lang } = useLang()

  return (
    <>
      <Helmet>
        <html lang={lang === 'hi' ? 'hi' : 'en'} />
        <title>Kulhad Bite – Siwan, Bihar | Edible Kulhad Chai & Coffee</title>
        <meta name="description"
          content="Kulhad Bite offers premium edible kulhad cups for chai and coffee in Siwan, Bihar. Eco-friendly, zero waste, handcrafted. Sip the chai, eat the cup!" />
        <link rel="canonical" href="https://kulhadbite.in/" />
      </Helmet>

      <Hero />
      <ScrollStory />
      <Products />
      <Events />
      <Testimonials />
      <Team />
    </>
  )
}