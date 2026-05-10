import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Users, Clock, BarChart3, Briefcase, MapPin, Heart, Share2, Calendar } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { getCreator } from '../../data/creators.js'
import { getCreatorReviews } from '../../data/reviews.js'
import ComplianceBadge from '../../components/ComplianceBadge.jsx'
import StarRating from '../../components/StarRating.jsx'

const TABS = ['portfolio', 'services', 'reviews', 'about']

export default function MarketplaceProfile({ basePath = '/marketplace', companyView = false }) {
  const { id } = useParams()
  const { t, lang } = useLanguage()
  const creator = getCreator(id)
  const [tab, setTab] = useState('portfolio')

  if (!creator) {
    return (
      <div className="container-xl py-20 text-center">
        <h1 className="h2">Creator not found</h1>
        <Link to={basePath} className="btn-primary mt-6 inline-flex">Back to marketplace</Link>
      </div>
    )
  }

  const reviews = getCreatorReviews(creator.id)
  const portfolio = Array.from({ length: 9 }).map((_, i) => ({
    id: i,
    color: [creator.cover, '#1B4D5C', '#2A7B8E', '#E87722', '#D4A843', '#143842'][i % 6],
    label: `Reel · ${(i + 1) * 7}K views`
  }))

  // Booking calendar — current month, ~50% available days
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  return (
    <div>
      {/* Cover */}
      <div className="h-48 md:h-60 w-full" style={{ background: creator.cover }} />
      <div className="container-xl -mt-24">
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          <div>
            <div className="card p-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-start gap-5">
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    className="h-24 w-24 rounded-full ring-4 ring-white object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl font-bold">
                        {lang === 'ar' && creator.nameAr ? creator.nameAr : creator.name}
                      </h1>
                      {creator.verified && <ComplianceBadge size="sm" />}
                    </div>
                    <div className="flex items-center gap-3 mt-1.5 muted text-sm">
                      <span className="badge-teal badge">{creator.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} /> {creator.flag} {creator.location}
                      </span>
                    </div>
                    <p className="muted text-sm mt-3 max-w-md">
                      {lang === 'ar' && creator.bioAr ? creator.bioAr : creator.bio}
                    </p>
                  </div>
                </div>
                {companyView && (
                  <div className="flex gap-2">
                    <button className="btn-secondary btn-sm">
                      <Heart size={14} /> Favorite
                    </button>
                    <button className="btn-secondary btn-sm">
                      <Share2 size={14} /> Share
                    </button>
                  </div>
                )}
              </div>

              {/* Stats row */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="text-center p-3 bg-bg-light rounded-lg">
                  <Users size={16} className="text-primary mx-auto mb-1" />
                  <div className="font-bold">{creator.followers.toLocaleString()}</div>
                  <div className="text-xs muted">{t('marketplace.followers')}</div>
                </div>
                <div className="text-center p-3 bg-bg-light rounded-lg">
                  <BarChart3 size={16} className="text-primary mx-auto mb-1" />
                  <div className="font-bold">{creator.engagementRate}%</div>
                  <div className="text-xs muted">{t('marketplace.engagementRate')}</div>
                </div>
                <div className="text-center p-3 bg-bg-light rounded-lg">
                  <Clock size={16} className="text-primary mx-auto mb-1" />
                  <div className="font-bold">~{creator.responseHrs}h</div>
                  <div className="text-xs muted">{t('marketplace.responseTime')}</div>
                </div>
                <div className="text-center p-3 bg-bg-light rounded-lg">
                  <Briefcase size={16} className="text-primary mx-auto mb-1" />
                  <div className="font-bold">{creator.completedCampaigns}</div>
                  <div className="text-xs muted">{t('marketplace.completedCampaigns')}</div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="card mt-6">
              <div className="flex border-b border-gray-100 overflow-x-auto">
                {TABS.map((tk) => (
                  <button
                    key={tk}
                    onClick={() => setTab(tk)}
                    className={`px-5 py-3.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap ${
                      tab === tk
                        ? 'text-primary border-primary'
                        : 'text-text-secondary border-transparent hover:text-text-primary'
                    }`}
                  >
                    {tk === 'portfolio' && t('marketplace.portfolio')}
                    {tk === 'services' && t('marketplace.services')}
                    {tk === 'reviews' && `Reviews (${reviews.length})`}
                    {tk === 'about' && t('marketplace.about')}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {tab === 'portfolio' && (
                  <div className="grid grid-cols-3 gap-3">
                    {portfolio.map((p) => (
                      <div
                        key={p.id}
                        className="aspect-[3/4] rounded-lg flex items-end p-2 text-white text-[10px] font-semibold"
                        style={{ background: p.color }}
                      >
                        <span className="bg-black/40 backdrop-blur px-1.5 py-0.5 rounded">{p.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {tab === 'services' && (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs uppercase muted text-left">
                        <th className="pb-2">Service</th>
                        <th className="pb-2 text-right">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {creator.services.map((s, i) => (
                        <tr key={i} className="border-t border-gray-100">
                          <td className="py-3">
                            {lang === 'ar' && s.titleAr ? s.titleAr : s.title}
                          </td>
                          <td className="py-3 text-right font-bold text-primary">
                            {s.currency} {s.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {tab === 'reviews' && (
                  <div className="space-y-4">
                    {reviews.length === 0 && (
                      <div className="muted text-sm text-center py-8">No reviews yet.</div>
                    )}
                    {reviews.map((r) => (
                      <div key={r.id} className="border-b border-gray-100 pb-4 last:border-0">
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
                      </div>
                    ))}
                  </div>
                )}

                {tab === 'about' && (
                  <div className="space-y-6 text-sm">
                    <p className="text-text-secondary leading-relaxed">
                      {lang === 'ar' && creator.bioAr ? creator.bioAr : creator.bio}. Working with brands
                      across {creator.location} since 2021. Specialized in {creator.category.toLowerCase()} content
                      with a strong, engaged community.
                    </p>
                    <div>
                      <div className="font-bold mb-2">Audience demographics</div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs muted mb-1">Gender</div>
                          <div className="flex h-3 rounded overflow-hidden">
                            <div className="bg-pink-400" style={{ width: `${creator.audience.female}%` }} />
                            <div className="bg-blue-400" style={{ width: `${creator.audience.male}%` }} />
                          </div>
                          <div className="flex justify-between text-xs muted mt-1">
                            <span>F {creator.audience.female}%</span>
                            <span>M {creator.audience.male}%</span>
                          </div>
                        </div>
                        <div>
                          <div className="text-xs muted mb-1">Age</div>
                          <div className="space-y-1">
                            {[
                              ['18-24', creator.audience.age1824],
                              ['25-34', creator.audience.age2534],
                              ['35-44', creator.audience.age3544],
                              ['45+', creator.audience.age45]
                            ].map(([lab, val]) => (
                              <div key={lab} className="flex items-center gap-2 text-xs">
                                <span className="w-12 muted">{lab}</span>
                                <div className="flex-1 h-2 bg-gray-100 rounded overflow-hidden">
                                  <div className="bg-primary h-full" style={{ width: `${val}%` }} />
                                </div>
                                <span className="w-8 text-right font-semibold">{val}%</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4">
            <div className="card p-5 sticky top-20">
              <div className="text-xs uppercase font-bold tracking-wider muted">{t('marketplace.from')}</div>
              <div className="text-3xl font-extrabold text-primary mt-1">${creator.startingPrice}</div>
              <Link
                to={companyView ? `/company/campaigns/new?creator=${creator.id}` : '#book'}
                className="btn-accent w-full justify-center mt-4"
              >
                {companyView ? 'Start Campaign Brief' : t('cta.bookCreator')}
              </Link>
              <div className="mt-4 text-xs muted flex items-center gap-1">
                <Clock size={12} /> Usually replies in {creator.responseHrs}h
              </div>

              <div className="mt-5">
                <div className="font-bold text-sm mb-2 flex items-center gap-2">
                  <Calendar size={14} /> Availability
                </div>
                <div className="grid grid-cols-7 gap-1 text-[10px]">
                  {days.map((d) => {
                    const available = (d * 7) % 13 > 5
                    return (
                      <div
                        key={d}
                        className={`h-7 rounded flex items-center justify-center font-semibold ${
                          available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {d}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            {companyView && (
              <div className="card p-5">
                <div className="font-bold text-sm mb-2">Internal notes</div>
                <textarea
                  className="input"
                  rows={3}
                  placeholder="Private notes about this creator…"
                />
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
