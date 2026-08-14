import { Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import EventsPage from './pages/EventsPage'
import TeamPage from './pages/TeamPage'
import ProductsPage from './pages/ProductsPage'
import ContactPage from './pages/ContactPage'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollKulhad from './components/ScrollKulhad'
import PageScrollProgress from './components/PageScrollProgress'

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-espresso text-cream overflow-x-hidden">
        
        
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <WhatsAppButton />
        <Footer />
      </div>
    </LanguageProvider>
  )
}