import { Link } from 'react-router-dom'
import { Wallet, AlertCircle, FileText, ShieldCheck, Plus, ExternalLink, Briefcase, Star, BadgeCheck, CreditCard } from 'lucide-react'
import StatsCard from '../../components/StatsCard.jsx'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { invoices, calcInvoiceTotals } from '../../data/invoices.js'
import { currentCreator } from '../../data/creators.js'

const ACTIVITY = [
  { icon: Briefcase, color: 'text-primary bg-primary/10', text: 'New booking request from Al-Shaya Group', time: '2 hours ago' },
  { icon: BadgeCheck, color: 'text-green-700 bg-green-100', text: 'Invoice #KW-SARA-2026-047 marked as paid', time: 'yesterday' },
  { icon: ShieldCheck, color: 'text-amber-700 bg-amber-100', text: 'Compliance badge renewed for another year', time: '3 days ago' },
  { icon: Star, color: 'text-amber-700 bg-amber-100', text: 'New review from MediaHub: 5 stars', time: '5 days ago' },
  { icon: CreditCard, color: 'text-blue-700 bg-blue-100', text: 'Deposit received for Spring Bazaar campaign', time: '1 week ago' }
]

const REV = [
  { m: 'Dec', v: 480 },
  { m: 'Jan', v: 720 },
  { m: 'Feb', v: 930 },
  { m: 'Mar', v: 660 },
  { m: 'Apr', v: 1100 },
  { m: 'May', v: 360 }
]

export default function Dashboard() {
  const { t } = useLanguage()

  const totalRevenue = invoices
    .filter((i) => i.status === 'paid')
    .reduce((s, i) => s + calcInvoiceTotals(i.items).total, 0)
  const outstanding = invoices
    .filter((i) => i.status === 'issued' || i.status === 'overdue')
    .reduce((s, i) => s + calcInvoiceTotals(i.items).total, 0)

  const max = Math.max(...REV.map((r) => r.v))

  return (
    <div className="p-6 md:p-8 max-w-6xl">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="h2">Welcome back, {currentCreator.name.split(' ')[0]}</h1>
          <p className="muted mt-1">Here's how your business is performing.</p>
        </div>
        <a
          href={`/${currentCreator.username}`}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary btn-sm"
        >
          <ExternalLink size={14} /> View public profile
        </a>
      </div>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          icon={Wallet}
          label={t('dashboard.revenue')}
          value={`KD ${totalRevenue.toLocaleString()}`}
          sub="Last 12 months"
          accent="green"
        />
        <StatsCard
          icon={AlertCircle}
          label={t('dashboard.outstanding')}
          value={`KD ${outstanding.toLocaleString()}`}
          sub="Across 2 invoices"
          accent="accent"
        />
        <StatsCard
          icon={FileText}
          label={t('dashboard.totalInvoices')}
          value="47"
          sub="9 this year"
          accent="blue"
        />
        <StatsCard
          icon={ShieldCheck}
          label={t('dashboard.complianceStatus')}
          value="Verified ✓"
          sub="Valid until Jan 2027"
          accent="gold"
        />
      </div>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold">{t('dashboard.revenueLast6')}</h3>
            <span className="muted text-sm">KD</span>
          </div>
          <div className="flex items-end gap-3 h-48">
            {REV.map((r) => (
              <div key={r.m} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-xs font-semibold">{r.v}</div>
                <div
                  className="w-full rounded-t bg-gradient-to-t from-primary to-secondary"
                  style={{ height: `${(r.v / max) * 100}%` }}
                />
                <div className="text-xs muted">{r.m}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-bold mb-3">{t('dashboard.quickActions')}</h3>
          <div className="space-y-2">
            <Link to="/dashboard/invoices/new" className="btn-primary w-full justify-start">
              <Plus size={16} /> {t('invoice.create')}
            </Link>
            <Link to="/dashboard/profile" className="btn-secondary w-full justify-start">
              Edit Profile
            </Link>
            <Link to="/dashboard/bookings" className="btn-secondary w-full justify-start">
              <Briefcase size={16} /> View Bookings
            </Link>
          </div>
        </div>
      </div>

      <div className="card mt-6 p-5">
        <h3 className="font-bold mb-3">{t('dashboard.recentActivity')}</h3>
        <ul className="divide-y divide-gray-100">
          {ACTIVITY.map((a, i) => (
            <li key={i} className="py-3 flex items-center gap-3">
              <span className={`shrink-0 h-9 w-9 rounded-lg inline-flex items-center justify-center ${a.color}`}>
                <a.icon size={16} />
              </span>
              <div className="flex-1">
                <div className="text-sm">{a.text}</div>
              </div>
              <div className="text-xs muted">{a.time}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
