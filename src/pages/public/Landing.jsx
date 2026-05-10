import { Link } from 'react-router-dom'
import {
  ArrowRight, Link2, FileText, ShieldCheck, ShieldAlert,
  UserPlus, Sliders, Inbox, Wallet,
  Search, Send, CheckCircle2, Building2, Sparkles, ChevronDown,
  Shirt, Palette, Sun, UtensilsCrossed, Plane, Laptop, Dumbbell, Briefcase, Gamepad2, Users
} from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import ComplianceBadge from '../../components/ComplianceBadge.jsx'
import CreatorCard from '../../components/CreatorCard.jsx'
import { creators } from '../../data/creators.js'

const CATEGORY_CARDS = [
  { name: 'Fashion', nameAr: 'الموضة', icon: Shirt, count: '1,240' },
  { name: 'Beauty', nameAr: 'التجميل', icon: Palette, count: '980' },
  { name: 'Lifestyle', nameAr: 'نمط الحياة', icon: Sun, count: '1,510' },
  { name: 'Food', nameAr: 'الأكل', icon: UtensilsCrossed, count: '720' },
  { name: 'Travel', nameAr: 'السفر', icon: Plane, count: '430' },
  { name: 'Tech', nameAr: 'التقنية', icon: Laptop, count: '380' },
  { name: 'Fitness', nameAr: 'اللياقة', icon: Dumbbell, count: '510' },
  { name: 'Business', nameAr: 'الأعمال', icon: Briefcase, count: '290' },
  { name: 'Gaming', nameAr: 'الألعاب', icon: Gamepad2, count: '340' }
]

