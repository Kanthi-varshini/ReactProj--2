// ── Dashboard.jsx ─────────────────────────────────────────────────────────────
// /dashboard — Analytics overview with key metrics, pie chart, and line chart.

import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useApplications } from '../hooks/useApplications'
import { countByStatus, groupByMonth, fmtSalary } from '../utils/helpers'
import { StatusPieChart, MonthlyLineChart, MetricCard } from '../components/Charts'
import { StatusBadge } from '../components/StatusBadge'
import { fmtDate } from '../utils/helpers'

export default function Dashboard() {
  const { applications, loading } = useApplications()

  const pieData     = useMemo(() => countByStatus(applications), [applications])
  const lineData    = useMemo(() => groupByMonth(applications), [applications])
  const totalApps   = applications.length
  const offers      = applications.filter(a => a.status === 'Offer').length
  const interviews  = applications.filter(a => a.status === 'Interview').length
  const bookmarked  = applications.filter(a => a.bookmarked).length
  const recent      = [...applications].sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate)).slice(0, 5)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-[#002FA7]" size={28} />
      </div>
    )
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Page title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
          Dashboard
        </h1>
        <p className="text-sm text-neutral-500 mt-0.5">Overview of your job search</p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200 mb-6">
        <MetricCard label="Total Applications" value={totalApps} sub="All time" accent />
        <MetricCard label="Interviews" value={interviews} sub="Active pipeline" />
        <MetricCard label="Offers" value={offers} sub="Success" />
        <MetricCard label="Bookmarked" value={bookmarked} sub="Saved" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white border border-neutral-200 p-5"
        >
          <h2 className="text-sm font-semibold text-neutral-700 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Status Distribution
          </h2>
          <StatusPieChart data={pieData} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="bg-white border border-neutral-200 p-5"
        >
          <h2 className="text-sm font-semibold text-neutral-700 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Monthly Applications
          </h2>
          {lineData.length > 0
            ? <MonthlyLineChart data={lineData} />
            : <p className="text-sm text-neutral-400 mt-8 text-center">Not enough data yet</p>
          }
        </motion.div>
      </div>

      {/* Recent applications */}
      <div className="bg-white border border-neutral-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
          <h2 className="text-sm font-semibold text-neutral-700" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Recent Applications
          </h2>
          <Link
            to="/applications"
            className="text-xs text-[#002FA7] hover:underline flex items-center gap-1"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            View all <ArrowRight size={12} />
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="text-sm text-neutral-400 py-10 text-center">No applications yet</p>
        ) : (
          <table className="w-full text-sm" style={{ borderCollapse: 'collapse', fontFamily: 'IBM Plex Sans, sans-serif' }}>
            <thead>
              <tr className="bg-neutral-50">
                {['Company', 'Role', 'Date', 'Status'].map(h => (
                  <th key={h} className="text-left px-5 py-2 text-[10px] font-semibold text-neutral-400 uppercase tracking-widest"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                  >{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map(app => (
                <tr key={app.id} className="border-t border-neutral-100">
                  <td className="px-5 py-3 font-medium text-neutral-900">{app.company}</td>
                  <td className="px-5 py-3 text-neutral-600">{app.role}</td>
                  <td className="px-5 py-3 text-neutral-400" style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 12 }}>
                    {fmtDate(app.appliedDate)}
                  </td>
                  <td className="px-5 py-3"><StatusBadge status={app.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
