import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { creators, CATEGORIES } from '../../data/creators.js'
import CreatorCard from '../../components/CreatorCard.jsx'

const FOLLOWER_RANGES = [
  { label: 'All', min: 0, max: Infinity },
  { label: '10K–50K', min: 10000, max: 50000 },
  { label: '50K–200K', min: 50000, max: 200000 },
  { label: '200K–500K', min: 200000, max: 500000 },
  { label: '500K+', min: 500000, max: Infinity }
]

export default function MarketplaceBrowse({ basePath = '/marketplace', titleKey = 'marketplace.title', subtitleKey = 'marketplace.subtitle' }) {
  const { t } = useLanguage()

  const [q, setQ] = useState('')
  const [category, setCategory] = useState('All')
  const [location, setLocation] = useState('All')
  const [followers, setFollowers] = useState(FOLLOWER_RANGES[0])
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [minRating, setMinRating] = useState(0)
  const [availableOnly, setAvailableOnly] = useState(false)
  const [maxPrice, setMaxPrice] = useState(1000)

  const filtered = useMemo(() => {
    return creators.filter((c) => {
      if (q && !c.name.toLowerCase().includes(q.toLowerCase()) && !c.username.includes(q.toLowerCase())) return false
      if (category !== 'All' && c.category !== category) return false
      if (location !== 'All' && c.location !== location) return false
      if (c.followers < followers.min || c.followers > followers.max) return false
      if (verifiedOnly && !c.verified) return false
      if (c.rating < minRating) return false
      if (availableOnly && !c.available) return false
      if (c.startingPrice > maxPrice) return false
      return true
    })
  }, [q, category, location, followers, verifiedOnly, minRating, availableOnly, maxPrice])

  return (
    <div className="container-xl section">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="h1">{t(titleKey)}</h1>
        <p className="muted mt-3">{t(subtitleKey)}</p>
      </div>

      <div className="mt-8 grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="card p-5 h-fit lg:sticky lg:top-20">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal size={18} className="text-primary" />
            <span className="font-bold">{t('marketplace.filters')}</span>
          </div>

          <div className="space-y-5 text-sm">
            <div>
              <label className="label">{t('marketplace.category')}</label>
              <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All</option>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">{t('marketplace.location')}</label>
              <select className="input" value={location} onChange={(e) => setLocation(e.target.value)}>
                <option>All</option>
                <option>Kuwait</option>
                <option>Saudi Arabia</option>
              </select>
            </div>

            <div>
              <label className="label">{t('marketplace.followers')}</label>
              <div className="flex flex-wrap gap-1.5">
                {FOLLOWER_RANGES.map((r) => (
                  <button
                    key={r.label}
                    onClick={() => setFollowers(r)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold border ${
                      followers.label === r.label
                        ? 'bg-primary text-white border-primary'
                        : 'border-gray-200 text-text-secondary hover:border-primary'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">{t('marketplace.rating')}</label>
              <div className="flex gap-1.5">
                {[0, 4, 4.5, 4.8].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold border ${
                      minRating === r
                        ? 'bg-primary text-white border-primary'
                        : 'border-gray-200 text-text-secondary hover:border-primary'
                    }`}
                  >
                    {r === 0 ? 'Any' : `${r}+ ★`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">{t('marketplace.priceRange')}</label>
              <input
                type="range"
                min={50}
                max={1000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="text-xs muted mt-1">Up to ${maxPrice}</div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-medium">{t('marketplace.verifiedOnly')}</span>
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="font-medium">{t('marketplace.available')}</span>
              <input
                type="checkbox"
                checked={availableOnly}
                onChange={(e) => setAvailableOnly(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
            </div>
          </div>
        </aside>

        <div>
          <div className="card p-3 mb-4 flex items-center gap-2">
            <Search size={18} className="text-text-secondary" />
            <input
              className="flex-1 outline-none text-sm"
              placeholder={t('marketplace.search')}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>

          <div className="text-sm muted mb-4">
            {t('marketplace.showing')} <span className="font-bold text-text-primary">{filtered.length}</span>{' '}
            {t('marketplace.creators')}
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((c) => (
              <CreatorCard key={c.id} creator={c} basePath={basePath} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="card p-10 text-center muted">
              No creators match your filters. Try widening them.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
