import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Wallet } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { bookings } from '../../data/bookings.js'

const TABS = [
  { key: 'pending', label: 'Pending', match: (b) => b.status === 'pending' },
  { key: 'active', label: 'Active', match: (b) => b.status === 'in_progress' },
  { key: 'completed', label: 'Completed', match: (b) => b.status === 'completed' },
  { key: 'declined', label: 'Declined', match: (b) => b.status === 'declined' }
]

const STATUS_BADGE = {
  pending: 'badge-yellow',
  in_progress: 'badge-blue',
  completed: 'badge-green',
  declined: 'badge-gray'
}

export default function Bookings() {
  const { t, lang } = useLanguage()
  const [tab, setTab] = useState('pending')
  const list = bookings.filter(TABS.find((tk) => tk.key === tab).match)

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <h1 className="h2">{t('bookings.title')}</h1>
      <p className="muted mt-1">Campaign requests from brands.</p>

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
                {t(`bookings.${tk.key}`) || tk.label} <span className="muted">({count})</span>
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
                <div className="text-sm muted mt-0.5">{b.brand} · {b.deliverables}</div>
                <div className="text-xs muted mt-1 inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1"><Calendar size={12} /> {b.timeline}</span>
                  <span className="inline-flex items-center gap-1"><Wallet size={12} /> {b.currency} {b.budget}</span>
                </div>
              </div>
              <Link to={`/dashboard/bookings/${b.id}`} className="btn-secondary btn-sm">
                {t('bookings.viewDetails')}
              </Link>
            </li>
          ))}
          {list.length === 0 && <li className="p-10 text-center muted">No bookings here.</li>}
        </ul>
      </div>
    </div>
  )
}
