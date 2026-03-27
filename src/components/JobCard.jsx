// ── JobCard.jsx ──────────────────────────────────────────────────────────────
// Card view used in Bookmarks page and as a compact grid option.

import { useNavigate } from 'react-router-dom'
import { Bookmark, MapPin, Briefcase, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'
import { StatusBadge } from './StatusBadge'
import { fmtDate, fmtSalary, logoUrl } from '../utils/helpers'
import { useApplications } from '../hooks/useApplications'

function CompanyLogo({ domain, company }) {
  const src = logoUrl(domain)
  return src ? (
    <img
      src={src}
      alt={company}
      width={32} height={32}
      className="object-contain"
      onError={(e) => { e.target.style.display = 'none' }}
    />
  ) : (
    <span
      className="w-8 h-8 bg-[#002FA7] text-white flex items-center justify-center text-sm font-bold"
      style={{ fontFamily: 'Outfit, sans-serif' }}
    >
      {company?.charAt(0).toUpperCase()}
    </span>
  )
}

export function JobCard({ app }) {
  const navigate = useNavigate()
  const { toggleBookmark } = useApplications()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className="bg-white border border-neutral-200 p-4 cursor-pointer relative"
      style={{ borderRadius: 0 }}
      onClick={() => navigate(`/applications/${app.id}`)}
      data-testid={`card-${app.id}`}
    >
      {/* Bookmark toggle */}
      <button
        data-testid={`card-bookmark-${app.id}`}
        className="absolute top-3 right-3 text-neutral-300 hover:text-amber-500 transition-colors"
        onClick={(e) => { e.stopPropagation(); toggleBookmark(app.id) }}
        aria-label="Toggle bookmark"
      >
        <Bookmark size={16} className={app.bookmarked ? 'fill-amber-400 text-amber-500' : ''} />
      </button>

      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <CompanyLogo domain={app.domain} company={app.company} />
        <div className="min-w-0">
          <p className="font-semibold text-neutral-900 text-sm leading-tight truncate"
             style={{ fontFamily: 'Outfit, sans-serif' }}>
            {app.company}
          </p>
          <p className="text-xs text-neutral-500 truncate">{app.role}</p>
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-1.5 mb-4">
        <div className="flex items-center gap-1.5 text-xs text-neutral-500">
          <MapPin size={11} /> {app.location || '—'}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-neutral-500">
          <Briefcase size={11} /> {app.platform || '—'}
        </div>
        <div
          className="flex items-center gap-1.5 text-xs text-neutral-600"
          style={{ fontFamily: 'IBM Plex Mono, monospace' }}
        >
          <Calendar size={11} /> {fmtDate(app.appliedDate)}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <StatusBadge status={app.status} />
        <span
          className="text-xs text-neutral-900 font-medium"
          style={{ fontFamily: 'IBM Plex Mono, monospace' }}
        >
          {fmtSalary(app.salary)}
        </span>
      </div>
    </motion.div>
  )
}
