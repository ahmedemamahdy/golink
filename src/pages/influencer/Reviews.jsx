import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { getCreatorReviews } from '../../data/reviews.js'
import { currentCreator } from '../../data/creators.js'
import StarRating from '../../components/StarRating.jsx'

export default function Reviews() {
  const { t, lang } = useLanguage()
  const reviews = getCreatorReviews(currentCreator.id)
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0
  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => r.rating === stars).length
    return { stars, count, pct: reviews.length ? (count / reviews.length) * 100 : 0 }
  })

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <h1 className="h2">{t('dashboard.reviews')}</h1>

      <div className="grid sm:grid-cols-[260px_1fr] gap-6 mt-6">
        <div className="card p-6 text-center">
          <div className="text-5xl font-extrabold text-primary">{avg.toFixed(1)}</div>
          <StarRating rating={avg} showNumber={false} size={20} />
          <div className="muted text-sm mt-2">{reviews.length} reviews</div>
        </div>
        <div className="card p-6">
          <h3 className="font-bold mb-3">Rating breakdown</h3>
          <ul className="space-y-1.5 text-sm">
            {breakdown.map((b) => (
              <li key={b.stars} className="flex items-center gap-3">
                <span className="w-12 muted">{b.stars} ★</span>
                <div className="flex-1 h-2 bg-bg-light rounded overflow-hidden">
                  <div className="h-full bg-amber-400" style={{ width: `${b.pct}%` }} />
                </div>
                <span className="w-10 text-right font-semibold">{b.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card mt-6">
        <ul className="divide-y divide-gray-100">
          {reviews.map((r) => (
            <li key={r.id} className="p-5">
              <div className="flex items-center gap-3">
                <span className="h-9 w-9 rounded bg-primary text-white inline-flex items-center justify-center font-bold text-sm">
                  {r.brandLogo}
                </span>
                <div className="flex-1">
                  <div className="font-semibold text-sm">{r.brand}</div>
                  <div className="text-xs muted">{r.date} · {r.campaign}</div>
                </div>
                <StarRating rating={r.rating} showNumber={false} />
              </div>
              <p className="text-sm mt-2 text-text-secondary">
                {lang === 'ar' && r.commentAr ? r.commentAr : r.comment}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
