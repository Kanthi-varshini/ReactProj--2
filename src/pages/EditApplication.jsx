// ── EditApplication.jsx ───────────────────────────────────────────────────────
// /applications/:id — Edit an existing application or view its full details.

import { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ChevronLeft, Trash2, Bookmark } from 'lucide-react'
import { useApplications } from '../hooks/useApplications'
import { ApplicationForm } from '../components/ApplicationForm'
import { StatusBadge } from '../components/StatusBadge'

export default function EditApplication() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getById, updateApplication, deleteApplication, toggleBookmark } = useApplications()
  const app = getById(id)
  const [loading, setLoading] = useState(false)
  const [deleted, setDeleted] = useState(false)

  if (!app || deleted) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <p className="text-neutral-500">Application not found.</p>
        <Link to="/applications" className="text-[#002FA7] text-sm underline mt-2 block">
          Back to Applications
        </Link>
      </div>
    )
  }

  async function handleSubmit(data) {
    setLoading(true)
    try {
      updateApplication(id, data)
      navigate('/applications')
    } finally {
      setLoading(false)
    }
  }

  function handleDelete() {
    if (window.confirm('Delete this application permanently?')) {
      deleteApplication(id)
      setDeleted(true)
      navigate('/applications')
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Breadcrumb */}
      <Link
        to="/applications"
        className="flex items-center gap-1 text-sm text-neutral-500 hover:text-[#002FA7] mb-6 transition-colors"
        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
      >
        <ChevronLeft size={15} /> Back to Applications
      </Link>

      {/* Page header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {app.company}
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">{app.role}</p>
          <div className="mt-2">
            <StatusBadge status={app.status} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            data-testid="edit-bookmark-btn"
            onClick={() => toggleBookmark(id)}
            className="p-2 border border-neutral-200 hover:border-amber-400 transition-colors"
            aria-label="Toggle bookmark"
            title="Bookmark"
          >
            <Bookmark
              size={16}
              className={app.bookmarked ? 'fill-amber-400 text-amber-500' : 'text-neutral-400'}
            />
          </button>
          <button
            data-testid="delete-app-btn"
            onClick={handleDelete}
            className="p-2 border border-neutral-200 text-neutral-400 hover:border-red-400 hover:text-red-600 transition-colors"
            aria-label="Delete application"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Notes preview */}
      {app.notes && (
        <div className="bg-neutral-50 border border-neutral-200 px-4 py-3 mb-6 text-sm text-neutral-600"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
          <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest block mb-1"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}>Notes</span>
          {app.notes}
        </div>
      )}

      {/* Edit form */}
      <div className="bg-white border border-neutral-200 p-6">
        <ApplicationForm defaultValues={app} onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  )
}
