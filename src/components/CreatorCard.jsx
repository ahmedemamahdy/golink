import { Link } from 'react-router-dom'
import { MapPin, Users } from 'lucide-react'
import ComplianceBadge from './ComplianceBadge.jsx'
import StarRating from './StarRating.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

const fmtFollowers = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `${Math.round(n / 1000)}K`
  return String(n)
}

export default function CreatorCard({ creator, basePath = '/marketplace' }) {
  const { t, lang } = useLanguage()
  return (
    <div className="card overflow-hidden flex flex-col hover:shadow-card-hover transition-shadow group">
      <div
        className="h-24 w-full"
        style={{ background: creator.cover }}
      />
      <div className="px-5 pb-5 -mt-10">
        <div className="flex items-start justify-between">
          <img
            src={creator.avatar}
            alt={creator.name}
            className="h-16 w-16 rounded-full ring-4 ring-white object-cover"
          />
          {creator.verified && <ComplianceBadge size="sm" withTooltip={false} />}
        </div>
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <h3 className="font-semibold text-text-primary truncate">
            {lang === 'ar' && creator.nameAr ? creator.nameAr : creator.name}
          </h3>
        </div>
        <div className="mt-1 flex items-center gap-2 text-xs muted">
          <span className="badge-teal badge">{creator.category}</span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} /> {creator.flag} {creator.location}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="inline-flex items-center gap-1 text-text-secondary">
            <Users size={14} /> {fmtFollowers(creator.followers)}
          </span>
          <StarRating rating={creator.rating} count={creator.reviews} />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm muted">
            {t('marketplace.from')}{' '}
            <span className="font-semibold text-text-primary">
              ${creator.startingPrice}
            </span>
          </span>
          <Link
            to={`${basePath}/${creator.id}`}
            className="btn-secondary btn-sm"
          >
            {t('cta.viewProfile')}
          </Link>
        </div>
      </div>
    </div>
  )
}
