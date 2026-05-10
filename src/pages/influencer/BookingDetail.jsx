import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Wallet, Upload, Send, Check, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { getBooking, STAGES } from '../../data/bookings.js'
import StatusStepper from '../../components/StatusStepper.jsx'

export default function BookingDetail() {
  const { id } = useParams()
  const { t } = useLanguage()
  const booking = getBooking(id)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState(booking?.messages || [])

  if (!booking) {
    return (
      <div className="p-8">
        <h1 className="h2">Booking not found</h1>
        <Link to="/dashboard/bookings" className="btn-primary mt-4 inline-flex">Back to bookings</Link>
      </div>
    )
  }

  const send = () => {
    if (!message.trim()) return
    setMessages((m) => [...m, { from: 'creator', text: message, time: 'now' }])
    setMessage('')
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <Link to="/dashboard/bookings" className="inline-flex items-center gap-1 text-sm muted hover:text-primary">
        <ArrowLeft size={14} className="rtl-flip" /> Back to bookings
      </Link>

      <div className="mt-3 flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-4">
          <span className="h-14 w-14 rounded-lg bg-primary text-white inline-flex items-center justify-center font-bold text-lg">
            {booking.brandLogo}
          </span>
          <div>
            <h1 className="text-2xl font-bold">{booking.title}</h1>
            <p className="muted text-sm">{booking.brand} · Received {booking.receivedAt}</p>
          </div>
        </div>
        {booking.status === 'pending' && (
          <div className="flex gap-2">
            <button className="btn-secondary btn-sm">{t('cta.decline')}</button>
            <button className="btn-primary btn-sm">{t('cta.accept')}</button>
          </div>
        )}
      </div>

      <div className="card mt-6 p-5">
        <h3 className="font-bold mb-4">Status</h3>
        <StatusStepper steps={STAGES} current={Math.max(1, booking.stage)} />
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6 mt-6">
        <div className="space-y-6">
          <div className="card p-5">
            <h3 className="font-bold mb-3">Campaign brief</h3>
            <dl className="text-sm space-y-2">
              <div className="flex justify-between gap-4">
                <dt className="muted">Deliverables</dt>
                <dd className="font-semibold text-right">{booking.deliverables}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="muted">Timeline</dt>
                <dd className="font-semibold text-right">{booking.timeline}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="muted">Budget</dt>
                <dd className="font-semibold text-right">{booking.currency} {booking.budget}</dd>
              </div>
            </dl>
            <div className="mt-4">
              <div className="text-xs uppercase font-bold tracking-wider muted mb-1">Brief</div>
              <p className="text-sm">{booking.brief}</p>
            </div>
            <div className="mt-3">
              <div className="text-xs uppercase font-bold tracking-wider muted mb-1">Brand guidelines</div>
              <p className="text-sm muted">{booking.guidelines || '—'}</p>
            </div>
            {booking.references && booking.references.length > 0 && (
              <div className="mt-3">
                <div className="text-xs uppercase font-bold tracking-wider muted mb-1">References</div>
                <ul className="space-y-1 text-sm">
                  {booking.references.map((r, i) => (
                    <li key={i}>
                      <a href={r} className="text-primary hover:underline break-all">{r}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {booking.status === 'in_progress' && (
            <div className="card p-5">
              <h3 className="font-bold mb-3">Submit content</h3>
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center muted text-sm">
                <Upload size={28} className="mx-auto mb-2 text-text-secondary" />
                Drop files here or <button className="text-primary font-semibold">browse</button>
                <div className="text-xs mt-1">MP4, MOV, JPG up to 200MB each</div>
              </div>
              <textarea className="input mt-3" rows={2} placeholder="Notes for the brand…" />
              <button className="btn-primary mt-3 w-full justify-center">
                <Send size={14} /> Submit for review
              </button>
            </div>
          )}

          <div className="card p-5">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <MessageCircle size={16} /> Messages
            </h3>
            <div className="space-y-2 mb-3 max-h-72 overflow-y-auto">
              {messages.length === 0 && <div className="muted text-sm text-center py-6">No messages yet.</div>}
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg max-w-[80%] ${
                    m.from === 'creator'
                      ? 'bg-primary text-white ml-auto rtl:mr-auto rtl:ml-0'
                      : 'bg-bg-light text-text-primary'
                  }`}
                >
                  <div className="text-sm">{m.text}</div>
                  <div className={`text-[10px] mt-1 ${m.from === 'creator' ? 'text-white/70' : 'muted'}`}>{m.time}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                className="input"
                placeholder="Type a message…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
              />
              <button onClick={send} className="btn-primary px-4"><Send size={16} /></button>
            </div>
          </div>
        </div>

        <aside className="card p-5 h-fit lg:sticky lg:top-6">
          <h3 className="font-bold mb-3 inline-flex items-center gap-2">
            <Wallet size={16} /> Payment
          </h3>
          <div className="text-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="muted">Deposit (escrow)</span>
              <span className="inline-flex items-center gap-1 font-semibold">
                {booking.currency} {booking.deposit}
                <Check size={14} className="text-green-600" />
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="muted">Platform fee (12%)</span>
              <span className="font-semibold">{booking.currency} {booking.platformFee}</span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3">
              <span className="font-bold">Remaining</span>
              <span className="font-bold text-primary">
                {booking.currency} {(booking.budget - booking.deposit).toFixed(0)}
              </span>
            </div>
            <p className="text-xs muted">Released to your account once the brand approves the deliverables.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
