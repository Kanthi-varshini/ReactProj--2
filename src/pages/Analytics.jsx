// ── Analytics.jsx ─────────────────────────────────────────────────────────────
// /analytics — Detailed charts page with multiple visualisations.

import { useMemo } from 'react'
import { useApplications } from '../hooks/useApplications'
import { countByStatus, groupByMonth, fmtSalary } from '../utils/helpers'
import { StatusPieChart, MonthlyLineChart, MetricCard } from '../components/Charts'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts'

const PLATFORM_COLORS = ['#002FA7','#1d4ed8','#3b82f6','#60a5fa','#93c5fd','#bfdbfe']

export default function Analytics() {
  const { applications } = useApplications()

  const pieData    = useMemo(() => countByStatus(applications), [applications])
  const lineData   = useMemo(() => groupByMonth(applications), [applications])

  // Platform breakdown
  const platformData = useMemo(() => {
    const map = {}
    applications.forEach(a => {
      if (!a.platform) return
      map[a.platform] = (map[a.platform] || 0) + 1
    })
    return Object.entries(map)
      .sort(([,a],[,b]) => b - a)
      .map(([name, count]) => ({ name, count }))
  }, [applications])

  // Location breakdown
  const locationData = useMemo(() => {
    const map = {}
    applications.forEach(a => {
      if (!a.location) return
      map[a.location] = (map[a.location] || 0) + 1
    })
    return Object.entries(map)
      .sort(([,a],[,b]) => b - a)
      .map(([name, count]) => ({ name, count }))
  }, [applications])

  // Average salary by status
  const salaryByStatus = useMemo(() => {
    const groups = {}
    applications.forEach(a => {
      if (!a.salary) return
      if (!groups[a.status]) groups[a.status] = []
      groups[a.status].push(Number(a.salary))
    })
    return Object.entries(groups).map(([status, salaries]) => ({
      status,
      avg: Math.round(salaries.reduce((s, v) => s + v, 0) / salaries.length)
    }))
  }, [applications])

  const successRate = applications.length
    ? Math.round((applications.filter(a => a.status === 'Offer').length / applications.length) * 100)
    : 0

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
          Analytics
        </h1>
        <p className="text-sm text-neutral-500 mt-0.5">Deep dive into your application pipeline</p>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200 mb-6">
        <MetricCard label="Total" value={applications.length} accent />
        <MetricCard label="Success Rate" value={`${successRate}%`} sub="Offers / Total" />
        <MetricCard
          label="Interview Rate"
          value={`${applications.length
            ? Math.round((applications.filter(a => a.status === 'Interview').length / applications.length) * 100)
            : 0}%`}
          sub="Interviews / Total"
        />
        <MetricCard label="Platforms Used" value={platformData.length} sub="Unique sources" />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-neutral-200 p-5">
          <h2 className="text-sm font-semibold text-neutral-700 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Status Distribution
          </h2>
          <StatusPieChart data={pieData} />
        </div>
        <div className="bg-white border border-neutral-200 p-5">
          <h2 className="text-sm font-semibold text-neutral-700 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Applications Over Time
          </h2>
          {lineData.length > 0
            ? <MonthlyLineChart data={lineData} />
            : <p className="text-sm text-neutral-400 text-center pt-10">Not enough data</p>}
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Platform bar */}
        <div className="bg-white border border-neutral-200 p-5">
          <h2 className="text-sm font-semibold text-neutral-700 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Applications by Platform
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={platformData} layout="vertical" margin={{ left: 16, right: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" horizontal={false} />
              <XAxis type="number" tick={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="name" width={80} tick={{ fontFamily: 'IBM Plex Sans, monospace', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 12, border: '1px solid #e5e7eb', borderRadius: 0 }} />
              <Bar dataKey="count" barSize={14} radius={[0,0,0,0]}>
                {platformData.map((_, i) => (
                  <Cell key={i} fill={PLATFORM_COLORS[i % PLATFORM_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Location bar */}
        <div className="bg-white border border-neutral-200 p-5">
          <h2 className="text-sm font-semibold text-neutral-700 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Applications by Location
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={locationData} layout="vertical" margin={{ left: 16, right: 16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" horizontal={false} />
              <XAxis type="number" tick={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="name" width={80} tick={{ fontFamily: 'IBM Plex Sans, monospace', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 12, border: '1px solid #e5e7eb', borderRadius: 0 }} />
              <Bar dataKey="count" fill="#002FA7" barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Avg salary by status table */}
      {salaryByStatus.length > 0 && (
        <div className="bg-white border border-neutral-200">
          <div className="px-5 py-4 border-b border-neutral-100">
            <h2 className="text-sm font-semibold text-neutral-700" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Average Salary by Status
            </h2>
          </div>
          <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr className="bg-neutral-50">
                {['Status', 'Avg. Salary'].map(h => (
                  <th key={h} className="text-left px-5 py-2.5 text-[10px] font-semibold text-neutral-400 uppercase tracking-widest"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {salaryByStatus.map(({ status, avg }) => (
                <tr key={status} className="border-t border-neutral-100">
                  <td className="px-5 py-3">{status}</td>
                  <td className="px-5 py-3 font-medium" style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 13 }}>
                    {fmtSalary(avg)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
