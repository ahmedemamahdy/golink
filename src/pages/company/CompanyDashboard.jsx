import { Link } from 'react-router-dom'
import { Megaphone, Wallet, Users, Star, Plus, Search, Briefcase, Send, FileText, CheckCircle2 } from 'lucide-react'
import StatsCard from '../../components/StatsCard.jsx'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

const ACTIVITY = [
  { icon: Send, color: 'text-blue-700 bg-blue-100', text: 'Content submitted by Sara Al-Rashidi for Summer Campaign', time: '1 hour ago' },
  { icon: FileText, color: 'text-primary bg-primary/10', text: 'New invoice from Ahmad_KW for Tech Review', time: 'yesterday' },
  { icon: CheckCircle2, color: 'text-green-700 bg-green-100', text: "Campaign 'Ramadan Special' completed", time: '3 days ago' },
  { icon: Briefcase, color: 'text-amber-700 bg-amber-100', text: 'Mohammed Al-Shammari accepted your campaign brief', time: '4 days ago' }
]

export default function CompanyDashboard() {
  const { t } = useLanguage()
  return (
    <div className="p-6 md:p-8 max-w-6xl">
      <h1 className="h2">Welcome, Al-Shaya Group</h1>
      <p className="muted mt-1">Your campaigns, creators, and spend at a glance.</p>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={Megaphone} label={t('dashboard.activeCampaigns')} value="3" sub="2 in review" accent="primary" />
        <StatsCard icon={Wallet} label={t('dashboard.totalSpent')} value="KD 2,400" sub="Last 12 months" accent="green" />
        <StatsCard icon={Users} label={t('dashboard.creatorsBooked')} value="8" sub="2 repeat" accent="blue" />
        <StatsCard icon={Star} label={t('dashboard.avgRating')} value="4.7 ★" sub="Across 14 reviews" accent="gold" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-6">
        <div className="card lg:col-span-2 p-5">
          <h3 className="font-bold mb-3">{t('dashboard.recentActivity')}</h3>
          <ul className="divide-y divide-gray-100">
            {ACTIVITY.map((a, i) => (
              <li key={i} className="py-3 flex items-center gap-3">
                <span className={`shrink-0 h-9 w-9 rounded-lg inline-flex items-center justify-center ${a.color}`}>
                  <a.icon size={16} />
                </span>
                <div className="flex-1 text-sm">{a.text}</div>
                <div className="text-xs muted">{a.time}</div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-5">
          <h3 className="font-bold mb-3">{t('dashboard.quickActions')}</h3>
          <div className="space-y-2">
            <Link to="/company/discover" className="btn-primary w-full justify-start">
              <Search size={16} /> Find Creators
            </Link>
            <Link to="/company/campaigns/new" className="btn-secondary w-full justify-start">
              <Plus size={16} /> New Campaign
            </Link>
            <Link to="/company/campaigns" className="btn-secondary w-full justify-start">
              <Megaphone size={16} /> View Campaigns
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