export default function Landing() {
  const { t, lang } = useLanguage()
  const sara = creators[0]

  // ============ CREATOR (link-in-bio) section data ============
  const creatorFeatures = [
    { icon: Link2, title: t('landing.creatorFeat1Title'), body: t('landing.creatorFeat1Body') },
    { icon: FileText, title: t('landing.creatorFeat2Title'), body: t('landing.creatorFeat2Body') },
    { icon: ShieldCheck, title: t('landing.creatorFeat3Title'), body: t('landing.creatorFeat3Body') }
  ]
  const creatorSteps = [
    { icon: UserPlus, title: t('landing.step1'), body: t('landing.step1Body') },
    { icon: Sliders, title: t('landing.step2'), body: t('landing.step2Body') },
    { icon: Inbox, title: t('landing.step3'), body: t('landing.step3Body') },
    { icon: Wallet, title: t('landing.step4'), body: t('landing.step4Body') }
  ]

  // ============ BRAND (booking) section data ============
  const brandFeatures = [
    { icon: Search, title: t('landing.brandFeat1Title'), body: t('landing.brandFeat1Body') },
    { icon: Send, title: t('landing.brandFeat2Title'), body: t('landing.brandFeat2Body') },
    { icon: ShieldCheck, title: t('landing.brandFeat3Title'), body: t('landing.brandFeat3Body') }
  ]
  const brandSteps = [
    { icon: Building2, title: t('landing.brandStep1'), body: t('landing.brandStep1Body') },
    { icon: Search, title: t('landing.brandStep2'), body: t('landing.brandStep2Body') },
    { icon: Send, title: t('landing.brandStep3'), body: t('landing.brandStep3Body') },
    { icon: CheckCircle2, title: t('landing.brandStep4'), body: t('landing.brandStep4Body') }
  ]

  return (
    <>
      {/* Compliance urgency banner */}
      <div className="bg-amber-50 border-b border-amber-100">
        <div className="container-xl py-2.5 flex items-center justify-center gap-2 text-sm text-amber-900 text-center">
          <ShieldAlert size={16} className="shrink-0" />
          <span>{t('landing.urgencyBanner')}</span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* ============ TOP HALF — CREATOR / LINK-IN-BIO ============== */}
      {/* ============================================================ */}

      <section id="creators" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-bg-light via-white to-bg-light" />
        <div className="container-xl relative pt-12 pb-16 md:pt-20 md:pb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-teal badge mb-4 text-xs uppercase tracking-wider">
                <Sparkles size={12} /> {t('landing.creatorEyebrow')}
              </span>
              <h1 className="h1 leading-tight">{t('landing.creatorHeadline')}</h1>
              <p className="muted text-lg mt-5 max-w-xl">{t('landing.creatorSubhead')}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/signup" className="btn-primary btn-lg">
                  {t('landing.creatorCta')} <ArrowRight size={18} className="rtl-flip" />
                </Link>
              </div>
              <div className="mt-3 text-sm muted">{t('landing.creatorCtaNote')}</div>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-2 rtl:space-x-reverse">
                  {creators.slice(0, 5).map((c) => (
                    <img
                      key={c.id}
                      src={c.avatar}
                      alt=""
                      className="h-8 w-8 rounded-full ring-2 ring-white"
                    />
                  ))}
                </div>
                <div className="text-sm muted">{t('landing.socialProof')}</div>
              </div>

              <a
                href="#brands"
                className="mt-8 inline-flex items-center gap-1 text-sm text-text-secondary hover:text-primary transition-colors"
              >
                {t('landing.forBrandsLink')}
              </a>
            </div>

            {/* Phone mock — link in bio */}
            <div className="relative">
              <div className="mx-auto max-w-xs bg-white rounded-3xl shadow-card-hover border-8 border-gray-900 overflow-hidden">
                <div className="h-3 bg-gray-900" />
                <div className="bg-gradient-to-br from-primary to-secondary h-28" />
                <div className="-mt-12 px-5 pb-6">
                  <img
                    src={sara.avatar}
                    alt=""
                    className="h-20 w-20 rounded-full ring-4 ring-white object-cover mx-auto"
                  />
                  <div className="text-center mt-3">
                    <div className="font-bold inline-flex items-center gap-1.5">
                      {lang === 'ar' ? sara.nameAr : sara.name}
                      <ComplianceBadge size="sm" withTooltip={false} />
                    </div>
                    <div className="text-xs muted mt-1">
                      {lang === 'ar' ? sara.bioAr : sara.bio}
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    {sara.customLinks.slice(0, 3).map((l, i) => (
                      <div
                        key={i}
                        className="bg-bg-light rounded-lg px-3 py-2.5 text-sm font-semibold text-center"
                      >
                        {lang === 'ar' ? l.titleAr : l.title}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 rtl:-left-4 rtl:right-auto">
                <ComplianceBadge size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 2 — Influencer community ============ */}
      <section id="community" className="py-16 md:py-20 bg-white border-y border-gray-100">
        <div className="container-xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-teal badge text-xs uppercase tracking-wider">
                <Users size={12} /> {t('landing.communityEyebrow')}
              </span>
              <h2 className="h2 mt-3">{t('landing.communityHeadline')}</h2>
              <p className="muted text-lg mt-4 max-w-xl">{t('landing.communitySubhead')}</p>

              {/* Stats */}
              <div className="mt-7 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold text-primary">6K+</div>
                  <div className="text-xs muted mt-1">{t('landing.communityStatCreators')}</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold text-primary">850+</div>
                  <div className="text-xs muted mt-1">{t('landing.communityStatBrands')}</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold text-primary">2</div>
                  <div className="text-xs muted mt-1">{t('landing.communityMarkets')}</div>
                </div>
              </div>

              <Link to="/signup" className="btn-primary btn-lg mt-7 inline-flex">
                {t('landing.communityCta')} <ArrowRight size={18} className="rtl-flip" />
              </Link>
            </div>

            {/* Visual: cluster of creator avatars + flags */}
            <div className="relative bg-bg-light rounded-2xl p-8 min-h-[280px]">
              <div className="absolute top-4 left-4 rtl:right-4 rtl:left-auto bg-white rounded-full px-3 py-1.5 shadow-card text-xs font-bold inline-flex items-center gap-1.5">
                🇰🇼 Kuwait
              </div>
              <div className="absolute bottom-4 right-4 rtl:left-4 rtl:right-auto bg-white rounded-full px-3 py-1.5 shadow-card text-xs font-bold inline-flex items-center gap-1.5">
                🇸🇦 Saudi Arabia
              </div>
              <div className="grid grid-cols-4 gap-3 max-w-md mx-auto pt-6">
                {creators.slice(0, 8).map((c, i) => (
                  <div
                    key={c.id}
                    className={`relative ${i % 3 === 1 ? 'translate-y-4' : ''} ${i % 4 === 0 ? '-translate-y-2' : ''}`}
                  >
                    <img
                      src={c.avatar}
                      alt={c.name}
                      className="h-16 w-16 rounded-full ring-4 ring-white object-cover shadow-card mx-auto"
                    />
                    {c.verified && (
                      <span className="absolute -bottom-1 right-1/2 translate-x-1/2 rtl:-translate-x-1/2">
                        <ComplianceBadge size="sm" withTooltip={false} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="text-center mt-6 text-sm muted">
                + 6,000 more
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 3 — Categories for companies ============ */}
      <section id="categories" className="py-16 md:py-20 bg-bg-light">
        <div className="container-xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="badge bg-accent/10 text-accent text-xs uppercase tracking-wider">
              <Building2 size={12} /> {t('landing.categoriesEyebrow')}
            </span>
            <h2 className="h2 mt-3">{t('landing.categoriesHeadline')}</h2>
            <p className="muted text-lg mt-4">{t('landing.categoriesSubhead')}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 max-w-3xl mx-auto">
            {CATEGORY_CARDS.map((cat) => (
              <Link
                key={cat.name}
                to="/marketplace"
                className="card p-4 flex items-center gap-3 hover:border-accent hover:shadow-card-hover transition-all group"
              >
                <span className="h-11 w-11 rounded-lg bg-accent/10 text-accent inline-flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                  <cat.icon size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-sm truncate">
                    {lang === 'ar' && cat.nameAr ? cat.nameAr : cat.name}
                  </div>
                  <div className="text-xs muted">
                    {cat.count} {t('landing.catCreators')}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/marketplace" className="btn-accent btn-lg inline-flex">
              {t('landing.categoriesCta')} <ArrowRight size={18} className="rtl-flip" />
            </Link>
          </div>
        </div>
      </section>

      {/* Creator features */}
      <section className="py-16 md:py-20 bg-white border-y border-gray-100">
        <div className="container-xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="badge-teal badge text-xs uppercase tracking-wider">{t('landing.creatorEyebrow')}</span>
            <h2 className="h2 mt-3">{t('landing.creatorFeaturesTitle')}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {creatorFeatures.map((f, i) => (
              <div key={i} className="card p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                  <f.icon size={22} />
                </div>
                <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                <p className="muted text-sm">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creator how it works */}
      <section className="py-16 md:py-20 bg-bg-light">
        <div className="container-xl">
          <h2 className="h2 text-center mb-12">{t('landing.creatorHowTitle')}</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {creatorSteps.map((s, i) => (
              <div key={i} className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                    <s.icon size={20} />
                  </div>
                  <span className="text-3xl font-extrabold text-bg-light">{i + 1}</span>
                </div>
                <h4 className="font-bold mb-1">{s.title}</h4>
                <p className="text-sm muted">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/signup" className="btn-primary btn-lg inline-flex">
              {t('landing.creatorCta')} <ArrowRight size={18} className="rtl-flip" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ============ DIVIDER + BOTTOM HALF — BRANDS ================ */}
      {/* ============================================================ */}

      {/* Visual divider */}
      <div className="bg-bg-light flex justify-center">
        <a
          href="#brands"
          className="-mb-5 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-card text-xs font-bold uppercase tracking-wider text-text-secondary hover:text-primary transition-colors"
        >
          <ChevronDown size={14} /> Or, if you're a brand
        </a>
      </div>

      <section id="brands" className="bg-primary text-white py-16 md:py-24">
        <div className="container-xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge bg-accent/20 text-accent border border-accent/40 text-xs uppercase tracking-wider mb-4">
                <Building2 size={12} /> {t('landing.brandEyebrow')}
              </span>
              <h2 className="h2 text-white leading-tight">{t('landing.brandHeadline')}</h2>
              <p className="text-white/80 text-lg mt-5 max-w-xl">{t('landing.brandSubhead')}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/marketplace" className="btn-accent btn-lg">
                  {t('landing.brandCta')} <ArrowRight size={18} className="rtl-flip" />
                </Link>
                <Link
                  to="/signup?type=company"
                  className="btn-lg btn bg-white/10 hover:bg-white/20 text-white border border-white/30"
                >
                  {t('landing.brandCta2')}
                </Link>
              </div>
            </div>

            {/* Mini marketplace preview */}
            <div className="grid grid-cols-2 gap-3">
              {creators.slice(0, 4).map((c) => (
                <div key={c.id} className="bg-white text-text-primary rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <img src={c.avatar} alt="" className="h-10 w-10 rounded-full" />
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate inline-flex items-center gap-1">
                        {(lang === 'ar' && c.nameAr) ? c.nameAr : c.name.split(' ')[0]}
                        {c.verified && <ComplianceBadge size="sm" withTooltip={false} />}
                      </div>
                      <div className="text-xs muted truncate">{c.category} · {c.flag}</div>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="muted">From <span className="font-bold text-text-primary">${c.startingPrice}</span></span>
                    <span className="text-amber-500">★ {c.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand features */}
      <section className="py-16 md:py-20 bg-white border-b border-gray-100">
        <div className="container-xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="badge bg-accent/10 text-accent text-xs uppercase tracking-wider">
              {t('landing.brandEyebrow')}
            </span>
            <h2 className="h2 mt-3">Why brands love GoLink</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {brandFeatures.map((f, i) => (
              <div key={i} className="card p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 text-accent mb-4">
                  <f.icon size={22} />
                </div>
                <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                <p className="muted text-sm">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand how it works */}
      <section className="py-16 md:py-20 bg-bg-light">
        <div className="container-xl">
          <h2 className="h2 text-center mb-12">{t('landing.brandHowTitle')}</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {brandSteps.map((s, i) => (
              <div key={i} className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 text-accent">
                    <s.icon size={20} />
                  </div>
                  <span className="text-3xl font-extrabold text-bg-light">{i + 1}</span>
                </div>
                <h4 className="font-bold mb-1">{s.title}</h4>
                <p className="text-sm muted">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10 flex flex-wrap gap-3 justify-center">
            <Link to="/marketplace" className="btn-accent btn-lg">
              {t('landing.brandCta')} <ArrowRight size={18} className="rtl-flip" />
            </Link>
            <Link to="/signup?type=company" className="btn-secondary btn-lg">
              {t('landing.brandCta2')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
