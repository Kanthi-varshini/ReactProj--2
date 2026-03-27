// ── SearchBar.jsx ────────────────────────────────────────────────────────────
import { Search, X } from 'lucide-react'
import { useApplications } from '../hooks/useApplications'

export function SearchBar() {
  const { searchQuery, setSearchQuery } = useApplications()

  return (
    <div className="relative w-full max-w-sm">
      <Search
        size={15}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
      />
      <input
        data-testid="search-input"
        type="text"
        placeholder="Search company or role…"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-9 pr-8 py-2 text-sm border border-neutral-300 bg-white outline-none focus:border-[#002FA7] transition-colors"
        style={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: 0 }}
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery('')}
          data-testid="search-clear"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
