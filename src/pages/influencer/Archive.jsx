import { useState } from 'react'
import { Search, Download, Lock, FileText } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

const RECORDS = {
  invoices: [
    { name: 'KW-SARA-2026-047.pdf', date: '2026-04-22', size: '88 KB' },
    { name: 'KW-SARA-2026-046.pdf', date: '2026-05-01', size: '92 KB' },
    { name: 'KW-SARA-2026-044.pdf', date: '2026-03-28', size: '78 KB' },
    { name: 'KW-SARA-2026-043.pdf', date: '2026-03-15', size: '94 KB' },
    { name: 'KW-SARA-2026-038.pdf', date: '2025-12-22', size: '102 KB' }
  ],
  contracts: [
    { name: 'Al-Tijaria_Q1_Ambassador.pdf', date: '2026-01-08', size: '210 KB' },
    { name: 'Bayt_Lothan_Spring_Bazaar.pdf', date: '2026-03-10', size: '145 KB' },
    { name: 'MediaHub_Ramadan.pdf', date: '2026-04-26', size: '180 KB' }
  ],
  promos: [
    { name: 'Zain_5G_Reel_Brief.pdf', date: '2026-03-15', size: '65 KB' },
    { name: 'Olivery_Campaign_Spec.pdf', date: '2026-02-20', size: '48 KB' }
  ]
}

export default function Archive() {
  const { t } = useLanguage()
  const [tab, setTab] = useState('invoices')
  const [q, setQ] = useState('')
  const list = RECORDS[tab].filter((r) => r.name.toLowerCase().includes(q.toLowerCase()))
  const totalCount = RECORDS.invoices.length + RECORDS.contracts.length + RECORDS.promos.length

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <h1 className="h2">{t('archive.title')}</h1>
      <p className="muted mt-1">{t('archive.subtitle')}</p>

      <div className="card mt-6 p-5 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 rounded-lg bg-primary/10 text-primary inline-flex items-center justify-center">
            <Lock size={20} />
          </span>
          <div>
            <div className="font-bold">{totalCount} {t('archive.documents')}</div>
            <div className="text-xs muted">23.4 MB of 1 GB {t('archive.used')}</div>
          </div>
        </div>
        <div className="flex-1 max-w-xs">
          <div className="h-2 rounded-full bg-bg-light overflow-hidden">
            <div className="h-full bg-primary" style={{ width: '2.34%' }} />
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {[
            { k: 'invoices', label: t('archive.invoices') },
            { k: 'contracts', label: t('archive.contracts') },
            { k: 'promos', label: t('archive.promos') }
          ].map((tk) => (
            <button
              key={tk.k}
              onClick={() => setTab(tk.k)}
              className={`px-5 py-3.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap ${
                tab === tk.k ? 'text-primary border-primary' : 'text-text-secondary border-transparent hover:text-text-primary'
              }`}
            >
              {tk.label} <span className="muted">({RECORDS[tk.k].length})</span>
            </button>
          ))}
        </div>

        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Search size={16} className="text-text-secondary" />
            <input
              className="flex-1 outline-none text-sm bg-transparent"
              placeholder="Search documents…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </div>

        <ul className="divide-y divide-gray-100">
          {list.map((r) => (
            <li key={r.name} className="p-4 flex items-center gap-3 hover:bg-bg-light/40">
              <span className="h-9 w-9 rounded-lg bg-bg-light inline-flex items-center justify-center text-text-secondary">
                <FileText size={16} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-sm truncate">{r.name}</div>
                <div className="text-xs muted">{r.date} · {r.size}</div>
              </div>
              <button className="btn-ghost btn-sm">
                <Download size={14} /> Download
              </button>
            </li>
          ))}
          {list.length === 0 && (
            <li className="p-8 text-center muted text-sm">No documents found.</li>
          )}
        </ul>
      </div>

      <p className="muted text-xs mt-4">
        All records encrypted at rest and retained for 5+ years per Decree Law 10/2026.
      </p>
    </div>
  )
}
