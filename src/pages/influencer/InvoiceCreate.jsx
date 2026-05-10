import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, X, Eye, Save, Send, ArrowLeft } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { calcInvoiceTotals } from '../../data/invoices.js'
import { currentCreator } from '../../data/creators.js'
import InvoicePreview from '../../components/InvoicePreview.jsx'

const empty = { description: '', qty: 1, unitPrice: 0, vatRate: 0 }

export default function InvoiceCreate() {
  const { t } = useLanguage()
  const [invoice, setInvoice] = useState({
    id: 'KW-SARA-2026-048',
    client: '',
    clientEmail: '',
    clientAddress: '',
    clientVat: '',
    issueDate: new Date().toISOString().slice(0, 10),
    dueDate: '',
    items: [{ ...empty }],
    notes: '',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD',
    status: 'draft'
  })
  const [showPreview, setShowPreview] = useState(false)
  const [market, setMarket] = useState('Kuwait')

  const update = (k, v) => setInvoice((i) => ({ ...i, [k]: v }))
  const updateItem = (idx, k, v) =>
    setInvoice((i) => ({
      ...i,
      items: i.items.map((it, j) => (j === idx ? { ...it, [k]: v } : it))
    }))
  const addItem = () =>
    setInvoice((i) => ({
      ...i,
      items: [...i.items, { ...empty, vatRate: market === 'Saudi Arabia' ? 15 : 0 }]
    }))
  const removeItem = (idx) =>
    setInvoice((i) => ({ ...i, items: i.items.filter((_, j) => j !== idx) }))

  const onMarketChange = (m) => {
    setMarket(m)
    setInvoice((i) => ({
      ...i,
      currency: m === 'Saudi Arabia' ? 'SAR' : 'KD',
      items: i.items.map((it) => ({ ...it, vatRate: m === 'Saudi Arabia' ? 15 : 0 }))
    }))
  }

  const totals = calcInvoiceTotals(invoice.items)

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <Link to="/dashboard/invoices" className="inline-flex items-center gap-1 text-sm muted hover:text-primary">
        <ArrowLeft size={14} className="rtl-flip" /> Back to invoices
      </Link>

      <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
        <h1 className="h2">{t('invoice.create')}</h1>
        <div className="flex gap-2">
          <button className="btn-secondary btn-sm" onClick={() => setShowPreview(true)}>
            <Eye size={14} /> {t('invoice.previewPdf')}
          </button>
          <button className="btn-secondary btn-sm">
            <Save size={14} /> {t('invoice.saveDraft')}
          </button>
          <button className="btn-primary btn-sm">
            <Send size={14} /> {t('invoice.issue')}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-5">
            <h3 className="font-bold mb-4">{t('invoice.clientInfo')}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="label">Client / Company Name</label>
                <input className="input" list="clients" value={invoice.client} onChange={(e) => update('client', e.target.value)} />
                <datalist id="clients">
                  <option>Al-Shaya Group</option>
                  <option>MediaHub Kuwait</option>
                  <option>Zain Kuwait</option>
                  <option>Talabat</option>
                  <option>Noon.com</option>
                </datalist>
              </div>
              <div>
                <label className="label">Email</label>
                <input className="input" value={invoice.clientEmail} onChange={(e) => update('clientEmail', e.target.value)} />
              </div>
              <div>
                <label className="label">Tax ID / VAT</label>
                <input className="input" value={invoice.clientVat} onChange={(e) => update('clientVat', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Address</label>
                <input className="input" value={invoice.clientAddress} onChange={(e) => update('clientAddress', e.target.value)} />
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-bold mb-4">{t('invoice.invoiceDetails')}</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="label">Market</label>
                <select className="input" value={market} onChange={(e) => onMarketChange(e.target.value)}>
                  <option>Kuwait</option>
                  <option>Saudi Arabia</option>
                </select>
              </div>
              <div>
                <label className="label">{t('invoice.date')}</label>
                <input type="date" className="input" value={invoice.issueDate} onChange={(e) => update('issueDate', e.target.value)} />
              </div>
              <div>
                <label className="label">{t('invoice.dueDate')}</label>
                <input type="date" className="input" value={invoice.dueDate} onChange={(e) => update('dueDate', e.target.value)} />
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <label className="label mb-0">Line items</label>
                <button onClick={addItem} className="btn-ghost btn-sm">
                  <Plus size={14} /> {t('invoice.addLine')}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-bg-light text-xs uppercase">
                      <th className="text-left p-2">{t('invoice.description')}</th>
                      <th className="p-2 w-16">{t('invoice.qty')}</th>
                      <th className="p-2 w-24">{t('invoice.unitPrice')}</th>
                      <th className="p-2 w-20">{t('invoice.vat')}%</th>
                      <th className="p-2 text-right w-24">{t('invoice.total')}</th>
                      <th className="p-2 w-10"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.items.map((it, idx) => {
                      const lineTotal = (it.qty || 0) * (it.unitPrice || 0) * (1 + (it.vatRate || 0) / 100)
                      return (
                        <tr key={idx} className="border-t border-gray-100">
                          <td className="p-1">
                            <input
                              className="input"
                              value={it.description}
                              onChange={(e) => updateItem(idx, 'description', e.target.value)}
                            />
                          </td>
                          <td className="p-1">
                            <input
                              type="number"
                              min={1}
                              className="input"
                              value={it.qty}
                              onChange={(e) => updateItem(idx, 'qty', Number(e.target.value))}
                            />
                          </td>
                          <td className="p-1">
                            <input
                              type="number"
                              min={0}
                              step={5}
                              className="input"
                              value={it.unitPrice}
                              onChange={(e) => updateItem(idx, 'unitPrice', Number(e.target.value))}
                            />
                          </td>
                          <td className="p-1">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              className="input"
                              value={it.vatRate}
                              onChange={(e) => updateItem(idx, 'vatRate', Number(e.target.value))}
                            />
                          </td>
                          <td className="p-2 text-right font-semibold">{invoice.currency} {lineTotal.toFixed(2)}</td>
                          <td className="p-1 text-center">
                            <button
                              onClick={() => removeItem(idx)}
                              className="p-1.5 text-text-secondary hover:bg-bg-light rounded"
                              disabled={invoice.items.length === 1}
                            >
                              <X size={14} />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-5">
              <div>
                <label className="label">{t('invoice.paymentMethod')}</label>
                <select className="input" value={invoice.paymentMethod} onChange={(e) => update('paymentMethod', e.target.value)}>
                  <option>Bank Transfer</option>
                  <option>K-Net</option>
                  <option>Knet Pay</option>
                  <option>STC Pay</option>
                  <option>Tap</option>
                </select>
              </div>
              <div>
                <label className="label">{t('invoice.paymentPlan')}</label>
                <select className="input" value={invoice.paymentPlan} onChange={(e) => update('paymentPlan', e.target.value)}>
                  <option value="full">{t('invoice.fullPayment')}</option>
                  <option value="installments">{t('invoice.installments')}</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label">{t('invoice.notes')}</label>
                <textarea className="input" rows={2} value={invoice.notes} onChange={(e) => update('notes', e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        <aside className="card p-5 h-fit lg:sticky lg:top-6">
          <h3 className="font-bold mb-3">{t('invoice.totals')}</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="muted">{t('invoice.subtotal')}</span>
              <span className="font-semibold">{invoice.currency} {totals.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="muted">{t('invoice.vat')}</span>
              <span className="font-semibold">{invoice.currency} {totals.vat.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200">
              <span className="font-bold">{t('invoice.grandTotal')}</span>
              <span className="font-bold text-lg text-primary">{invoice.currency} {totals.total.toFixed(2)}</span>
            </div>
          </div>
          <button className="btn-primary w-full justify-center mt-4">
            <Send size={14} /> {t('invoice.issue')}
          </button>
        </aside>
      </div>

      {showPreview && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center overflow-y-auto p-4" onClick={() => setShowPreview(false)}>
          <div className="w-full max-w-3xl mt-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3 text-white">
              <span className="font-bold">Invoice preview</span>
              <button onClick={() => setShowPreview(false)} className="p-2 rounded hover:bg-white/10">
                <X size={20} />
              </button>
            </div>
            <InvoicePreview invoice={invoice} creator={currentCreator} />
          </div>
        </div>
      )}
    </div>
  )
}
