// ── Charts/index.jsx ─────────────────────────────────────────────────────────
// Recharts-based visualisations: pie + line chart.

import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import { STATUS_STYLES } from '../../utils/helpers'

const PIE_COLORS = {
  Applied:   '#002FA7',
  Interview: '#D97706',
  Offer:     '#16A34A',
  Rejected:  '#DC2626',
}

// ── Status Pie ────────────────────────────────────────────────────────────────
export function StatusPieChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={90}
          innerRadius={50}
          paddingAngle={2}
          strokeWidth={0}
        >
          {data.map((entry) => (
            <Cell key={entry.name} fill={PIE_COLORS[entry.name] || '#94a3b8'} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 12,
            border: '1px solid #e5e7eb',
            borderRadius: 0,
          }}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(v) => (
            <span style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: 12 }}>{v}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

// ── Monthly Line ──────────────────────────────────────────────────────────────
export function MonthlyLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
        <XAxis
          dataKey="month"
          tick={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 11 }}
          tickLine={false}
          axisLine={{ stroke: '#e5e5e5' }}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: 12,
            border: '1px solid #e5e7eb',
            borderRadius: 0,
          }}
        />
        <Line
          type="monotone"
          dataKey="count"
          stroke="#002FA7"
          strokeWidth={2}
          dot={{ r: 4, fill: '#002FA7', strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

// ── Metric Card ───────────────────────────────────────────────────────────────
export function MetricCard({ label, value, sub, accent = false }) {
  return (
    <div
      className={`border p-5 flex flex-col gap-1 ${
        accent ? 'bg-[#002FA7] border-[#002FA7]' : 'bg-white border-neutral-200'
      }`}
    >
      <span
        className={`text-[10px] font-semibold uppercase tracking-widest ${
          accent ? 'text-blue-200' : 'text-neutral-400'
        }`}
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        {label}
      </span>
      <span
        className={`text-3xl font-bold leading-none ${accent ? 'text-white' : 'text-neutral-900'}`}
        style={{ fontFamily: 'Outfit, sans-serif' }}
      >
        {value}
      </span>
      {sub && (
        <span
          className={`text-xs ${accent ? 'text-blue-300' : 'text-neutral-500'}`}
          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
        >
          {sub}
        </span>
      )}
    </div>
  )
}
