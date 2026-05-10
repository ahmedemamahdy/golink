import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { LayoutDashboard, User, FileText, ShieldCheck, Archive, BarChart3, Briefcase, Star, Settings, Menu } from 'lucide-react'
import Sidebar from '../components/Sidebar.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { currentCreator } from '../data/creators.js'

export default function DashboardLayout() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  const items = [
    { to: '/dashboard', label: t('dashboard.overview'), icon: LayoutDashboard, end: true },
    { to: '/dashboard/profile', label: t('dashboard.profile'), icon: User },
    { to: '/dashboard/invoices', label: t('dashboard.invoices'), icon: FileText },
    { to: '/dashboard/compliance', label: t('dashboard.compliance'), icon: ShieldCheck },
    { to: '/dashboard/archive', label: t('dashboard.archive'), icon: Archive },
    { to: '/dashboard/analytics', label: t('dashboard.analytics'), icon: BarChart3 },
    { to: '/dashboard/bookings', label: t('dashboard.bookings'), icon: Briefcase, badge: 2 },
    { to: '/dashboard/reviews', label: t('dashboard.reviews'), icon: Star },
    { to: '/dashboard/settings', label: t('dashboard.settings'), icon: Settings }
  ]

  const profile = {
    name: currentCreator.name,
    subtitle: '@' + currentCreator.username,
    avatar: currentCreator.avatar,
    settingsHref: '/dashboard/settings'
  }

  return (
    <div className="min-h-screen flex bg-bg-light">
      <Sidebar items={items} profile={profile} open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="md:hidden h-14 bg-white border-b border-gray-100 flex items-center px-4 sticky top-0 z-20">
          <button onClick={() => setOpen(true)} className="p-2 -ml-2" aria-label="Open menu">
            <Menu size={20} />
          </button>
          <span className="ml-2 font-semibold">GoLink</span>
        </header>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
