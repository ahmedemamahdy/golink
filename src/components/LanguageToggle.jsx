import { Globe } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function LanguageToggle({ dark = false }) {
  const { lang, toggle } = useLanguage()
  return (
    <button
      onClick={toggle}
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold transition-colors ${
        dark
          ? 'text-white/90 hover:bg-white/10'
          : 'text-text-primary hover:bg-bg-light'
      }`}
      aria-label="Toggle language"
    >
      <Globe size={16} />
      {lang === 'en' ? 'عربي' : 'EN'}
    </button>
  )
}
