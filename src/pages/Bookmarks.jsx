// ── Bookmarks.jsx ─────────────────────────────────────────────────────────────
// /bookmarks — Grid of bookmarked job applications.

import { Link } from 'react-router-dom'
import { Bookmark, Plus } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { useApplications } from '../hooks/useApplications'
import { JobCard } from '../components/JobCard'

export default function Bookmarks() {
  const { bookmarked } = useApplications()

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 flex items-center gap-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <Bookmark size={22} className="text-amber-500 fill-amber-400" />
            Bookmarks
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">{bookmarked.length} saved application{bookmarked.length !== 1 ? 's' : ''}</p>
        </div>
        <Link
          to="/applications/new"
          className="flex items-center gap-1.5 text-sm text-[#002FA7] border border-[#002FA7] px-3 py-2 hover:bg-blue-50 transition-colors"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: 0 }}
        >
          <Plus size={14} /> Add Application
        </Link>
      </div>

      {bookmarked.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-neutral-300">
          <Bookmark size={32} className="text-neutral-300 mx-auto mb-3" />
          <p className="text-neutral-400 text-sm">No bookmarks yet.</p>
          <p className="text-neutral-300 text-xs mt-1">Click the bookmark icon on any application to save it here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {bookmarked.map((app) => (
              <JobCard key={app.id} app={app} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
