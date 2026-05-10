import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import en from '../i18n/en.js'
import ar from '../i18n/ar.js'

const dictionaries = { en, ar }

const LanguageContext = createContext({
  lang: 'en',
  dir: 'ltr',
  toggle: () => {},
  setLang: () => {},
  t: (k) => k
})

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('golink-lang') || 'en'
    }
    return 'en'
  })

  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem('golink-lang', lang)
  }, [lang, dir])

  const toggle = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'))
  }, [])

  const t = useCallback(
    (key) => {
      const dict = dictionaries[lang] || dictionaries.en
      const keys = key.split('.')
      let val = dict
      for (const k of keys) {
        if (val && typeof val === 'object' && k in val) {
          val = val[k]
        } else {
          return key
        }
      }
      return typeof val === 'string' ? val : key
    },
    [lang]
  )

  return (
    <LanguageContext.Provider value={{ lang, dir, toggle, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
