import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { LayoutDashboard, Building2, Search, Megaphone, Star, Settings, Menu } from 'lucide-react'
import Sidebar from '../components/Sidebar.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

const companyAvatar = `https://ui-avatars.com/api/?name=Al-Shaya+Group&background=1B4D5C&color=fff&bold=true&size=256`

export default function CompanyLayout() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  const items = [
    { to: '/company', label: t('dashboard.overview'), icon: LayoutDashboard, end: true },
    { to: '/company/profile', label: t('dashboard.company'), icon: Building2 },
    { to: '/company/discover', label: t('dashboard.discover'), icon: Search },
    { to: '/company/campaigns', label: t('dashboard.campaigns'), icon: Megaphone, badge: 3 },
    { to: '/company/reviews', label: t('dashboard.reviews'), icon: Star },
    { to: '/company/settings', label: t('dashboard.settings'), icon: Settings }
  ]

  const profile = {
    name: 'Al-Shaya Group',
    subtitle: 'Brand · Kuwait',
    avatar: companyAvatar,
    settingsHref: '/company/settings'
  }

  return (
    <div className="min-h-screen flex bg-bg-light">
      <Sidebar items={items} profile={profile} open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="md:hidden h-14 bg-white border-b border-gray-100 flex items-center px-4 sticky top-0 z-20">
          <button onClick={() => setOpen(true)} className="p-2 -ml-2" aria-label="Open menu">
            <Menu size={20} />
          </button>
          <span className="ml-2 font-semibold">GoLink — Brand</span>
        </header>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
