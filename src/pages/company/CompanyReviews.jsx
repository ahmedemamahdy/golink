import { Star } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import StarRating from '../../components/StarRating.jsx'
import { creators } from '../../data/creators.js'

const GIVEN = [
  { creator: 'Sara Al-Rashidi', creatorId: 'sara_kw', rating: 5, comment: 'Polished, professional, content felt natural and on-brand.', date: '2026-04-30', campaign: 'Spring Lookbook' },
  { creator: 'Mohammed Al-Shammari', creatorId: 'mohammed_kw', rating: 4, comment: 'Strong engagement, will book again.', date: '2026-03-12', campaign: 'New Menu Launch' },
  { creator: 'Lama Al-Salem', creatorId: 'lama_kw', rating: 5, comment: 'Punctual, creative, easy to work with.', date: '2026-02-28', campaign: 'Eid Collection' }
]

const PENDING = [
  { creator: 'Ahmad Al-Mutairi', creatorId: 'ahmad_kw', campaign: 'Tech Showcase' }
]

export default function CompanyReviews() {
  const { t } = useLanguage()
  const findCreator = (id) => creators.find((c) => c.id === id)
  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <h1 className="h2">{t('dashboard.reviews')}</h1>
      <p className="muted mt-1">Reviews you've given to creators.</p>

      {PENDING.length > 0 && (
        <div className="card p-5 mt-6 border-2 border-accent">
          <h3 className="font-bold mb-3 inline-flex items-center gap-2 text-accent">
            <Star size={16} /> Awaiting your review
          </h3>
          <ul className="divide-y divide-gray-100">
            {PENDING.map((p) => {
              const c = findCreator(p.creatorId)
              return (
                <li key={p.creatorId} className="py-3 flex items-center gap-3">
                  {c && <img src={c.avatar} alt="" className="h-9 w-9 rounded-full" />}
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{p.creator}</div>
                    <div className="text-xs muted">{p.campaign}</div>
                  </div>
                  <button className="btn-accent btn-sm">Write review</button>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <div className="card mt-6">
        <ul className="divide-y divide-gray-100">
          {GIVEN.map((r, i) => {
            const c = findCreator(r.creatorId)
            return (
              <li key={i} className="p-5">
                <div className="flex items-center gap-3">
                  {c && <img src={c.avatar} alt="" className="h-9 w-9 rounded-full" />}
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{r.creator}</div>
                    <div className="text-xs muted">{r.date} · {r.campaign}</div>
                  </div>
                  <StarRating rating={r.rating} showNumber={false} />
                </div>
                <p className="text-sm mt-2 text-text-secondary">{r.comment}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
