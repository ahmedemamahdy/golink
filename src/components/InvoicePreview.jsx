import { ShieldCheck } from 'lucide-react'
import { calcInvoiceTotals } from '../data/invoices.js'

// Bilingual invoice preview — looks like a real PDF
export default function InvoicePreview({ invoice, creator }) {
  const { subtotal, vat, total } = calcInvoiceTotals(invoice.items)
  const fmt = (n) => `${invoice.currency} ${n.toFixed(2)}`

  return (
    <div className="bg-white text-text-primary p-8 md:p-10 rounded-lg shadow-card border border-gray-200 max-w-3xl mx-auto" dir="ltr">
      {/* Header */}
      <div className="flex items-start justify-between pb-6 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-white font-extrabold text-base">
              G
            </span>
            <span className="text-2xl font-extrabold text-primary">GoLink</span>
          </div>
          <div className="mt-3 text-sm">
            <div className="font-semibold">{creator?.name || 'Sara Al-Rashidi'}</div>
            <div className="text-xs text-text-secondary">سارة الرشيدي</div>
            <div className="muted text-xs mt-1">Commercial License: KW-2024-001234</div>
            <div className="muted text-xs">Civil ID: 290xxxxxxxx</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-extrabold text-primary">INVOICE</div>
          <div className="text-sm text-text-secondary mt-1">فاتورة</div>
          <div className="mt-3 text-sm font-mono">{invoice.id}</div>
          <div className="mt-2 text-xs muted">Issued: {invoice.issueDate}</div>
          <div className="text-xs muted">Due: {invoice.dueDate}</div>
        </div>
      </div>

      {/* Bill To */}
      <div className="grid grid-cols-2 gap-6 py-6 border-b border-gray-200">
        <div>
          <div className="text-xs uppercase font-bold tracking-wider muted mb-1">
            Bill To · فاتورة إلى
          </div>
          <div className="font-semibold">{invoice.client}</div>
          {invoice.clientAddress && (
            <div className="text-xs muted mt-0.5">{invoice.clientAddress}</div>
          )}
          {invoice.clientEmail && (
            <div className="text-xs muted">{invoice.clientEmail}</div>
          )}
          {invoice.clientVat && (
            <div className="text-xs muted">VAT: {invoice.clientVat}</div>
          )}
        </div>
        <div>
          <div className="text-xs uppercase font-bold tracking-wider muted mb-1">
            Payment · الدفع
          </div>
          <div className="text-sm">{invoice.paymentMethod}</div>
          <div className="text-xs muted">
            {invoice.paymentPlan === 'installments' ? 'Installments · أقساط' : 'Full Payment · دفعة كاملة'}
          </div>
        </div>
      </div>

      {/* Line items */}
      <div className="py-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-bg-light border-y border-gray-200 text-xs uppercase tracking-wider">
              <th className="text-left p-3 font-semibold">Description<br/><span className="text-text-secondary normal-case font-normal">الوصف</span></th>
              <th className="text-center p-3 font-semibold">Qty<br/><span className="text-text-secondary normal-case font-normal">الكمية</span></th>
              <th className="text-right p-3 font-semibold">Unit<br/><span className="text-text-secondary normal-case font-normal">السعر</span></th>
              <th className="text-right p-3 font-semibold">Taxable<br/><span className="text-text-secondary normal-case font-normal">الخاضع</span></th>
              <th className="text-right p-3 font-semibold">VAT<br/><span className="text-text-secondary normal-case font-normal">ض.ق.م</span></th>
              <th className="text-right p-3 font-semibold">Total<br/><span className="text-text-secondary normal-case font-normal">الإجمالي</span></th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((it, i) => {
              const taxable = (it.qty || 0) * (it.unitPrice || 0)
              const itVat = (taxable * (it.vatRate || 0)) / 100
              return (
                <tr key={i} className="border-b border-gray-100">
                  <td className="p-3">{it.description}</td>
                  <td className="p-3 text-center">{it.qty}</td>
                  <td className="p-3 text-right">{fmt(it.unitPrice)}</td>
                  <td className="p-3 text-right">{fmt(taxable)}</td>
                  <td className="p-3 text-right">{fmt(itVat)}</td>
                  <td className="p-3 text-right font-semibold">{fmt(taxable + itVat)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end">
        <div className="w-full max-w-xs space-y-1 text-sm">
          <div className="flex justify-between py-1">
            <span className="muted">Subtotal · المجموع الفرعي</span>
            <span>{fmt(subtotal)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="muted">VAT · ضريبة القيمة المضافة</span>
            <span>{fmt(vat)}</span>
          </div>
          <div className="flex justify-between py-2 border-t border-gray-200 mt-2">
            <span className="font-bold">Grand Total · الإجمالي الكلي</span>
            <span className="font-bold text-primary text-lg">{fmt(total)}</span>
          </div>
        </div>
      </div>

      {invoice.notes && (
        <div className="mt-6 pt-4 border-t border-gray-200 text-xs muted">
          <div className="font-semibold text-text-primary mb-1">Notes · ملاحظات</div>
          {invoice.notes}
        </div>
      )}

      {/* Footer */}
      <div className="mt-8 pt-4 border-t border-gray-200 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br from-badge-gold to-amber-600 text-white">
            <ShieldCheck size={16} strokeWidth={2.5} />
          </span>
          <div>
            <div className="font-semibold">GoLink Verified Creator</div>
            <div className="muted">Compliant with Decree Law 10/2026</div>
          </div>
        </div>
        <div className="text-xs muted">Powered by GoLink · go-link.kw</div>
      </div>
    </div>
  )
}
