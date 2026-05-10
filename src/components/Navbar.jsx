import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function Navbar() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/marketplace', label: t('nav.marketplace') },
    { to: '/pricing', label: t('nav.pricing') }
  ]

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="container-xl flex items-center justify-between h-16">
        <Logo />
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive ? 'text-primary bg-bg-light' : 'text-text-secondary hover:text-primary'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <LanguageToggle />
          <Link to="/login" className="btn-ghost btn-sm">
            {t('nav.login')}
          </Link>
          <Link to="/signup" className="btn-primary btn-sm">
            {t('nav.signup')}
          </Link>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 -mr-2 text-text-primary"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="container-xl py-3 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-semibold ${
                    isActive ? 'text-primary bg-bg-light' : 'text-text-secondary'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="flex items-center justify-between mt-2 pt-3 border-t border-gray-100">
              <LanguageToggle />
              <div className="flex gap-2">
                <Link to="/login" className="btn-ghost btn-sm" onClick={() => setOpen(false)}>
                  {t('nav.login')}
                </Link>
                <Link to="/signup" className="btn-primary btn-sm" onClick={() => setOpen(false)}>
                  {t('nav.signup')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
