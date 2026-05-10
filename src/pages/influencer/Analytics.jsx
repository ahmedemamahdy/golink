import { useState } from 'react'
import { Eye, MousePointerClick, Wallet, Activity } from 'lucide-react'
import StatsCard from '../../components/StatsCard.jsx'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

const RANGES = ['last7', 'last30', 'last90', 'year']

const VIEWS = [22, 24, 30, 28, 35, 40, 42, 38, 45, 52, 50, 60, 64, 58, 70, 80, 72, 88, 96, 92, 110, 120, 118, 130, 145, 138, 150, 165, 170, 180]

const TOP_LINKS = [
  { title: 'My Latest YouTube Video', clicks: 1842 },
  { title: 'Book Me for Collaborations', clicks: 1267 },
  { title: 'Shop My Favorites', clicks: 892 },
  { title: 'Spring Lookbook', clicks: 540 }
]

const SOURCES = [
  { label: 'Instagram', val: 52, color: 'bg-pink-500' },
  { label: 'TikTok', val: 28, color: 'bg-gray-900' },
  { label: 'Direct', val: 12, color: 'bg-primary' },
  { label: 'Search', val: 8, color: 'bg-secondary' }
]

const GEO = [
  { label: 'Kuwait 🇰🇼', val: 64 },
  { label: 'Saudi Arabia 🇸🇦', val: 22 },
  { label: 'UAE 🇦🇪', val: 8 },
  { label: 'Other', val: 6 }
]

export default function Analytics() {
  const { t } = useLanguage()
  const [range, setRange] = useState('last30')

  const max = Math.max(...VIEWS)
  const w = 100 / (VIEWS.length - 1)
  const path = VIEWS.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * w} ${100 - (v / max) * 90}`).join(' ')

  return (
    <div className="p-6 md:p-8 max-w-6xl">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="h2">{t('analytics.title')}</h1>
          <p className="muted mt-1">Performance across your bio-link, links, and revenue.</p>
        </div>
        <select className="input max-w-[180px]" value={range} onChange={(e) => setRange(e.target.value)}>
          {RANGES.map((r) => (
            <option key={r} value={r}>{t(`analytics.${r}`)}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={Eye} label={t('analytics.profileViews')} value="12,480" sub="+18% vs prior" accent="primary" />
        <StatsCard icon={MousePointerClick} label={t('analytics.linkClicks')} value="4,541" sub="+22% vs prior" accent="accent" />
        <StatsCard icon={Wallet} label={t('analytics.invoiceRevenue')} value="KD 2,140" sub="+12% vs prior" accent="green" />
        <StatsCard icon={Activity} label={t('analytics.engagement')} value="6.8%" sub="+0.4% vs prior" accent="gold" />
      </div>

      <div className="card mt-6 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">{t('analytics.profileViews')}</h3>
          <span className="muted text-xs">Last 30 days</span>
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-48">
          <defs>
            <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#1B4D5C" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#1B4D5C" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L 100 100 L 0 100 Z`} fill="url(#grad)" />
          <path d={path} fill="none" stroke="#1B4D5C" strokeWidth="0.7" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mt-6">
        <div className="card p-5">
          <h3 className="font-bold mb-3">{t('analytics.topLinks')}</h3>
          <ul className="space-y-2">
            {TOP_LINKS.map((l) => {
              const max = TOP_LINKS[0].clicks
              return (
                <li key={l.title}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{l.title}</span>
                    <span className="muted">{l.clicks.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-bg-light rounded overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${(l.clicks / max) * 100}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="card p-5">
          <h3 className="font-bold mb-3">{t('analytics.sources')}</h3>
          <div className="flex h-3 rounded overflow-hidden mb-3">
            {SOURCES.map((s) => (
              <div key={s.label} className={s.color} style={{ width: `${s.val}%` }} />
            ))}
          </div>
          <ul className="space-y-1.5 text-sm">
            {SOURCES.map((s) => (
              <li key={s.label} className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${s.color}`} />
                  {s.label}
                </span>
                <span className="font-semibold">{s.val}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card mt-6 p-5">
        <h3 className="font-bold mb-3">{t('analytics.geo')}</h3>
        <ul className="space-y-2">
          {GEO.map((g) => (
            <li key={g.label}>
              <div className="flex justify-between text-sm mb-1">
                <span>{g.label}</span>
                <span className="muted">{g.val}%</span>
              </div>
              <div className="h-2 bg-bg-light rounded overflow-hidden">
                <div className="h-full bg-secondary" style={{ width: `${g.val}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
