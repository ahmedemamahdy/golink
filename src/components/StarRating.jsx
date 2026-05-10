import { Star } from 'lucide-react'

export default function StarRating({ rating = 0, count, size = 14, showNumber = true }) {
  const r = Number(rating) || 0
  return (
    <span className="inline-flex items-center gap-1">
      <Star size={size} className="fill-amber-400 text-amber-400" />
      {showNumber && <span className="font-semibold text-text-primary">{r.toFixed(1)}</span>}
      {typeof count === 'number' && (
        <span className="muted text-xs">({count})</span>
      )}
    </span>
  )
}
