import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Eye, Download, Trash2 } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { invoices, calcInvoiceTotals } from '../../data/invoices.js'

const STATUS_CLASS = {
  draft: 'badge-gray',
  issued: 'badge-blue',
  paid: 'badge-green',
  overdue: 'badge-red'
}

export default function InvoiceList() {
  const { t } = useLanguage()
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('all')
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = useMemo(() => {
    return invoices.filter((i) => {
      if (status !== 'all' && i.status !== status) return false
      if (q && !i.id.toLowerCase().includes(q.toLowerCase()) && !i.client.toLowerCase().includes(q.toLowerCase())) return false
      return true
    })
  }, [q, status])

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="h2">{t('dashboard.invoices')}</h1>
          <p className="muted mt-1">Issue, track and download bilingual invoices.</p>
        </div>
        <Link to="/dashboard/invoices/new" className="btn-primary">
          <Plus size={16} /> {t('invoice.new')}
        </Link>
      </div>

      <div className="card mt-6 p-4 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 flex-1 min-w-[220px]">
          <Search size={16} className="text-text-secondary" />
          <input
            className="flex-1 outline-none text-sm bg-transparent"
            placeholder="Search invoices…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select className="input max-w-[140px]" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="draft">{t('invoice.draft')}</option>
          <option value="issued">{t('invoice.issued')}</option>
          <option value="paid">{t('invoice.paid')}</option>
          <option value="overdue">{t('invoice.overdue')}</option>
        </select>
      </div>

      <div className="card mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-bg-light text-xs uppercase tracking-wider">
                <th className="text-left p-3 font-semibold">{t('invoice.number')}</th>
                <th className="text-left p-3 font-semibold">{t('invoice.client')}</th>
                <th className="text-right p-3 font-semibold">{t('invoice.amount')}</th>
                <th className="text-left p-3 font-semibold">{t('invoice.date')}</th>
                <th className="text-left p-3 font-semibold">{t('invoice.status')}</th>
                <th className="p-3 font-semibold">{t('invoice.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => {
                const { total } = calcInvoiceTotals(inv.items)
                return (
                  <tr key={inv.id} className="border-t border-gray-100 hover:bg-bg-light/40">
                    <td className="p-3 font-mono text-xs">{inv.id}</td>
                    <td className="p-3 font-medium">{inv.client}</td>
                    <td className="p-3 text-right font-semibold">{inv.currency} {total.toFixed(2)}</td>
                    <td className="p-3 muted">{inv.issueDate}</td>
                    <td className="p-3">
                      <span className={STATUS_CLASS[inv.status] + ' capitalize'}>{t(`invoice.${inv.status}`)}</span>
                    </td>
                    <td className="p-3">
                      <div className="flex justify-end gap-1">
                        <button className="p-2 rounded hover:bg-bg-light text-text-secondary" title="View">
                          <Eye size={14} />
                        </button>
                        <button className="p-2 rounded hover:bg-bg-light text-text-secondary" title="Download">
                          <Download size={14} />
                        </button>
                        <button
                          className="p-2 rounded hover:bg-red-50 text-red-600"
                          onClick={() => setConfirmDelete(inv.id)}
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setConfirmDelete(null)}>
          <div className="card max-w-sm w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-bold mb-2">Delete invoice?</h3>
            <p className="muted text-sm">
              <span className="font-mono">{confirmDelete}</span> will be permanently removed. This cannot be undone.
            </p>
            <div className="mt-5 flex gap-2 justify-end">
              <button className="btn-secondary btn-sm" onClick={() => setConfirmDelete(null)}>{t('cta.cancel')}</button>
              <button className="btn bg-red-600 hover:bg-red-700 text-white btn-sm" onClick={() => setConfirmDelete(null)}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
