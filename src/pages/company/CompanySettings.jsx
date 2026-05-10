import { Plus, Trash2 } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

const TEAM = [
  { name: 'Layla Al-Otaibi', email: 'layla@alshaya.com', role: 'Admin' },
  { name: 'Yousef Khalil', email: 'yousef@alshaya.com', role: 'Marketer' },
  { name: 'Mona Al-Saleh', email: 'mona@alshaya.com', role: 'Viewer' }
]

const BILLING = [
  { date: '2026-05-01', plan: 'Growth', amount: 49, status: 'paid' },
  { date: '2026-04-01', plan: 'Growth', amount: 49, status: 'paid' },
  { date: '2026-03-01', plan: 'Growth', amount: 49, status: 'paid' }
]

export default function CompanySettings() {
  const { t } = useLanguage()
  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <h1 className="h2">{t('dashboard.settings')}</h1>

      <div className="space-y-6 mt-6">
        <div className="card p-5">
          <h3 className="font-bold mb-4">Subscription</h3>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="font-bold text-lg">Growth</div>
              <div className="text-2xl font-extrabold text-primary">$49<span className="muted text-sm font-normal">/month</span></div>
              <div className="muted text-sm mt-1">Unlimited briefs, escrow, advanced analytics, priority matching.</div>
            </div>
            <button className="btn-secondary btn-sm">Manage plan</button>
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
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Team members</h3>
            <button className="btn-ghost btn-sm">
              <Plus size={14} /> Invite
            </button>
          </div>
          <ul className="divide-y divide-gray-100">
            {TEAM.map((m) => (
              <li key={m.email} className="py-3 flex items-center gap-3">
                <span className="h-9 w-9 rounded-full bg-primary text-white inline-flex items-center justify-center font-bold text-sm">
                  {m.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{m.name}</div>
                  <div className="text-xs muted truncate">{m.email}</div>
                </div>
                <span className="badge-gray">{m.role}</span>
                <button className="p-2 text-text-secondary hover:bg-bg-light rounded">
                  <Trash2 size={14} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5">
          <h3 className="font-bold mb-4">Notification preferences</h3>
          <ul className="space-y-3 text-sm">
            {[
              ['Email — creator content submitted', true],
              ['Email — invoice received', true],
              ['SMS — campaign reminders', false],
              ['Push — messages from creators', true]
            ].map(([label, on]) => (
              <li key={label} className="flex items-center justify-between">
                <span>{label}</span>
                <input type="checkbox" defaultChecked={on} className="h-4 w-4 accent-primary" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
