import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Calendar, Wallet } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { bookings } from '../../data/bookings.js'

const TABS = [
  { key: 'draft', label: 'Draft', match: () => false },
  { key: 'active', label: 'Active', match: (b) => b.status === 'in_progress' || b.status === 'pending' },
  { key: 'completed', label: 'Completed', match: (b) => b.status === 'completed' },
  { key: 'cancelled', label: 'Cancelled', match: (b) => b.status === 'declined' }
]

const STATUS_BADGE = {
  pending: 'badge-yellow',
  in_progress: 'badge-blue',
  completed: 'badge-green',
  declined: 'badge-gray'
}

export default function Campaigns() {
  const { t } = useLanguage()
  const [tab, setTab] = useState('active')
  const list = bookings.filter(TABS.find((tk) => tk.key === tab).match)

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="h2">{t('dashboard.campaigns')}</h1>
          <p className="muted mt-1">Briefs, content reviews, and payment release.</p>
        </div>
        <Link to="/company/campaigns/new" className="btn-primary">
          <Plus size={16} /> New Campaign
        </Link>
      </div>

      <div className="card mt-6">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {TABS.map((tk) => {
            const count = bookings.filter(tk.match).length
            return (
              <button
                key={tk.key}
                onClick={() => setTab(tk.key)}
                className={`px-5 py-3.5 text-sm font-semibold border-b-2 -mb-px whitespace-nowrap ${
                  tab === tk.key ? 'text-primary border-primary' : 'text-text-secondary border-transparent hover:text-text-primary'
                }`}
              >
                {tk.label} <span className="muted">({count})</span>
              </button>
            )
          })}
        </div>

        <ul className="divide-y divide-gray-100">
          {list.map((b) => (
            <li key={b.id} className="p-5 flex items-center gap-4 flex-wrap">
              <span className="h-12 w-12 rounded-lg bg-primary text-white inline-flex items-center justify-center font-bold">
                {b.brandLogo}
              </span>
              <div className="flex-1 min-w-[180px]">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="font-bold">{b.title}</div>
                  <span className={STATUS_BADGE[b.status]}>{b.status.replace('_', ' ')}</span>
                </div>
                <div className="text-sm muted mt-0.5">{b.creatorName} · {b.deliverables}</div>
                <div className="text-xs muted mt-1 inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1"><Calendar size={12} /> {b.timeline}</span>
                  <span className="inline-flex items-center gap-1"><Wallet size={12} /> {b.currency} {b.budget}</span>
                </div>
              </div>
              <Link to={`/company/campaigns/${b.id}`} className="btn-secondary btn-sm">View</Link>
            </li>
          ))}
          {list.length === 0 && <li className="p-10 text-center muted">No campaigns here.</li>}
        </ul>
      </div>
    </div>
  )
}
