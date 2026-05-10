import { useState } from 'react'
import { Plus, X, Image as ImageIcon, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import { currentCreator } from '../../data/creators.js'

export default function ProfileEditor() {
  const { t } = useLanguage()
  const c = currentCreator
  const [bio, setBio] = useState(c.bio)
  const [links, setLinks] = useState(c.customLinks)
  const [services, setServices] = useState(c.services)
  const [previewing, setPreviewing] = useState(false)

  const addLink = () => setLinks((ls) => [...ls, { title: '', url: '' }])
  const removeLink = (i) => setLinks((ls) => ls.filter((_, idx) => idx !== i))
  const updateLink = (i, k, v) =>
    setLinks((ls) => ls.map((l, idx) => (idx === i ? { ...l, [k]: v } : l)))

  const addService = () =>
    setServices((s) => [...s, { title: '', price: 0, currency: 'KD' }])
  const removeService = (i) => setServices((s) => s.filter((_, idx) => idx !== i))
  const updateService = (i, k, v) =>
    setServices((s) => s.map((sv, idx) => (idx === i ? { ...sv, [k]: v } : sv)))

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="h2">Edit Profile</h1>
        <div className="flex gap-2">
          <button onClick={() => setPreviewing(true)} className="btn-secondary btn-sm">
            <Eye size={14} /> {t('cta.preview')}
          </button>
          <button className="btn-primary btn-sm">{t('cta.save')}</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-5">
            <h3 className="font-bold mb-4">Basic info</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 flex items-center gap-4">
                <img src={c.avatar} alt="" className="h-20 w-20 rounded-full object-cover" />
                <button className="btn-secondary btn-sm">
                  <ImageIcon size={14} /> Upload photo
                </button>
              </div>
              <div>
                <label className="label">Display Name</label>
                <input className="input" defaultValue={c.name} />
              </div>
              <div>
                <label className="label">Username</label>
                <div className="flex items-center">
                  <span className="muted text-sm whitespace-nowrap">go-link.kw/</span>
                  <input className="input" defaultValue={c.username} />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="label">
                  Bio <span className="muted font-normal">— {bio.length}/160</span>
                </label>
                <textarea
                  className="input"
                  rows={2}
                  maxLength={160}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-bold mb-4">Social links</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {['instagram', 'tiktok', 'snapchat', 'youtube', 'twitter'].map((net) => (
                <div key={net}>
                  <label className="label capitalize">{net}</label>
                  <input
                    className="input"
                    placeholder="@username"
                    defaultValue={c.socials[net] || ''}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Custom links</h3>
              <button onClick={addLink} className="btn-ghost btn-sm">
                <Plus size={14} /> Add link
              </button>
            </div>
            <div className="space-y-3">
              {links.map((l, i) => (
                <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-end">
                  <div>
                    <label className="label text-xs">Title</label>
                    <input
                      className="input"
                      value={l.title}
                      onChange={(e) => updateLink(i, 'title', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="label text-xs">URL</label>
                    <input
                      className="input"
                      placeholder="https://…"
                      value={l.url}
                      onChange={(e) => updateLink(i, 'url', e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => removeLink(i)}
                    className="h-10 w-10 rounded-md text-text-secondary hover:bg-bg-light flex items-center justify-center"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Services & pricing</h3>
              <button onClick={addService} className="btn-ghost btn-sm">
                <Plus size={14} /> Add service
              </button>
            </div>
            <div className="space-y-3">
              {services.map((s, i) => (
                <div key={i} className="grid grid-cols-[1fr_120px_100px_auto] gap-2 items-end">
                  <div>
                    <label className="label text-xs">Title</label>
                    <input
                      className="input"
                      value={s.title}
                      onChange={(e) => updateService(i, 'title', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="label text-xs">Price</label>
                    <input
                      type="number"
                      className="input"
                      value={s.price}
                      onChange={(e) => updateService(i, 'price', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="label text-xs">Currency</label>
                    <select
                      className="input"
                      value={s.currency}
                      onChange={(e) => updateService(i, 'currency', e.target.value)}
                    >
                      <option>KD</option>
                      <option>SAR</option>
                      <option>USD</option>
                    </select>
                  </div>
                  <button
                    onClick={() => removeService(i)}
                    className="h-10 w-10 rounded-md text-text-secondary hover:bg-bg-light flex items-center justify-center"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="card p-5 h-fit lg:sticky lg:top-6">
          <h3 className="font-bold mb-2">Live preview</h3>
          <div className="bg-bg-light rounded-lg p-3">
            <div className="bg-white rounded-md overflow-hidden text-sm">
              <div className="h-16" style={{ background: c.cover }} />
              <div className="p-4 -mt-8 text-center">
                <img src={c.avatar} alt="" className="h-14 w-14 rounded-full ring-4 ring-white object-cover mx-auto" />
                <div className="mt-2 font-bold text-sm">{c.name}</div>
                <div className="muted text-xs">{bio}</div>
                <div className="mt-3 space-y-1.5">
                  {links.slice(0, 3).map((l, i) => (
                    <div key={i} className="bg-bg-light rounded px-2 py-1.5 text-xs font-semibold">
                      {l.title || 'Link title'}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <button onClick={() => setPreviewing(true)} className="btn-ghost btn-sm w-full mt-3 justify-center">
            <Eye size={14} /> Open full preview
          </button>
        </aside>
      </div>

      {previewing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center overflow-y-auto p-4" onClick={() => setPreviewing(false)}>
          <div className="bg-white rounded-lg w-full max-w-md mt-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-3 border-b border-gray-100">
              <span className="font-bold text-sm">Public profile preview</span>
              <div className="flex gap-2">
                <Link to={`/${c.username}`} className="btn-ghost btn-sm" onClick={() => setPreviewing(false)}>
                  Open in new page
                </Link>
                <button onClick={() => setPreviewing(false)} className="p-1.5 hover:bg-bg-light rounded">
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <p className="muted text-sm">
                Click "Open in new page" to view the full public profile at{' '}
                <span className="font-mono text-primary">go-link.kw/{c.username}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
