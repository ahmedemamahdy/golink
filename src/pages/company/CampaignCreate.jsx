import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight, ArrowLeft, X } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { creators, getCreator } from '../../data/creators.js'
import ComplianceBadge from '../../components/ComplianceBadge.jsx'

const PLATFORMS = ['Instagram', 'TikTok', 'Snapchat', 'YouTube']
const TYPES = ['Reel', 'Story', 'Post', 'Video']
const OBJECTIVES = ['Awareness', 'Engagement', 'Sales', 'Brand Launch']

export default function CampaignCreate() {
  const { t } = useLanguage()
  const [params] = useSearchParams()
  const initialCreator = params.get('creator')
  const [step, setStep] = useState(1)
  const [data, setData] = useState({
    title: '',
    objective: 'Awareness',
    description: '',
    platforms: ['Instagram'],
    types: { Reel: 1, Story: 0, Post: 0, Video: 0 },
    guidelines: '',
    references: '',
    creatorId: initialCreator || '',
    budget: 500,
    deposit: 250,
    startDate: '',
    endDate: '',
    paymentTerms: 'On completion'
  })
  const update = (k, v) => setData((d) => ({ ...d, [k]: v }))
  const togglePlatform = (p) =>
    setData((d) => ({
      ...d,
      platforms: d.platforms.includes(p) ? d.platforms.filter((x) => x !== p) : [...d.platforms, p]
    }))

  const selectedCreator = data.creatorId ? getCreator(data.creatorId) : null

  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <Link to="/company/campaigns" className="inline-flex items-center gap-1 text-sm muted hover:text-primary">
        <ArrowLeft size={14} className="rtl-flip" /> Back to campaigns
      </Link>
      <h1 className="h2 mt-2">New campaign</h1>

      <div className="card p-5 mt-6">
        {/* Stepper */}
        <div className="flex items-center justify-between mb-5">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="flex-1 flex items-center">
              <div className={`h-7 w-7 rounded-full inline-flex items-center justify-center text-xs font-bold border-2 ${
                n < step ? 'bg-primary border-primary text-white' : n === step ? 'bg-white border-primary text-primary' : 'bg-white border-gray-300 text-gray-400'
              }`}>
                {n < step ? <Check size={13} /> : n}
              </div>
              {n < 5 && <div className={`flex-1 h-1 mx-1 rounded ${n < step ? 'bg-primary' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-bold">Campaign details</h3>
            <div>
              <label className="label">Title</label>
              <input className="input" placeholder="e.g. Summer Collection Launch" value={data.title} onChange={(e) => update('title', e.target.value)} />
            </div>
            <div>
              <label className="label">Objective</label>
              <select className="input" value={data.objective} onChange={(e) => update('objective', e.target.value)}>
                {OBJECTIVES.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Description</label>
              <textarea className="input" rows={4} value={data.description} onChange={(e) => update('description', e.target.value)} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-bold">Deliverables</h3>
            <div>
              <label className="label">Platforms</label>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePlatform(p)}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold border ${
                      data.platforms.includes(p) ? 'bg-primary text-white border-primary' : 'border-gray-200 text-text-secondary'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">Content types & quantity</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TYPES.map((tp) => (
                  <div key={tp}>
                    <div className="text-xs muted">{tp}</div>
                    <input
                      type="number"
                      min={0}
                      className="input"
                      value={data.types[tp]}
                      onChange={(e) => update('types', { ...data.types, [tp]: Number(e.target.value) })}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <label className="label">Brand guidelines</label>
              <textarea className="input" rows={3} value={data.guidelines} onChange={(e) => update('guidelines', e.target.value)} />
            </div>
            <div>
              <label className="label">Reference links (one per line)</label>
              <textarea className="input" rows={2} placeholder="https://…" value={data.references} onChange={(e) => update('references', e.target.value)} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-bold">Select creator</h3>
            {selectedCreator ? (
              <div className="card p-4 flex items-center gap-3">
                <img src={selectedCreator.avatar} className="h-12 w-12 rounded-full" alt="" />
                <div className="flex-1">
                  <div className="font-bold inline-flex items-center gap-2">
                    {selectedCreator.name}
                    {selectedCreator.verified && <ComplianceBadge size="sm" withTooltip={false} />}
                  </div>
                  <div className="text-xs muted">{selectedCreator.category} · {selectedCreator.location}</div>
                </div>
                <button onClick={() => update('creatorId', '')} className="p-2 hover:bg-bg-light rounded">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <>
                <input
                  className="input"
                  placeholder="Search by name or @username…"
                />
                <div className="grid sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto">
                  {creators.slice(0, 6).map((c) => (
                    <button
                      key={c.id}
                      onClick={() => update('creatorId', c.id)}
                      className="card p-3 flex items-center gap-3 text-left hover:border-primary"
                    >
                      <img src={c.avatar} alt="" className="h-10 w-10 rounded-full" />
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-sm inline-flex items-center gap-1.5 truncate">
                          {c.name}
                          {c.verified && <ComplianceBadge size="sm" withTooltip={false} />}
                        </div>
                        <div className="text-xs muted truncate">{c.category} · ${c.startingPrice}+</div>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="font-bold">Budget & timeline</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Total budget (KD)</label>
                <input type="number" min={0} className="input" value={data.budget} onChange={(e) => update('budget', Number(e.target.value))} />
              </div>
              <div>
                <label className="label">Deposit (escrow)</label>
                <input type="number" min={0} className="input" value={data.deposit} onChange={(e) => update('deposit', Number(e.target.value))} />
                <div className="text-xs muted mt-1">Released to creator on brief acceptance.</div>
              </div>
              <div>
                <label className="label">Start date</label>
                <input type="date" className="input" value={data.startDate} onChange={(e) => update('startDate', e.target.value)} />
              </div>
              <div>
                <label className="label">End date</label>
                <input type="date" className="input" value={data.endDate} onChange={(e) => update('endDate', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Payment terms</label>
                <select className="input" value={data.paymentTerms} onChange={(e) => update('paymentTerms', e.target.value)}>
                  <option>On completion</option>
                  <option>50% milestone, 50% on completion</option>
                  <option>NET 30 after publication</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h3 className="font-bold">Review brief</h3>
            <div className="bg-bg-light rounded-lg p-4 text-sm space-y-2">
              <div className="flex justify-between"><span className="muted">Title</span><span className="font-semibold">{data.title || '—'}</span></div>
              <div className="flex justify-between"><span className="muted">Objective</span><span className="font-semibold">{data.objective}</span></div>
              <div className="flex justify-between"><span className="muted">Platforms</span><span className="font-semibold">{data.platforms.join(', ')}</span></div>
              <div className="flex justify-between"><span className="muted">Creator</span><span className="font-semibold">{selectedCreator?.name || '—'}</span></div>
              <div className="flex justify-between"><span className="muted">Budget</span><span className="font-semibold">KD {data.budget}</span></div>
              <div className="flex justify-between"><span className="muted">Deposit (escrow)</span><span className="font-semibold">KD {data.deposit}</span></div>
              <div className="flex justify-between"><span className="muted">Timeline</span><span className="font-semibold">{data.startDate || '—'} → {data.endDate || '—'}</span></div>
            </div>
            <p className="text-xs muted">
              A deposit of <span className="font-bold text-text-primary">KD {data.deposit}</span> will be held in escrow upon creator acceptance and released only when the brand approves the final deliverables.
            </p>
            <Link to="/company/campaigns" className="btn-primary w-full justify-center">
              Submit Campaign Brief
            </Link>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="btn-ghost btn-sm"
            disabled={step === 1}
          >
            <ChevronLeft size={16} className="rtl-flip" /> Back
          </button>
          {step < 5 && (
            <button
              onClick={() => setStep((s) => Math.min(5, s + 1))}
              className="btn-primary btn-sm"
            >
              Next <ChevronRight size={16} className="rtl-flip" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
