import { useState } from 'react'
import { Sparkles, AlertTriangle } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { currentCreator } from '../../data/creators.js'

const BILLING = [
  { date: '2026-05-01', plan: 'Professional', amount: 10, status: 'paid' },
  { date: '2026-04-01', plan: 'Professional', amount: 10, status: 'paid' },
  { date: '2026-03-01', plan: 'Professional', amount: 10, status: 'paid' },
  { date: '2026-02-01', plan: 'Free trial', amount: 0, status: 'paid' }
]

export default function Settings() {
  const { t } = useLanguage()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [annual, setAnnual] = useState(false)

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <h1 className="h2">{t('dashboard.settings')}</h1>

      <div className="space-y-6 mt-6">
        <div className="card p-5">
          <h3 className="font-bold mb-4">Account</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Name</label>
              <input className="input" defaultValue={currentCreator.name} />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" defaultValue="sara@golink.kw" />
            </div>
            <div>
              <label className="label">Phone</label>
              <input className="input" defaultValue="+965 9000 0000" />
            </div>
            <div>
              <label className="label">Language</label>
              <select className="input" defaultValue="en">
                <option value="en">English</option>
                <option value="ar">العربية</option>
              </select>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <h3 className="font-bold">Subscription</h3>
            <button
              onClick={() => setAnnual((a) => !a)}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold ${annual ? 'bg-primary text-white' : 'bg-bg-light text-text-secondary'}`}
            >
              {annual ? 'Annual' : 'Monthly'} billing
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-primary border-2 rounded-lg p-5 bg-primary/5">
              <div className="text-xs uppercase font-bold tracking-wider text-secondary">Current plan</div>
              <div className="mt-1 font-bold text-lg">Professional</div>
              <div className="text-2xl font-extrabold text-primary mt-1">${annual ? '8' : '10'}<span className="text-sm font-normal muted">/month</span></div>
              <p className="muted text-sm mt-2">Unlimited invoices, badge, archive, full analytics.</p>
              {annual && <div className="badge-green badge mt-3">Save 20%</div>}
            </div>
            <div className="border border-accent border-2 rounded-lg p-5">
              <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase">
                <Sparkles size={14} /> Upgrade option
              </div>
              <div className="mt-1 font-bold text-lg">Creator Advocate</div>
              <div className="text-2xl font-extrabold text-accent mt-1">${annual ? '6' : '7.50'}<span className="text-sm font-normal muted">/month</span></div>
              <p className="muted text-sm mt-2">Make a video review + collab post and lock 25% off forever.</p>
              <button className="btn-accent btn-sm mt-3">Become an Advocate</button>
            </div>
          </div>

          <div className="mt-5">
            <h4 className="font-bold mb-2">Billing history</h4>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase muted border-b border-gray-100">
                  <th className="py-2">Date</th>
                  <th className="py-2">Plan</th>
                  <th className="py-2 text-right">Amount</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {BILLING.map((b) => (
                  <tr key={b.date} className="border-b border-gray-100">
                    <td className="py-2">{b.date}</td>
                    <td className="py-2">{b.plan}</td>
                    <td className="py-2 text-right">${b.amount}</td>
                    <td className="py-2"><span className="badge-green badge">{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-bold mb-4">Bank account</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Bank</label>
              <input className="input" defaultValue="National Bank of Kuwait" />
            </div>
            <div>
              <label className="label">IBAN (last 4)</label>
              <input className="input" defaultValue="•••• •••• •••• 4521" disabled />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-bold mb-4">Notifications</h3>
          <ul className="space-y-3 text-sm">
            {[
              ['Email — new bookings', true],
              ['Email — invoice payments', true],
              ['SMS — campaign deadlines', false],
              ['Push — messages from brands', true]
            ].map(([label, on]) => (
              <li key={label} className="flex items-center justify-between">
                <span>{label}</span>
                <input type="checkbox" defaultChecked={on} className="h-4 w-4 accent-primary" />
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5 border-red-200">
          <h3 className="font-bold text-red-700 mb-1">Danger zone</h3>
          <p className="muted text-sm mb-3">Permanently delete your account, profile and all records.</p>
          <button onClick={() => setConfirmDelete(true)} className="btn bg-red-600 hover:bg-red-700 text-white btn-sm">
            <AlertTriangle size={14} /> Delete account
          </button>
        </div>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setConfirmDelete(false)}>
          <div className="card max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-bold text-red-700">Delete account?</h3>
            <p className="muted text-sm mt-1">
              This will permanently remove your profile, bio-link, invoices, archive and badge. Your records will remain available for compliance for 5 years per Decree Law 10/2026 but you will lose access.
            </p>
            <div className="mt-5 flex gap-2 justify-end">
              <button onClick={() => setConfirmDelete(false)} className="btn-secondary btn-sm">Cancel</button>
              <button onClick={() => setConfirmDelete(false)} className="btn bg-red-600 hover:bg-red-700 text-white btn-sm">
                I understand, delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
