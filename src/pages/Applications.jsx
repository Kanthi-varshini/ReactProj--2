// ── Applications.jsx ──────────────────────────────────────────────────────────
// /applications — Pipeline tabs + table with search/filter/sort.

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useApplications } from '../hooks/useApplications'
import { SearchBar } from '../components/SearchBar'
import { Filters } from '../components/Filters'
import { ApplicationTable } from '../components/ApplicationTable'

const TABS = ['All', 'Applied', 'Interview', 'Offer', 'Rejected']

export default function Applications() {
  const { filtered, loading } = useApplications()
  const [activeTab, setActiveTab] = useState('All')

  const tabData = activeTab === 'All'
    ? filtered
    : filtered.filter(a => a.status === activeTab)

  const countFor = (tab) =>
    tab === 'All' ? filtered.length : filtered.filter(a => a.status === tab).length

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Applications
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">{filtered.length} total</p>
        </div>
        <Link
          to="/applications/new"
          data-testid="btn-add-new"
          className="flex items-center gap-2 bg-[#002FA7] text-white text-sm font-semibold px-4 py-2.5 hover:bg-blue-800 transition-colors"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: 0 }}
        >
          <Plus size={16} /> Add New
        </Link>
      </div>

      {/* Search + Filters */}
      <div className="bg-white border border-neutral-200 p-4 mb-4 flex flex-col gap-4">
        <SearchBar />
        <Filters />
      </div>

      {/* Pipeline Tabs */}
      <div className="flex border-b border-neutral-200 mb-0 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            data-testid={`tab-${tab.toLowerCase()}`}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab
                ? 'border-[#002FA7] text-[#002FA7]'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
            style={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: 0 }}
          >
            {tab}
            <span
              className={`ml-2 text-xs px-1.5 py-0.5 ${
                activeTab === tab ? 'bg-blue-100 text-[#002FA7]' : 'bg-neutral-100 text-neutral-500'
              }`}
              style={{ fontFamily: 'IBM Plex Mono, monospace', borderRadius: 0 }}
            >
              {countFor(tab)}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center h-40">
          <Loader2 className="animate-spin text-[#002FA7]" size={24} />
        </div>
      ) : (
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }}
        >
          <ApplicationTable apps={tabData} />
        </motion.div>
      )}
    </div>
  )
}
