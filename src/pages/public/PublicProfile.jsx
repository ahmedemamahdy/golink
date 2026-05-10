import { useParams, Link } from 'react-router-dom'
import { Instagram, Music2, Camera, Youtube, Twitter, Send } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { getCreator } from '../../data/creators.js'
import ComplianceBadge from '../../components/ComplianceBadge.jsx'

const SOCIAL_ICONS = {
  instagram: Instagram,
  tiktok: Music2,
  snapchat: Camera,
  youtube: Youtube,
  twitter: Twitter
}

export default function PublicProfile() {
  const { username } = useParams()
  const { t, lang } = useLanguage()
  const creator = getCreator(username)

  if (!creator) {
    return (
      <div className="container-xl py-20 text-center">
        <h1 className="h2">Profile not found</h1>
        <Link to="/" className="btn-primary mt-6 inline-flex">Go Home</Link>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-bg-light to-white min-h-screen">
      <div className="max-w-md mx-auto px-4 py-10">
        <div className="card overflow-hidden">
          <div className="h-28" style={{ background: creator.cover }} />
          <div className="px-6 pb-6 -mt-14 text-center">
            <img
              src={creator.avatar}
              alt={creator.name}
              className="h-24 w-24 rounded-full ring-4 ring-white object-cover mx-auto"
            />
            <div className="mt-3 inline-flex items-center gap-2">
              <h1 className="text-xl font-bold">
                {lang === 'ar' && creator.nameAr ? creator.nameAr : creator.name}
              </h1>
              {creator.verified && <ComplianceBadge size="sm" />}
            </div>
            <p className="muted text-sm mt-1">
              {lang === 'ar' && creator.bioAr ? creator.bioAr : creator.bio}
            </p>

            {/* Socials */}
            <div className="mt-5 flex justify-center gap-3">
              {Object.entries(creator.socials).map(([net, handle]) => {
                const Icon = SOCIAL_ICONS[net]
                if (!Icon) return null
                return (
                  <a
                    key={net}
                    href={`#${net}-${handle}`}
                    className="h-11 w-11 rounded-full bg-bg-light text-primary inline-flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>

            {/* Custom links */}
            <div className="mt-6 space-y-3">
              {creator.customLinks.map((l, i) => (
                <a
                  key={i}
                  href={l.url}
                  className="block bg-white border-2 border-bg-light hover:border-primary transition-colors rounded-lg px-4 py-3.5 text-sm font-semibold"
                >
                  {lang === 'ar' && l.titleAr ? l.titleAr : l.title}
                </a>
              ))}
            </div>

            {/* Services */}
            <div className="mt-6 text-left rtl:text-right">
              <div className="text-xs uppercase font-bold tracking-wider muted mb-2">
                {t('marketplace.services')}
              </div>
              <div className="space-y-2">
                {creator.services.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-bg-light rounded-lg p-3 text-sm"
                  >
                    <span className="font-medium">
                      {lang === 'ar' && s.titleAr ? s.titleAr : s.title}
                    </span>
                    <span className="font-bold text-primary">
                      {s.currency} {s.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <div className="mt-6 text-left rtl:text-right">
              <div className="text-xs uppercase font-bold tracking-wider muted mb-2">
                {t('cta.contact')}
              </div>
              <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
                <input className="input" placeholder="Name" />
                <input className="input" placeholder="Email" />
                <textarea className="input" rows={3} placeholder="Message" />
                <button className="btn-primary w-full justify-center">
                  <Send size={16} /> Send
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="text-center mt-6 text-xs muted">
          Powered by{' '}
          <Link to="/" className="text-primary font-semibold hover:underline">
            GoLink
          </Link>
        </div>
      </div>
    </div>
  )
}
