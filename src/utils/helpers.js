// ── helpers.js ──────────────────────────────────────────────────────────────
// Shared utility functions used across the application.

import { format, parseISO, startOfMonth, isValid } from 'date-fns'

/** Formats an ISO date string to a human-readable label */
export function fmtDate(iso) {
  if (!iso) return '—'
  const d = typeof iso === 'string' ? parseISO(iso) : iso
  return isValid(d) ? format(d, 'dd MMM yyyy') : '—'
}

/** Formats a salary number with Indian / international comma notation */
export function fmtSalary(n) {
  if (!n && n !== 0) return '—'
  return '₹ ' + Number(n).toLocaleString('en-IN')
}

/** Returns the Clearbit logo URL for a domain */
export function logoUrl(domain) {
  if (!domain) return null
  return `https://logo.clearbit.com/${domain}`
}

/** Groups an array of applications by calendar month (returns [{month, count}]) */
export function groupByMonth(apps) {
  const map = {}
  apps.forEach((a) => {
    if (!a.appliedDate) return
    const d = parseISO(a.appliedDate)
    if (!isValid(d)) return
    const key = format(startOfMonth(d), 'MMM yyyy')
    map[key] = (map[key] || 0) + 1
  })
  // Sort chronologically
  return Object.entries(map)
    .sort(([a], [b]) => new Date(a) - new Date(b))
    .map(([month, count]) => ({ month, count }))
}

/** Counts applications per status */
export function countByStatus(apps) {
  const counts = { Applied: 0, Interview: 0, Offer: 0, Rejected: 0 }
  apps.forEach((a) => { if (counts[a.status] !== undefined) counts[a.status]++ })
  return Object.entries(counts).map(([name, value]) => ({ name, value }))
}

/** Debounce helper (used inside the custom hook) */
export function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/** Status colour classes (Tailwind-compatible inline styles for dynamic colours) */
export const STATUS_STYLES = {
  Applied:   { bg: '#DBEAFE', text: '#002FA7', border: '#93C5FD' },
  Interview: { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
  Offer:     { bg: '#DCFCE7', text: '#14532D', border: '#86EFAC' },
  Rejected:  { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
}

export const PLATFORMS = ['LinkedIn', 'Naukri', 'Indeed', 'Company Site', 'Referral', 'Other']
export const STATUSES  = ['Applied', 'Interview', 'Offer', 'Rejected']
export const LOCATIONS = ['Remote', 'Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune', 'Chennai', 'Other']

/** Generates a random unique ID */
export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}
