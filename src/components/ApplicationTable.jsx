// ── ApplicationTable.jsx ─────────────────────────────────────────────────────
// Clean data table that renders job applications.

import { useNavigate } from 'react-router-dom'
import { Bookmark, Pencil, Trash2, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { StatusBadge } from './StatusBadge'
import { fmtDate, fmtSalary, logoUrl } from '../utils/helpers'
import { useApplications } from '../hooks/useApplications'

function CompanyLogo({ domain, company }) {
  const src = logoUrl(domain)
  return src ? (
    <img
      src={src}
      alt={company}
      width={20} height={20}
      className="object-contain shrink-0"
      onError={(e) => { e.target.style.display = 'none' }}
    />
  ) : (
    <span
      className="w-5 h-5 bg-[#002FA7] text-white flex items-center justify-center text-[10px] font-bold shrink-0"
      style={{ fontFamily: 'Outfit, sans-serif' }}
    >
      {company?.charAt(0).toUpperCase()}
    </span>
  )
}

export function ApplicationTable({ apps }) {
  const navigate = useNavigate()
  const { deleteApplication, toggleBookmark } = useApplications()

  if (!apps || apps.length === 0) {
    return (
      <div className="text-center py-20 text-neutral-400 text-sm border border-dashed border-neutral-300">
        No applications found.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto border border-neutral-200">
      <table className="w-full text-sm" style={{ fontFamily: 'IBM Plex Sans, sans-serif', borderCollapse: 'collapse' }}>
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50">
            {['Company', 'Role', 'Location', 'Salary', 'Platform', 'Applied', 'Status', ''].map((h) => (
              <th
                key={h}
                className="text-left px-4 py-2.5 text-[10px] font-semibold text-neutral-500 uppercase tracking-widest whitespace-nowrap"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <AnimatePresence>
            {apps.map((app, i) => (
              <motion.tr
                key={app.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: i * 0.02 }}
                className="border-b border-neutral-100 hover:bg-blue-50/40 transition-colors cursor-pointer"
                onClick={() => navigate(`/applications/${app.id}`)}
                data-testid={`row-${app.id}`}
              >
                {/* Company */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <CompanyLogo domain={app.domain} company={app.company} />
                    <span className="font-semibold text-neutral-900 whitespace-nowrap">{app.company}</span>
                    {app.bookmarked && <Bookmark size={12} className="text-amber-500 fill-amber-400" />}
                  </div>
                </td>

                {/* Role */}
                <td className="px-4 py-3 text-neutral-700 whitespace-nowrap">{app.role}</td>

                {/* Location */}
                <td className="px-4 py-3 text-neutral-500 whitespace-nowrap">{app.location || '—'}</td>

                {/* Salary */}
                <td
                  className="px-4 py-3 text-neutral-900 whitespace-nowrap"
                  style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '12px' }}
                >
                  {fmtSalary(app.salary)}
                </td>

                {/* Platform */}
                <td className="px-4 py-3 text-neutral-500 whitespace-nowrap">{app.platform || '—'}</td>

                {/* Applied date */}
                <td
                  className="px-4 py-3 text-neutral-500 whitespace-nowrap"
                  style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '12px' }}
                >
                  {fmtDate(app.appliedDate)}
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <StatusBadge status={app.status} />
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      data-testid={`bookmark-${app.id}`}
                      onClick={() => toggleBookmark(app.id)}
                      className="text-neutral-400 hover:text-amber-500 transition-colors"
                      title="Bookmark"
                      aria-label="Toggle bookmark"
                    >
                      <Bookmark size={15} className={app.bookmarked ? 'fill-amber-400 text-amber-500' : ''} />
                    </button>
                    <button
                      data-testid={`edit-${app.id}`}
                      onClick={() => navigate(`/applications/${app.id}`)}
                      className="text-neutral-400 hover:text-[#002FA7] transition-colors"
                      title="Edit"
                      aria-label="Edit application"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      data-testid={`delete-${app.id}`}
                      onClick={() => {
                        if (window.confirm('Delete this application?')) deleteApplication(app.id)
                      }}
                      className="text-neutral-400 hover:text-red-600 transition-colors"
                      title="Delete"
                      aria-label="Delete application"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  )
}
