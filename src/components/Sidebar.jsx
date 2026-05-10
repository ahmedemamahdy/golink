import { NavLink, Link } from 'react-router-dom'
import { LogOut, X } from 'lucide-react'
import Logo from './Logo.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function Sidebar({ items, profile, open, onClose }) {
  const { t } = useLanguage()
  return (
    <>
      {/* mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed md:sticky top-0 inset-y-0 z-40 md:z-10 h-screen w-64 shrink-0 bg-white border-r border-gray-100 flex flex-col transform transition-transform ${
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } rtl:translate-x-0 rtl:right-0 rtl:left-auto rtl:border-l rtl:border-r-0`}
      >
        <div className="px-5 h-16 flex items-center justify-between border-b border-gray-100">
          <Logo />
          <button
            className="md:hidden p-1.5 text-text-secondary"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-bg-light text-primary'
                    : 'text-text-secondary hover:bg-bg-light hover:text-text-primary'
                }`
              }
            >
              {item.icon && <item.icon size={18} />}
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto rtl:mr-auto rtl:ml-0 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-accent text-white text-[11px] font-bold">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-gray-100 p-3">
          <LanguageToggle />
          {profile && (
            <Link
              to={profile.settingsHref || '#'}
              className="mt-2 flex items-center gap-3 px-3 py-2 rounded-md hover:bg-bg-light transition-colors"
              onClick={onClose}
            >
              <img
                src={profile.avatar}
                alt=""
                className="h-9 w-9 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold truncate">{profile.name}</div>
                <div className="text-xs muted truncate">{profile.subtitle}</div>
              </div>
            </Link>
          )}
          <Link
            to="/"
            className="mt-1 flex items-center gap-3 px-3 py-2 rounded-md text-sm font-semibold text-text-secondary hover:bg-bg-light"
          >
            <LogOut size={16} />
            {t('nav.logout')}
          </Link>
        </div>
      </aside>
    </>
  )
}
