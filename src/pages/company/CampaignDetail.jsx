import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Wallet, Check, Send, MessageCircle, Star, X } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { getBooking, STAGES } from '../../data/bookings.js'
import { getCreator } from '../../data/creators.js'
import StatusStepper from '../../components/StatusStepper.jsx'

const STAGES_BRAND = [
  { key: 'sent', label: 'Brief Sent', labelAr: 'أُرسل البريف' },
  { key: 'accepted', label: 'Accepted', labelAr: 'تم القبول' },
  { key: 'in_progress', label: 'In Progress', labelAr: 'قيد العمل' },
  { key: 'submitted', label: 'Content Submitted', labelAr: 'مُرسل للمراجعة' },
  { key: 'approved', label: 'Approved', labelAr: 'موافقة' },
  { key: 'published', label: 'Published', labelAr: 'تم النشر' },
  { key: 'paid', label: 'Payment Released', labelAr: 'تم الدفع' }
]

export default function CampaignDetail() {
  const { id } = useParams()
  const { t } = useLanguage()
  const booking = getBooking(id)
  const [reviewModal, setReviewModal] = useState(false)
  const [revisionMode, setRevisionMode] = useState(false)
  const [stars, setStars] = useState(5)
  const [comment, setComment] = useState('')

  if (!booking) {
    return <div className="p-8"><h1 className="h2">Campaign not found</h1></div>
  }
  const creator = getCreator(booking.creatorId)

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <Link to="/company/campaigns" className="inline-flex items-center gap-1 text-sm muted hover:text-primary">
        <ArrowLeft size={14} className="rtl-flip" /> Back to campaigns
      </Link>

      <div className="mt-3 flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-4">
          {creator && (
            <img src={creator.avatar} alt="" className="h-14 w-14 rounded-full object-cover" />
          )}
          <div>
            <h1 className="text-2xl font-bold">{booking.title}</h1>
            <p className="muted text-sm">with {booking.creatorName} · {booking.timeline}</p>
          </div>
        </div>
        {booking.status === 'completed' && (
          <button onClick={() => setReviewModal(true)} className="btn-accent btn-sm">
            <Star size={14} /> {t('cta.leaveReview')}
          </button>
        )}
      </div>

      <div className="card mt-6 p-5">
        <h3 className="font-bold mb-4">Status</h3>
        <StatusStepper steps={STAGES_BRAND} current={Math.max(1, booking.stage)} />
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6 mt-6">
        <div className="space-y-6">
          {(booking.stage === 4 || booking.stage === 3) && (
            <div className="card p-5">
              <h3 className="font-bold mb-3">Content review</h3>
              {booking.stage === 4 ? (
                <>
                  <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className="aspect-[3/4] rounded bg-gradient-to-br from-primary to-secondary flex items-end p-2 text-white text-xs font-semibold"
                      >
                        Reel {i + 1}.mp4
                      </div>
                    ))}
                  </div>
                  {revisionMode ? (
                    <div className="mt-4">
                      <label className="label">Revision notes</label>
                      <textarea className="input" rows={3} placeholder="What needs to change?" />
                      <div className="flex gap-2 mt-3 justify-end">
                        <button onClick={() => setRevisionMode(false)} className="btn-secondary btn-sm">Cancel</button>
                        <button onClick={() => setRevisionMode(false)} className="btn-primary btn-sm">
                          <Send size={14} /> Send revision request
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2 mt-4">
                      <button onClick={() => setRevisionMode(true)} className="btn-secondary btn-sm">
                        {t('cta.requestRevision')}
                      </button>
                      <button className="btn-primary btn-sm">
                        <Check size={14} /> {t('cta.approve')}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <p className="muted text-sm">Creator is working on the content. You'll see the deliverables here once submitted.</p>
              )}
            </div>
          )}

          <div className="card p-5">
            <h3 className="font-bold mb-3">Brief</h3>
            <p className="text-sm">{booking.brief}</p>
            <div className="mt-3">
              <div className="text-xs uppercase font-bold tracking-wider muted mb-1">Guidelines</div>
              <p className="text-sm muted">{booking.guidelines || '—'}</p>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <MessageCircle size={16} /> Messages
            </h3>
            <div className="space-y-2 mb-3 max-h-72 overflow-y-auto">
              {(booking.messages || []).map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg max-w-[80%] ${
                    m.from === 'brand' ? 'bg-primary text-white ml-auto rtl:mr-auto rtl:ml-0' : 'bg-bg-light'
                  }`}
                >
                  <div className="text-sm">{m.text}</div>
                  <div className={`text-[10px] mt-1 ${m.from === 'brand' ? 'text-white/70' : 'muted'}`}>{m.time}</div>
                </div>
              ))}
              {(!booking.messages || booking.messages.length === 0) && (
                <div className="muted text-sm text-center py-6">No messages yet.</div>
              )}
            </div>
          </div>
        </div>

        <aside className="card p-5 h-fit lg:sticky lg:top-6">
          <h3 className="font-bold mb-3 inline-flex items-center gap-2">
            <Wallet size={16} /> Budget breakdown
          </h3>
          <div className="text-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="muted">Deposit paid</span>
              <span className="inline-flex items-center gap-1 font-semibold">
                {booking.currency} {booking.deposit}
                <Check size={14} className="text-green-600" />
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="muted">Platform fee (12%)</span>
              <span className="font-semibold">{booking.currency} {booking.platformFee}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="muted">Remaining</span>
              <span className="font-semibold">{booking.currency} {booking.budget - booking.deposit}</span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3">
              <span className="font-bold">Total budget</span>
              <span className="font-bold text-primary">{booking.currency} {booking.budget}</span>
            </div>
          </div>
        </aside>
      </div>

      {reviewModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setReviewModal(false)}>
          <div className="card max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Leave a review</h3>
              <button onClick={() => setReviewModal(false)} className="p-1 hover:bg-bg-light rounded">
                <X size={16} />
              </button>
            </div>
            <p className="muted text-sm mt-1">For {booking.creatorName} on {booking.title}</p>
            <div className="mt-4">
              <label className="label">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} onClick={() => setStars(n)} className={n <= stars ? 'text-amber-400' : 'text-gray-300'}>
                    <Star size={28} fill="currentColor" />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3">
              <label className="label">Comment</label>
              <textarea className="input" rows={4} value={comment} onChange={(e) => setComment(e.target.value)} />
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setReviewModal(false)} className="btn-secondary btn-sm">Cancel</button>
              <button onClick={() => setReviewModal(false)} className="btn-primary btn-sm">Submit review</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
