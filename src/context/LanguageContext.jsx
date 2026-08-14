import { createContext, useContext, useState } from 'react'
import { strings } from '../i18n/strings'

// ── Change this to 'hi' to make Hindi the default ──
const DEFAULT_LANG = 'en'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(DEFAULT_LANG)
  const t = strings[lang]
  const toggle = () => setLang(l => (l === 'en' ? 'hi' : 'en'))

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}